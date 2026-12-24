import React from 'react'
import { api_url } from '../../data/apiPath'
import { useState } from 'react'

const Login = ({showWelcomeHandler}) => {

    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

      const loginHandler = async(e)=>{
            e.preventDefault();
            try {
              const response = await fetch(`${api_url}/vendor/login`,{
                method:'POST',
                headers:{
                  'Content-Type':'application/json'
                },
                body:JSON.stringify({email,password})
              })
    
              const data = await response.json()
              if(response.ok){
                alert("vendor logged-in succesfully!")
                localStorage.setItem("loginToken",data.token)
                console.log(data);
                setEmail("");
                setPassword("");
                showWelcomeHandler()
              }
              
              const vendorId = data.vendorId
                const vendorResponse = await fetch(`${api_url}/vendor/single/${vendorId}`)
                const vendorData = await vendorResponse.json()
                  if(vendorResponse.ok){
                    const vendorFirmId = vendorData.vendorFirmId
                    const vendorFirmName = vendorData.vendor.firm[0].firmName
                    console.log("my firm name: ",vendorFirmName)
                    console.log("vendor firm id",vendorFirmId)
                    localStorage.setItem("firmId",vendorFirmId)
                    localStorage.setItem("firmName",vendorFirmName)
                     window.location.reload()
                  }
                 
              }

            catch (error) {
                console.error("Login failed!",error)
                alert("Login failed!")
            }
      }

  return (
    <div className='loginSection'>

        <form className='authForm' onSubmit={loginHandler}>
                <h3>Vendor  Login</h3>
                <label for='Email'>Email</label>
                <input type='text' id="Email" name='email' value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='enter your Email' required/>

                <label for='password'>Password</label>
                <input type='password' id="password" name='password' value={password}  onChange={(e)=>setPassword(e.target.value)} placeholder='enter your Password' required/>
                
                <div className="btn">
                    <button type='submit'>Submit</button>
                </div>
        </form>

    </div>
  )
}

export default Login
