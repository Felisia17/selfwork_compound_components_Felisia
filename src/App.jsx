import { useState } from "react";
import Form from "./components/Form.jsx"


function App() {
  
const [counter, setCounter] = useState(0);

const increment = ()=>{
setCounter((prev)=> prev + 1);
}

const decrement = ()=>{
  setCounter((prev)=> prev - 1);
}
  return (
    <>
      <h1> Il mio COUNTER </h1>
      <p> Counter value: {counter}</p>
      <button id="increment" onClick={increment}>+</button>
      <button id="decrement" onClick={decrement}>-</button>

      <Form/>
    </>
  )
}

export default App
