import { useState } from "react";

export default function StateExam() {
    const[count, setCount] = useState(0);
    const HandClick = () =>{
        setCount(count + 1);
    }
    return <>
    <h1>Hello state</h1>
    <h3>Counter {count}</h3>
    <button onClick={HandClick}>Increment</button>
    </>

}