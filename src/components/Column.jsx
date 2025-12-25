import { DataContext } from "../DataContext"
import Card from "./Card";
import { useContext } from "react";
import {produce} from "immer"


const Column = ({ id, tasks=[] , title ,index, columnIndex }) => {

    const { selectedBoardIndex , data , setData } = useContext(DataContext);
    const createNewTask = () => ({
        id: Date.now(),
        title: "New Task",
    });
    const createNewColumnArray = (dataArray, boardIndex, newTask) => {
        return dataArray[boardIndex].columns.map(column => {
                    if(column.id === id) {
                        return {
                            ...column,
                            tasks: [...column.tasks, newTask],
                        };
                    }
                    return column;
                })
    }
    const addNewtaskHandler = () => {

        const newTask = createNewTask();
        const newColumns = createNewColumnArray(data, selectedBoardIndex, newTask);

        setData((prev) => 
            produce(prev, (draft) => {
                draft[selectedBoardIndex].columns = newColumns;
            }),
        );
    };

    const onDeleteHandler = () => {
        if (window.confirm(`Are you sure want to delete this "${title}"?`)) {
            setData((prev) => 
                 produce(prev, (draft) => {
                    draft[selectedBoardIndex].columns = draft[
                        selectedBoardIndex
                    ].columns.filter((column) => column.id !== id,);
                }),
            );
        };
    };

    return (
        <div className="flex w-72 shrink-0 flex-col self-start bg-lines-light px-2 rounded-lg shadow dark:!bg-(--lines) dark:text-(--light-grey)">
            <h2 className=" text-heading-s px-2 py-4 font-semibold flex justify-between">{title} ({tasks.length})
             <button className="pb-2 pl-5 text-body-m text-red opacity-0 duration-300 focus:opacity-100 hover:opacity-100 peer-focus:opacity-100 " onClick={onDeleteHandler} > Delete</button>
            </h2>
            <div className="flex flex-col gap-5 mb-5">
                {tasks.map((item , index) => 
                <Card 
                key={item.id} 
                title={item.title} 
                cardId={item.id} 
                columnId={id} 
                cardIndex={index}
                columnIndex={columnIndex}/> )}
            </div>
            <button className="mx-2 mt-auto border-t border-light-grey dark:!border-(--medium-grey) px-4 py-4 cursor-pointer text-medium-grey font-semibold" onClick={addNewtaskHandler} >+ Add New Task</button>
        </div>
    );
};
export default Column;