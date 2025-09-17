import Counter from './Counter';
import Batsman from './Batsman';
import './App.css'

function App() {

  
  function handleClick() {
    alert('i am click here');
  }
  const handleAdd =(num) =>{
    const newNum =num +5;
    alert(newNum);
  }

  return (
    <>
      
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onClick={handleClick}>Click me</button>
      <button onClick={function handleClick2(){
        alert('i am click2')
      }} >Click me2</button>
      <button onClick={() =>{
        alert('i am click on the button3')
      }} >Click me3</button>
      <button onClick={() =>{
        handleAdd(6)
      }}>click add 5</button>
      
    </>
  )
}

export default App
