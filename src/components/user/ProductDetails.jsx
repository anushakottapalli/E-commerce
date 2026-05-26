import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom'
import { addItem } from '../../store/cartSlice';
import './portect.css';

function ProductDetails() {
    const [product, setproduct] = useState({});
    let params = useParams();
    let navigate = useNavigate();
    let dispatch = useDispatch();

    console.log(params);

    async function getData() {
        let res = await axios.get(`https://fakestoreapi.com/products/${params.id}`);
        console.log(res.data);
        setproduct(res.data);
    }

    useEffect(() => {
        getData();
    }, []);

    return (
       <div className="product-details-page">

    <button className="back-btn" onClick={() => navigate("/userDashboard")}>
      ← Go Back
    </button>

    <div className="product-details-card">

      {/* LEFT - Image */}
      <div className="product-details-image">
        <img src={product.image} alt={product.title} />
      </div>

      {/* RIGHT - Info */}
      <div className="product-details-info">
        <h4>{product.category}</h4>
        <h4>{product.rating?.rate} ⭐</h4>
        <h4>{product.rating?.count} reviews</h4>
        <h1>{product.title}</h1>

        <div>
          <span className="price">Rs.{product.price}</span>
          
        </div>

        <hr className="divider" />

        <p>{product.description}</p>

        <button
          className="add-to-cart-btn"
          onClick={() => {
            dispatch(addItem(product));
            alert("item added to cart");
          }}
        >
          Add To Cart
        </button>

      </div>
    </div>
  </div>

    )
}

export default ProductDetails