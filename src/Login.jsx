import React from 'react'
import Logleft from './Logleft'
import Logright from './Logright'

function Login() {
  return (
    <div className='login'>
      
        <div className='leftpage'><Logleft/></div>
        <div className='rightpage'><Logright/></div>
    </div>
  )
}

export default Login