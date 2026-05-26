import React from 'react'
import { useState } from 'react'
import './Login.css'
import { Link } from 'react-router-dom'
import { useNavigate } from "react-router-dom"

function Login() {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  let navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    // validations
    if ( email == "" || password == "") {
      alert("please fill all the details");
      return;
    }
   
    // regex
    let obj = {
      email,
      password
    }
    console.log(obj);

    // From BE will get token
    // store token in local storage
    let token="kjhgfds@#$%^&*mn45678oiuy987654"
    localStorage.setItem("token",token);

    alert("login successfull!!!!!");
    // redirect Login
    navigate("/userDashboard");

    setemail("");
    setpassword("");
  }

  return (
    <div className="login-wrapper">
      <h1>Login</h1>
      <form className='form' onSubmit={handleSubmit}>
        <div className="field">
          <label>Email</label>
          <input type="email" placeholder='Enter email'
            onChange={(event) => setemail(event.target.value)} value={email} />
        </div>

        <div className="field">
          <label>Password</label>
          <input type="password" placeholder='Enter password'
            onChange={(event) => setpassword(event.target.value)} value={password} />
        </div>

        <button className='btn'>Login Now</button>
        <p className='switch'>
          Not registered? <Link to="/reg">Register</Link>
        </p>
      </form>
    </div>
  )
}

export default Login