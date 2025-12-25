import { DataContext } from "../DataContext"
import DropdownPlusIcon from "./DropdownPrimitive";
import iconVerticalEllipsis from "../assets/icon-vertical-ellipsis.svg";
import DialogPrimitive from "./DialogPrimitive";
import { useState , useContext } from "react";
import AddNewBoardForm from "./AddNewBoardForm"


const Header = () => {
  const {data, setData, selectedBoardIndex} = useContext(DataContext);
  const [open, setOpen] = useState(false);
  const onEditBoard = () => setOpen(true);

  const onDeleteBoard = () => {
    if (window.confirm("Are you sure you want to delete this board?")) {
      setData((prev) => prev.toSpliced( selectedBoardIndex , 1))
    }
  };

  return (
    <header className="flex h-24 shrink-0 items-center4 dark:bg-(--dark-grey) dark:text-(--white)">
      <div className="flex w-75 items-center gap-4 self-stretch border-b border-r border-lines-light pl-8 text-[32px] font-bold">Kanban</div>

      <div className="flex flex-1 items-center justify-between self-stretch border-b border-lines-light pl-6 pr-6">
        <h2 className="text-heading-xl">Platform Launch</h2>

        <DropdownPlusIcon
              items={{
                edit: { label: "Edit Board", onClick: onEditBoard },
                delete: { label: "Delete Board", onClick: onDeleteBoard },
              }}
              triggerComponent={
                <button className="flex items-center">
                  <img src={iconVerticalEllipsis} alt="icon vertical ellipsis" className="p-2 " />
                </button>
              }
            />
          <DialogPrimitive isOpen={open} setOpen={setOpen} title="Edit Board">
            <AddNewBoardForm 
            toggleDialog={setOpen} 
            boardId={data[selectedBoardIndex]?.id} 
            columns={data[selectedBoardIndex]?.columns} 
            title={data[selectedBoardIndex]?.title} />
          </DialogPrimitive>
      </div>
    </header>
  );
};

export default Header;
