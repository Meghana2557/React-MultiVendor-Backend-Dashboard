import React, { useState } from 'react'
import { api_url } from '../../data/apiPath'

const Register = ({showLoginHandler}) => {

  const [name,setName] = useState("")
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [error,setError] = useState("")
  const [loading,setLoading] = useState(true)

  const handleSubmit = async(e)=>{
        e.preventDefault();
        try {
          const response = await fetch(`${api_url}/vendor/register`,{
            method:'POST',
            headers:{
              'Content-Type':'application/json'
            },
            body:JSON.stringify({name,email,password})
          })

          const data = await response.json()
          if(response.ok){
            console.log(data);
            setName("");
            setEmail("");
            setPassword("");
            alert("vendor registered succesfully!")
            showLoginHandler()
          }

        } catch (error) {
            console.error("Registration failed!",error)
            alert("Registration failed!")
        }
  }

  return (
    <div className='loginSection'>
        <form className='authForm' onSubmit={handleSubmit}>
                <h3>Vendor  Register</h3>

                <label for='name'>Name</label>
                <input type='text' id="name" name='name' value={name} onChange={(e)=>setName(e.target.value)} placeholder='enter your Name' required/>
              
                <label for='Email'>Email</label>
                <input type='text' id="Email" name='email' value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='enter your Email' required/>

                <label for='password'>Password</label>
                <input type='password' id="password" name='password' value={password} onChange={(e)=>setPassword(e.target.value)} placeholder='enter your Password' required/>
                
                <div className="btn">
                    <button type='submit'>Submit</button>
                </div>
        </form>
    </div>
  )
}

export default Register;
