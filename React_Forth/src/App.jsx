import { useState } from 'react'
import './App.css'
import Card from './Component/Card'

function App() {
const[count,setCount] = useState(0);
function handleClick(){
  setCount(count+1);
}
  return (
    <div>

    <button  handleClick = {handleClick} text="Click Me" />
        {/* <Card name="Khan Suhel" >
        <h1>Beat web Dev Tearcher are Love Baber</h1>
        <p>Trying to a honest </p>
        <p>Let`s Play a game </p>
        </Card>

<Card>
  Hello jee Kya hal chal
</Card> */}

    </div>
  )
}

export default App
