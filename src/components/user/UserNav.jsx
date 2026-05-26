import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './usernav.css';
function UserNav() {

    let navigate=useNavigate();

  return (
   <div className='nav'>
      <div className='nav-links'>
        <Link to="/userDashboard">Home</Link>
        <button onClick={() => navigate("/userDashboard/cart")}>
          🛒 Cart
        </button>
      </div>
    </div>
  )
}

export default UserNav