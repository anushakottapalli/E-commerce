import React from 'react'
import { useState } from 'react'

import {Link} from 'react-router-dom'
import {useNavigate} from "react-router-dom"
import './Register.css'

function Reg() {
    const [name, setname] = useState("");
    const [email, setemail] = useState("");
    const [number, setnumber] = useState("");
    const [password, setpassword] = useState("");
    const [confirmPassword, setconfirmPassword] = useState("");

    let navigate=useNavigate();

    function handleSubmit(event){
        event.preventDefault();
        // validations
        if(name.trim()=="" || email=="" || number=="" || password=="" || confirmPassword==""){
            alert("please fill all the details");
            return;
        }
        if(password!=confirmPassword){
            alert("Password is not matching")
            return;
        }
        // regex
        let obj={
            name,
            email,
            number,
            password
        }
        console.log(obj);
        alert("reg successfull!!!!!");
        // redirect Login
        navigate("/login")

        setname("");
        setemail("");
        setpassword("");
        setconfirmPassword("")
        setnumber("")
    }   

  return (
    <div className="page">
    <div className="reg-wrapper">
      <h1>Register</h1>
      <form className="form" onSubmit={handleSubmit}>

        <div className="field">
          <label>Name</label>
          <input type="text" placeholder="Enter name"
            onChange={(e) => setname(e.target.value)} value={name} />
        </div>

        <div className="field">
          <label>Email</label>
          <input type="email" placeholder="Enter email"
            onChange={(e) => setemail(e.target.value)} value={email} />
        </div>

        <div className="field">
          <label>Phone Number</label>
          <input type="number" placeholder="Enter number"
            onChange={(e) => setnumber(e.target.value)} value={number} />
        </div>

        <div className="field">
          <label>Password</label>
          <input type="password" placeholder="Enter password"
            onChange={(e) => setpassword(e.target.value)} value={password} />
        </div>

        <div className="field">
          <label>Confirm Password</label>
          <input type="password" placeholder="Retype password"
            onChange={(e) => setconfirmPassword(e.target.value)} value={confirmPassword} />
        </div>

        <button className="btn">Sign Up</button>

        <p className="switch">
          Already registered? <Link to="/login">Login</Link>
        </p>

      </form>
    </div>
  </div>

  )
}

export default Reg