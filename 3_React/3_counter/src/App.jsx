import { useState } from 'react'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  const [counter, setCounter] = useState(15);

  // let counter = 255;
  return (
    <>
      <h1>NIgam Baadshah</h1>
      <h2>Counter value: {counter}</h2>

      <button
      onClick={() => {
        setCounter(counter + 1);  //or setCounter(counter++) is used for incrementing the counter value by 1. It updates the state variable 'counter' to its current value plus 1.
      }}
      >Increment</button>
      <button
      onClick={() => {
        setCounter(counter - 1);  //or  setCounter(counter--) is used for decrementing the counter value by 1. It updates the state variable 'counter' to its current value minus 1.
      }}
      >Decrement</button>
    </>
  )
}

export default App
