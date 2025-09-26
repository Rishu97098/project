import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // let counter = 5; 

  let [counter, setCounter] = useState(0);

  const addValue = () => {
    if (counter<20) {
      counter = counter + 1;
    }
    
    setCounter(counter);
    console.log(counter);
  }
  const reduceValue = () => {
    if (counter>0) {
      counter = counter - 1;
    }
    
    setCounter(counter);
    console.log(counter);
  }

  return (
    <>
      <h1>First react code by Rishu</h1>
      <h2>counte value: {counter}</h2>

      <button onClick={addValue}>add value{counter}</button>
      <button onClick={reduceValue}>subt value{counter}</button>

      <footer>tootle: {counter}</footer>
    </>
  )
}

export default App
