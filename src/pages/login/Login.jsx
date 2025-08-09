import React, { useState } from 'react'
import './Login.css'
import assets from '../../assets/assets'

const Login = () => {
  const[currState, setCurrState] = useState("Sign Up");



  return (
    <div className='login'>
        <img src={assets.logo_big} alt="" className='logo' />
       
        
      
    </div>
  )
}

export default Login
