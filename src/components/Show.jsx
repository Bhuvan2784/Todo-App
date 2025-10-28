import { useContext, useState } from "react";
import { appContext } from "./Contextapi";

const Show = () => { 
  const {allTask,setallTask,notify} = useContext(appContext);
  const clickhandler = (id) => {
    setallTask(prev => prev.map(
      items => {
        if(items.id === id){ 
          if(!items.iscompleted) notify("success","Well Done brother😎!!");
          return {...items, iscompleted : !items.iscompleted}
        }
        else{
          return items;
        }
      }
    ))
  }
  const removeHandler = (id) =>{
    setallTask(allTask.filter(items => items.id != id));
    notify("error","Task Removed ✔");
  }
  return (
    <div className='h-full w-[60%] p-[2rem]'>
    <h1 className='text-[5rem] pt-10 font-thin'>Pending Todos :- </h1>
      <ol className="h-[60vh] w-[40vw] flex flex-col gap-[0.5rem] flex-nowrap overflow-x overflow-y-auto rounded">
         {
          allTask.map(
            (items) => 
              (<li key={items.id} className="w-[30rem] shrink-0 select-none px-[1rem] shadow-white  text-[1.8rem] bg-slate-950 h-[4rem] border-[1px] cursor-grab rounded-md flex justify-between  items-center overflow-hidden">
                <h1 className="h-100% w-60% text-center">{items.Task}</h1> 
                  <div className="flex w-40% justify-center items-center cursor-pointer gap-[1rem]">
                        <span onClick={()=>clickhandler(items.id)} className= "h-[2rem] w-[2rem]  text-[1.5rem] font-bold flex items-center justify-center rounded-full border-[1px] border-white">
                        {(items.iscompleted)? "✓":""}
                        </span>
                        <span className="h-full pl-[0.5rem] text-[1.4rem]  border-l-[1px] border-gray  flex justify-center items-center" onClick={()=>removeHandler(items.id)}>🗑️</span>
                  </div>
              </li>
              )
         )
        }
      </ol>
    </div>
  )
}

export default Show