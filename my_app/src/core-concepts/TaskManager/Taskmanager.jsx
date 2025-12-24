import { useState } from "react"
import Taskform from "./Taskform";
import Tasklist from "./Tasklist";
export default function Taskmanager(){
    const[task, setTask] = useState([]);
    const addtask=(text)=>{
        const newtask={id:Date.now(),text,completed:false};
        setTask([ ...task,newtask]);
    } 
    return <>
        <div>
            <h1>Task Manager</h1>
            <Taskform addtask={addtask} />
            <Tasklist tasks={task} />
            <p> task:{task.length}</p>
        </div>
    </>
}