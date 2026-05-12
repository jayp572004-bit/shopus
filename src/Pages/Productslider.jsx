import { useEffect, useState } from "react";
import Footer from "../Common/Footer";
import Header from "../Common/Header";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import Allcart from "../Common/Allcart";

function Productslider() {
  return (
    <>
      <Header />
      <Sidebar_pro />

      <Footer />
    </>
  );
}

function Sidebar_pro() {
  const [apidata, setApiata] = useState([]);
  const { id } = useParams();
  async function fetchdata() {
    try {
      const response = await axios.get(
        id == undefined
          ? "https://dummyjson.com/products"
          : `https://dummyjson.com/products/category/${id}`,
      );

      setApiata(response.data.products);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
     window.scrollTo({
      top:100,
      left:0,
      behavior:"smooth",
    })
    fetchdata();
  }, [id]);

  let [categoriydata, setCategoriy] = useState([]);
  async function Categoriyfetch() {
    try {
      const response2 = await axios.get(
        "https://dummyjson.com/products/categories",
      );
      setCategoriy(response2.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    Categoriyfetch();
  }, []);

  return (
    <>
      {/*------------- products-sidebar-section-------------*/}
      <section className="product product-sidebar footer-padding">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-3">
              <div className="sidebar" data-aos="fade-right">
                <div className="sidebar-section">
                  <div className="sidebar-wrapper">
                    <h5 className="wrapper-heading">Product Categories</h5>
                    <div className="sidebar-item">
                      <ul className="sidebar-list">
                        {categoriydata.length > 0 ? (
                          categoriydata.map((val, index) => {
                            return (
                              <li key={index}>
                                <Link to={`/Productslider/${val.slug}`}>
                                  <input
                                    type="checkbox"
                                    id={val.slug}
                                    name={val.slug}
                                  />
                                  &nbsp;
                                  <label htmlFor="mobile">{val.name}</label>
                                </Link>
                              </li>
                            );
                          })
                        ) : (
                          <p>loading</p>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="sidebar-shop-section">
                  <span className="wrapper-subtitle">TRENDY</span>
                  <h5 className="wrapper-heading">Best wireless Shoes</h5>
                  <a href="seller-sidebar.html" className="shop-btn deal-btn">
                    Shop Now{" "}
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-9">
              <div className="product-sidebar-section" data-aos="fade-up">
                <div className="row g-5">
                 

                  {apidata.length > 0 ? (
                    apidata.map((value, index) => {
                      return (
                        <Allcart title={value.title} thumbnail={value.thumbnail} discountPercentage={value.discountPercentage}  price={value.price} index={index} id={value.id} />
                 
                      );
                    })
                  ) : (
                    <p>loading...</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*------------- products-sidebar-section-end-------------*/}
    </>
  );
}

export default Productslider;
