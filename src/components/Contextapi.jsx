import { createContext, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';

export const appContext = createContext(null);

const Contextapi = (props) => {
    const [allTask, setallTask] = useState([]);
    const notify = (action,msg)=>{
            switch(action){
              case "success" : toast.success(msg);
              break;
              case "fail" : toast.alert(msg);
              break;
              case "error" : toast.info(msg);
              break;
            }
    }
  return (
    <appContext.Provider value={{allTask,setallTask,notify}}>
      {props.children}
      <ToastContainer position='top-center'/>
    </appContext.Provider>
  )
}

export default Contextapi