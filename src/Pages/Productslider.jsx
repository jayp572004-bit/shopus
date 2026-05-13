import { useEffect, useState } from "react";
import Footer from "../Common/Footer";
import Header from "../Common/Header";
import axios from "axios";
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
  const [categoriydata, setCategoriy] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  // PRODUCTS FETCH
  async function fetchdata(category = "") {
    try {
      const response = await axios.get(
        category === ""
          ? "https://dummyjson.com/products"
          : `https://dummyjson.com/products/category/${category}`
      );

      setApiata(response.data.products);
    } catch (error) {
      console.log(error);
    }
  }

  // CATEGORY FETCH
  async function Categoriyfetch() {
    try {
      const response2 = await axios.get(
        "https://dummyjson.com/products/categories"
      );

      setCategoriy(response2.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });

    fetchdata();
    Categoriyfetch();
  }, []);

  // CATEGORY CLICK
  const handleCategory = (slug) => {
    if (selectedCategory === slug) {
      setSelectedCategory("");
      fetchdata("");
    } else {
      setSelectedCategory(slug);
      fetchdata(slug);
    }

    // WINDOW UP AUTO SCROLL
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <style>
        {`
          .sidebar-list {
            list-style: none;
            padding: 0;
            margin: 0;
          }

          .sidebar-list li {
            margin-bottom: 14px;
          }

          .category-item {
            display: flex;
            align-items: center;
            gap: 10px;
            cursor: pointer;
            font-size: 16px;
            font-weight: 500;
            color: #222;
            transition: 0.3s;
          }

          .category-item:hover {
            color: #c218a8;
          }

          .category-item input {
            width: 18px;
            height: 18px;
            cursor: pointer;
          }

          .category-item label {
            cursor: pointer;
            margin: 0;
          }

          .sidebar-shop-section {
            margin-top: 30px;
            padding: 20px;
            background: #f5f5f5;
            border-radius: 10px;
          }

          .wrapper-heading {
            margin-bottom: 20px;
            font-weight: 700;
          }

          /* SCROLL TO TOP BUTTON */
          .scroll-top-btn {
            position: fixed;
            right: 20px;
            bottom: 20px;
            width: 50px;
            height: 50px;
            border: none;
            border-radius: 50%;
            background: #c218a8;
            color: white;
            font-size: 22px;
            cursor: pointer;
            z-index: 999;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            transition: 0.3s;
          }

          .scroll-top-btn:hover {
            transform: translateY(-5px);
          }
        `}
      </style>

      {/* PRODUCT SECTION */}
      <section className="product product-sidebar footer-padding">
        <div className="container">
          <div className="row g-5">

            {/* SIDEBAR */}
            <div className="col-lg-3">
              <div className="sidebar" data-aos="fade-right">

                <div className="sidebar-section">
                  <div className="sidebar-wrapper">

                    <h5 className="wrapper-heading">
                      Product Categories
                    </h5>

                    <div className="sidebar-item">
                      <ul className="sidebar-list">

                        {categoriydata.length > 0 ? (
                          categoriydata.map((val, index) => {
                            return (
                              <li key={index}>
                                <div
                                  className="category-item"
                                  onClick={() =>
                                    handleCategory(val.slug)
                                  }
                                >
                                  <input
                                    type="checkbox"
                                    checked={
                                      selectedCategory === val.slug
                                    }
                                    readOnly
                                  />

                                  <label>{val.name}</label>
                                </div>
                              </li>
                            );
                          })
                        ) : (
                          <p>Loading...</p>
                        )}

                      </ul>
                    </div>
                  </div>
                </div>

                {/* EXTRA BOX */}
                <div className="sidebar-shop-section">
                  <span className="wrapper-subtitle">
                    TRENDY
                  </span>

                  <h5 className="wrapper-heading">
                    Best wireless Shoes
                  </h5>

                  <a
                    href="#"
                    className="shop-btn deal-btn"
                  >
                    Shop Now
                  </a>
                </div>

              </div>
            </div>

            {/* PRODUCTS */}
            <div className="col-lg-9">
              <div
                className="product-sidebar-section"
                data-aos="fade-up"
              >
                <div className="row g-5">

                  {apidata.length > 0 ? (
                    apidata.map((value, index) => {
                      return (
                        <Allcart
                          key={index}
                          title={value.title}
                          thumbnail={value.thumbnail}
                          discountPercentage={
                            value.discountPercentage
                          }
                          price={value.price}
                          index={index}
                          id={value.id}
                        />
                      );
                    })
                  ) : (
                    <p>Loading...</p>
                  )}

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SCROLL TO TOP BUTTON */}
      <button
        className="scroll-top-btn"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
      >
        ↑
      </button>
    </>
  );
}

export default Productslider;