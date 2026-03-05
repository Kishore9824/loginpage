import React from 'react'
import { BsFacebook } from "react-icons/bs"
import { FaGooglePlus } from "react-icons/fa";
import { TiSocialLinkedinCircular } from "react-icons/ti";
import { FaRegEye } from "react-icons/fa";

function Logleft() {
  return (
    <div className='left'>
        <div className='upper'>
        <img src="src\assets\abstract-company-logo_53876-120501.avif" alt="company logo" />
        <h4 >My company</h4>
        </div>
        <div className='lower'>
            <div className='login-text'>
            <h1>Login to Your Account</h1>
            <h4>Login using social networks</h4>
            </div>
            <div className='logo'>
                <span className='fb'> <BsFacebook className='f'/></span>
                <span className='google'><FaGooglePlus/></span>
                <span className='linkedin'><TiSocialLinkedinCircular/></span>
             </div>
                <div className='hr'>
                    <hr style={{flex:1}} />
                OR
                    <hr style={{flex:1}} />
                </div>
                <div >
                    <input type="text" className='ip' placeholder='E-Mail' />
                    <br /> 
                    <div className='pwd'>
                   <input type="password" className='ip ' placeholder='Password' />
                 <FaRegEye className='pslogo'/>
                 </div>
                       
                   
                </div>
                <button className='btn btn-primary w-25 mt-3'>Sign in</button>
        </div>
    </div>
  )
}

export default Logleft