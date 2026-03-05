import React from 'react'
import { useNavigate } from 'react-router-dom'

function Logright() {
  const nav=useNavigate();
  return (
    <div className='right'>
        <div className='content'>
           <b> <h1>New Here?</h1></b>
         
            <h4>Sign up and discover a great</h4>
            <h4>amount of new oppurtunities</h4>
        </div>
      <button onClick={()=>{nav("/register")}} className='btn btn-primary'>Sign Up</button>
    </div>
    
  )
}

export default Logright