import clsx from 'clsx';
import  DialogPrimitive from '@components/DialogPrimitive';
import { useState , useContext } from 'react';
import { DataContext } from "@/DataContext"
import iconBoard from '@assets/icon-board.svg';
import AddNewBoardForm from './AddNewBoardForm';
import ThemeSwitcher from './ThemeSwitcher';

/**
 * @param  {Opject} props
 * @param  {Number} props.selectedBoardIndex
 * @param  {Function} props.setSelectedBoardIndex
 * @returns {JSX.Element}
 */

const SideMenu = () => {
  const [open, setOpen] = useState(false);
  const { data, selectedBoardIndex, setSelectedBoardIndex } = useContext(DataContext);
  

  return (
    <aside className="dark:!bg-(--dark-grey) dark:text-(--lines-light) -mt-px w-75 border-r border-lines-light bg-white">
        <p className="px-8 py-4 text-heading-s font-bold">ALL BOARDS ({data.length})</p>
        <ul className='relative '>
      {data.map((item, index ) => (
        <li key={item.id}>
          <button className={clsx("flex w-11/12 items-center gap-4 rounded-e-full px-8 py-4 text-heading-m text-medium-gray transition font-semibold text-(--lines) hover:bg-(--lines-light) hover:text-(--main-purple) dark:text-(--medium-grey)",
          {"bg-main-purple text-white hover:bg-main-purple hover:text-white": selectedBoardIndex === index },
          )}
            onClick={() => setSelectedBoardIndex(index)}
          >
            <img src={iconBoard} alt="" />{item.title}</button>
        </li>
      ))}
      <li >
       <DialogPrimitive 
       isOpen={open}
       setOpen={setOpen} 
       title="Create New Board"
       triggerComponent={
        <button className='flex w-11/12 items-center gap-4 px-8 py-4 text-heading-m text-(--lines) font-semibold hover:bg-(--lines-light) rounded-e-full hover:text-(--main-purple) dark:text-(--main-purple)'>
            <img src={iconBoard} alt="" />
           + Create New Board
        </button>
       }
       >
        <AddNewBoardForm toggleDialog={setOpen}/>
       </DialogPrimitive>
      </li>
      <li className='absolute top-160 left-22'>
        <ThemeSwitcher />
      </li>
      </ul>
    </aside>
  );
};
export default SideMenu;