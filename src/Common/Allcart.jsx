import React from 'react'
import { Link } from 'react-router-dom';

function Allcart({thumbnail,title,price,discountPercentage,index,id}) {
  return (
   
    <>
    <div className="col-lg-3 col-sm-6" key={index}>
      <Link to={`/Productdetils/${id}`}>
          <div className="product-wrapper" data-aos="fade-up">
            <div className="product-img">
              <img src={thumbnail} alt={thumbnail} />
              <div className="product-cart-items">
                <a href="#" className="cart cart-item">
                  
                </a>
                <a href="wishlist.html" className="favourite cart-item">
              
                </a>
                <a href="compaire.html" className="compaire cart-item">
                  
                </a>
              </div>
            </div>
            <div className="product-info">
              <div className="ratings">
                
            
              </div>
              <div className="product-description">
                <a href="product-info.html" className="product-details">
                  <p>   {title}  </p>
                
                </a>
                <div className="price">
                  <span className="price-cut">{discountPercentage}%</span>
                  <span className="new-price">${price}</span>
                </div>
              </div>
            </div>
            <div className="product-cart-btn">
              <Link to={`/Productdetils/${id}`}  className="product-btn"> view product</Link>
            </div>
          </div>
          </Link>
        </div>
    
    
    </>
  )
}

export default Allcart;