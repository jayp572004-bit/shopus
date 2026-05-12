import { useEffect, useState } from "react";
import Footer from "../Common/Footer";
import Header from "../Common/Header";
import axios from "axios";
import { Link } from "react-router-dom";
import Allcart from "../Common/Allcart";

function Home() {
  return (
    <>
      <Header />
      <Home_hero />
      <Style_section />
      {/* <Categories /> */}
      {/* <Brand /> */}
      {/* <Best_selection /> */}
      <Arriev />
      <Footer />
    </>
  );
}

function Home_hero() {
  return (
    <>
      {/*------------- hero-section -------------*/}
      <section id="hero" className="hero">
        <div className="swiper hero-swiper">
          <div className="swiper-wrapper hero-wrapper">
            <div className="swiper-slide hero-slider-one">
              <div className="container">
                <div className="col-lg-6">
                  <div className="wrapper-section" data-aos="fade-up">
                    <div className="wrapper-info">
                      <h5 className="wrapper-subtitle">
                        UP TO <span className="wrapper-inner-title">70%</span>{" "}
                        OFF
                      </h5>
                      <h1 className="wrapper-details">
                        Fashion Collection Summer Sale
                      </h1>
                      <Link to="/Productslider" className="shop-btn">
                        Shop Now
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="swiper-slide hero-slider-two">
              <div className="container">
                <div className="col-lg-6">
                  <div className="wrapper-section">
                    <div className="wrapper-info">
                      <h5 className="wrapper-subtitle">
                        UP TO <span className="wrapper-inner-title">70%</span>{" "}
                        OFF
                      </h5>
                      <h1 className="wrapper-details">
                        Fashion Collection Summer Sale
                      </h1>
                      <Link to="/Productslider" className="shop-btn">
                        Shop Now
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="swiper-slide hero-slider-three">
              <div className="container">
                <div className="col-lg-6">
                  <div className="wrapper-section">
                    <div className="wrapper-info">
                      <h5 className="wrapper-subtitle">
                        UP TO <span className="wrapper-inner-title">70%</span>{" "}
                        OFF
                      </h5>
                      <h1 className="wrapper-details">
                        Fashion Collection Summer Sale
                      </h1>
                      <a href="#" className="shop-btn">
                        Shop Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="swiper-pagination" />
        </div>
      </section>
      {/*------------- hero-section-end -------------*/}
    </>
  );
}
function Style_section() {
  return (
    <>
      {/*------------- hero-section -------------*/}
      <section className="product fashion-style">
        <div className="container">
          <div className="style-section">
            <div className="row gy-4 gx-5 gy-lg-0">
              <div className="col-lg-6">
                <div
                  className="product-wrapper wrapper-one"
                  data-aos="fade-right"
                >
                  <div className="wrapper-info">
                    <span className="wrapper-subtitle">NEW STYLE</span>
                    <h4 className="wrapper-details">
                      Get 65% Offer
                      <span className="wrapper-inner-title">
                        &amp; Make New
                      </span>{" "}
                      Fusion.
                    </h4>
                    <Link to="/Productslider" className="shop-btn">
                      Shop Now
                      <span>
                        <svg
                          width={8}
                          height={14}
                          viewBox="0 0 8 14"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect
                            x="1.45312"
                            y="0.914062"
                            width="9.25346"
                            height="2.05632"
                            transform="rotate(45 1.45312 0.914062)"
                          />
                          <rect
                            x={8}
                            y="7.45703"
                            width="9.25346"
                            height="2.05632"
                            transform="rotate(135 8 7.45703)"
                          />
                        </svg>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="product-wrapper wrapper-two" data-aos="fade-up">
                  <div className="wrapper-info">
                    <span className="wrapper-subtitle">Mega OFFER</span>
                    <h4 className="wrapper-details">
                      Make your New
                      <span className="wrapper-inner-title">
                        Styles with Our
                      </span>
                      Products
                    </h4>
                    <Link to="/Productslider" className="shop-btn">
                      Shop Now
                      <span>
                        <svg
                          width={8}
                          height={14}
                          viewBox="0 0 8 14"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect
                            x="1.45312"
                            y="0.914062"
                            width="9.25346"
                            height="2.05632"
                            transform="rotate(45 1.45312 0.914062)"
                          />
                          <rect
                            x={8}
                            y="7.45703"
                            width="9.25346"
                            height="2.05632"
                            transform="rotate(135 8 7.45703)"
                          />
                        </svg>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*------------- hero-section-end -------------*/}
    </>
  );
}
function Categories() {
  const [category, setCategory] = useState([]);

  const fetchcetegory = async () => {
    try {
      const response2 = await axios(
        "https://wholesale-backend-a5am.onrender.com/categories",
      );
      setCategory(response2.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchcetegory();
  }, []);
  return (
    <>
      {/*------------- category-section-start -------------*/}
      <section className="product-category">
        <div className="container">
          <div className="section-title">
            <h5>Our Categories</h5>
            <a href="product-sidebar.html" className="view">
              View All
            </a>
          </div>
          <div className="category-section">
            {category.length > 0 ? (
              category.map((value, index) => {
                return (
                  <div
                    className="product-wrapper"
                    data-aos="fade-right"
                    data-aos-duration={100}
                    key={index}
                  >
                    <div className="wrapper-img">
                      <img
                        src={value.category_image}
                        alt={value.category_name}
                      />
                    </div>
                    <div className="wrapper-info">
                      <a to="/Productslider" className="wrapper-details">
                        {value.category_name}
                      </a>
                    </div>
                  </div>
                );
              })
            ) : (
              <p>loding...</p>
            )}
          </div>
        </div>
      </section>
      {/*------------- category-section-end-------------*/}
    </>
  );
}
function Brand() {
  let [brand, setBrand] = useState([]);

  const fetchbrand = async () => {
    try {
      const response3 = await axios(
        "https://wholesale-backend-a5am.onrender.com/brands",
      );
      setBrand(response3.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchbrand();
  }, []);

  return (
    <>
      {/*------------- brand-section-------------*/}
      <section className="product brand" data-aos="fade-up">
        <div className="container">
          <div className="section-title">
            <h5>Brand of Prodcuts</h5>
            <a href="product-sidebar.html" className="view">
              View All
            </a>
          </div>
          <div className="brand-section">
            {brand.length > 0 ? (
              brand.map((value, index) => {
                return (
                  <div className="product-wrapper" key={index}>
                    <div className="wrapper-img">
                      <a href="product-sidebar.html">
                        <img src={value.brand_image} alt={value.brand_name} />
                      </a>
                    </div>
                  </div>
                );
              })
            ) : (
              <p>loding...</p>
            )}
          </div>
        </div>
      </section>
      {/*------------- brand-section-end-------------*/}
    </>
  );
}
function Arriev() {
  const [apidata, setApiata] = useState([]);

  async function fetchdata() {
    try {
      const response = await axios.get("https://dummyjson.com/products");

      setApiata(response.data.products);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchdata();
  }, []);

  return (
    <>
      {/*------------- arrival-section-------------*/}
      <section className="product arrival">
        <div className="container">
          <div className="section-title">
            <h5>NEW ARRIVALS</h5>
            <Link to="/Productslider" className="view">
              View All
            </Link>
          </div>
          <div className="arrival-section">
            <div className="row g-5">
              {apidata.length > 0 ? (
                apidata.map((value, index) => {
                  return (
                   <Allcart thumbnail={value.thumbnail} title={value.title} price={value.price}  discountPercentage={value.discountPercentage} index={index} id={value.id} />
                  );
                })
              ) : (
                <p>loading...</p>
              )}
            </div>
          </div>
        </div>
      </section>
      {/*------------- arrival-section-end-------------*/}
    </>
  );
}

function Best_selection() {
  let [best, setBest] = useState([]);

  const fetchbest = async () => {
    try {
      const response3 = await axios(
        "https://wholesale-backend-a5am.onrender.com/brands",
      );
      setBest(response3.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchbest();
  }, []);

  return (
    <>
      {/*------------- best-sell-section-------------*/}
      <section className="product best-seller">
        <div className="container">
          <div className="best-selling-section">
            <div className="section-title">
              <h5>Best Sellers</h5>
              <a href="sellers.html" className="view">
                View All
              </a>
            </div>

            <div className="best-selling-items">
              {best.length > 0 ? (
                best.map((value, index) => {
                  return (
                    <div className="product-wrapper" key={index}>
                      <div className="wrapper-img">
                        <Link to={`/Productslider/${value._id}`}>
                          <span>
                            <img src={value.brand_image} />
                          </span>
                        </Link>
                      </div>
                      <div className="wrapper-info">
                        <Link
                          to={`/Productdetils/${value.item}`}
                          className="wrapper-details"
                        >
                          {value.brand_name}
                        </Link>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p>loading</p>
              )}
            </div>
          </div>
        </div>
      </section>
      {/*------------- best-sell-section-end-------------*/}
    </>
  );
}

export default Home;
