import {useState} from 'react';
export default function Eventhandling(){
  const[message,setMessage]=useState("");
  const Handling=(event)=>{
    setMessage(event.target.value);
  }
  return <>
  <h1> Event Handling Example</h1>
  <input type ="text" onChange={Handling} placeholder ="enter a message"/>
  <p>{message}</p>
  </>
}