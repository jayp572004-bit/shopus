import React from "react";
import { Link } from "react-router-dom";

function Allcart({
  thumbnail,
  title,
  price,
  discountPercentage,
  index,
  id,
}) {
  return (
    <>
      <style>
        {`
          .custom-product-card {
            background: #fff;
            border-radius: 22px;
            overflow: hidden;
            height: 100%;
            display: flex;
            flex-direction: column;
            position: relative;
            transition: 0.35s ease;
            box-shadow: 0 10px 30px rgba(0,0,0,0.08);
            border: 1px solid #f2f2f2;
          }

          .custom-product-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 18px 40px rgba(0,0,0,0.14);
          }

          .custom-product-image {
            width: 100%;
            height: 260px;
            background: #f9f9f9;
            position: relative;
            overflow: hidden;

            display: flex;
            align-items: center;
            justify-content: center;
          }

          .custom-product-image img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            padding: 20px;
            transition: 0.4s ease;
          }

          .custom-product-card:hover .custom-product-image img {
            transform: scale(1.08);
          }

          .discount-badge {
            position: absolute;
            top: 15px;
            left: 15px;
            background: #c218a8;
            color: #fff;
            padding: 7px 14px;
            border-radius: 30px;
            font-size: 13px;
            font-weight: 700;
            z-index: 2;
          }

          .product-content {
            padding: 22px;
            display: flex;
            flex-direction: column;
            flex: 1;
          }

          .product-title {
            font-size: 20px;
            font-weight: 600;
            color: #222;
            line-height: 1.5;
            margin-bottom: 18px;

            min-height: 90px;
          }

          .product-price-wrapper {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 22px;
          }

          .old-price {
            font-size: 17px;
            color: #999;
            text-decoration: line-through;
          }

          .new-price {
            font-size: 20px;
            color: #c218a8;
            font-weight: 800;
          }

          .view-product-btn {
            width: 100%;
            height: 54px;
            border-radius: 14px;
            border: none;
            background: linear-gradient(
              135deg,
              #c218a8,
              #e044c7
            );
            color: white;
            font-size: 18px;
            font-weight: 400;
            text-decoration: none;

            display: flex;
            align-items: center;
            justify-content: center;

            transition: 0.3s ease;
          }

          .view-product-btn:hover {
            transform: scale(1.02);
            color: #fff;
            box-shadow: 0 10px 25px rgba(194,24,168,0.3);
          }

          @media (max-width: 768px) {
            .custom-product-image {
              height: 210px;
            }

            .product-title {
              font-size: 17px;
              min-height: auto;
            }

            .new-price {
              font-size: 22px;
            }

            .view-product-btn {
              height: 48px;
              font-size: 16px;
            }
          }
        `}
      </style>

      <div className="col-lg-3 col-md-6 col-sm-6 mb-4" key={index}>
        <div
          className="custom-product-card"
          data-aos="fade-up"
        >

          {/* IMAGE */}
          <div className="custom-product-image">

            <span className="discount-badge">
              {discountPercentage}% OFF
            </span>

            <img
              src={thumbnail}
              alt={title}
            />
          </div>

          {/* CONTENT */}
          <div className="product-content">

            <h4 className="product-title">
              {title}
            </h4>

            <div className="product-price-wrapper">

              <span className="old-price">
                ${(price + 200).toFixed(2)}
              </span>

              <span className="new-price">
                ${price}
              </span>

            </div>

            <Link
              to={`/Productdetils/${id}`}
              className="view-product-btn"
            >
              View Product
            </Link>

          </div>
        </div>
      </div>
    </>
  );
}

export default Allcart;