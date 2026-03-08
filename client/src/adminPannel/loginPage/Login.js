import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './Login.css'

function Login() {
  const [username , setUsername] = useState("")
  const [password , setPasswod] = useState("")

    const navigate = useNavigate()
    
  

    const handleSubmit = async(e)=>{
        
        e.preventDefault();
         try{
             const res = await axios.post("http://localhost:5000/api/admin",{
              username,
              password
             })
             
              alert("Login completed successfully.")
             

              localStorage.setItem("token", res.data.token);

             // After login → go to admin home
             navigate("/dashboard");
            
         }catch(error){
            alert(error.response?.data?.message || "Something went wrong")
            console.log(error.response.data);
      
         }
    }
  return (
     <div className="login-container">
      <div className="login-card">
        <h2>Admin's Login</h2>
        <p className="subtitle">Welcome to the admin side  👋</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>User Name </label>
            <input
              type="text"
              name="username"
              placeholder="Enter your user Name "
               value= {username}
              onChange={(e)=>setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
               value= {password}
              onChange={(e)=>setPasswod(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login