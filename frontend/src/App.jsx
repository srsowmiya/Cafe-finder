import {useState} from 'react'

export default function App(){
  const [status,setStatus]=useState('')
  
  const handleClick=async()=>{
    const response=await fetch('http://localhost:3000/api/status')
    setStatus(response.ok ? 'health ok' : 'health not ok')
  }
  

    return(
      <div>
        <h1>Hello world</h1>
        <button onClick={handleClick}>Click here to check server status</button>
        <h1>{status}</h1>
      </div>
    )
}