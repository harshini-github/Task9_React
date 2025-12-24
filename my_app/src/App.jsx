import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Greet from './core-concepts/01-component/01-comment.jsx'
import Greeting from './core-concepts/02-component/02-component.jsx'
import JsxExample from './core-concepts/03-jsxExample/jsxExample.jsx' 
import HelloProps from './core-concepts/props/props.jsx'
import StateExam from './core-concepts/stateexam/stateexam.jsx'
import Eventhandling from './core-concepts/Eventhandling/Eventhandling.jsx'
import Simple from './core-concepts/Eventhandling/simpleform.jsx' 
import List from './core-concepts/ListExample/ListExample.jsx'
import Taskmanager from './core-concepts/TaskManager/Taskmanager.jsx'
import Taskform from './core-concepts/TaskManager/Taskform.jsx'


function App() {
  
  return<> 
   {/* <Greet /> */}
   {/* <Greeting /> */}
   {/* <JsxExample /> */}
   {/* <HelloProps title="harshini"/>
   <StateExam/> */}
   {/* <Eventhandling /> */}
   {/* <Simple form/> */}
   {/* <List Example/> */}
   {/* <Taskmanager/> */}
   {/* < Taskform /> */}
    <Taskmanager/>
  </>   

  
  
}

export default App