import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addItem } from '../../store/cartSlice';
import './UserHome.css';
function UserHome() {

  const [products, setproducts] = useState([]);

  let navigate=useNavigate();
  let dispatch=useDispatch();

  async function getData(){
    let res=await axios.get("https://fakestoreapi.com/products");//2s
    // console.log(res.data);
    setproducts(res.data);
  }


  let result=products.map((item,ind)=>{
    return(
       <div className='card' key={item.id}>
  <img src={item.image} alt="" className='image'/>
  <h1>{item.title}</h1>
  <h5>{item.category}</h5>
  <h5>{item.rating?.rate} ⭐</h5>
  <h5>{item.rating?.count} reviews</h5>
  <div>
    <span className='price'>Rs.{item.price}</span>
  </div>
  <button onClick={() => {
    dispatch(addItem(item));
    alert("item added to cart");
  }}>
    Add to cart
  </button>
  <button onClick={() => navigate(`/userDashboard/productDetails/${item.id}`)}>
    View
  </button>
</div>
    )
  });

  useEffect(()=>{
      getData();
  },[]);
  return (
    <div>
      <h1>Products</h1>
      <div className='container'>
        {result}
      </div>
    </div>
  )
}

export default UserHome