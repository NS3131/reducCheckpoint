import React from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Task from './components/Task';
import AddTask from './components/AddTask';




function App() {
  const id = 54;
  const description = "complete the redux project";
  return (
  <>
    <Task id={id} description={description} />
  </>
  )
}

export default App;
