import { nanoid } from 'nanoid';
import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import {appContext} from './Contextapi'

const Create = () => {
    const {allTask,setallTask,notify} = useContext(appContext);
    const {
      register,
      handleSubmit,
      reset,
      formState: { errors },
    } = useForm();

    const submitHandler = (data) => {
        data.iscompleted = false;
        data.id = nanoid();
        setallTask([...allTask,{id:data.id,
          Task:data.Task,
          iscompleted:data.iscompleted
        }]);
        notify("success","Task added😊!!");
        reset();
    }
    const removeHandler = () => {
      if(allTask.length>0) notify('error',"All Task Removed")
      console.log(allTask)
      setallTask([])
    }
  return (
    <div className='h-full w-[60%] p-[2rem] '>
      <h1 className='text-[5rem] pt-10 font-thin'>Set Your Tasks</h1>
      <form onSubmit={handleSubmit(submitHandler)} className='py-[3rem]'>
         <div>
          <input {...register("Task",{required:true})}  className=' p-[0.5rem] outline-0 text-[2rem] border-b w-full' type="text"  placeholder='Task'/>
          {errors.Task && <span>Task is required!!</span>}
         </div>
         <br></br>
         <div className='flex gap-[2rem] pt-[2rem]'>
          <button type="submit" className=' py-[10px] px-[20px] text-[1rem] font-bold active:scale-90 border-b border-r' >Add Task</button>
         <button type='button' className=' py-[10px] px-[20px] font-bold text-[1rem] active:scale-90 border-b border-r' onClick={removeHandler}>Remove All</button>
        </div>
      </form>
    </div>
  )
}

export default Create