import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function Header() {
  return (
    <>
      <Header1 />
    </>
  );
}

function Header1() {
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();

  // AUTO CLOSE MENU ON PAGE CHANGE
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // BODY SCROLL STOP
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  const menuItems = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Shop",
      path: "/Productslider",
    },
    {
      name: "Privacy Policy",
      path: "/Privacy",
    },
    {
      name: "About Us",
      path: "/Aboutus",
    },
    {
      name: "Contact",
      path: "/Contact",
    },
  ];

  return (
    <>
      <style>
        {`
          /* =========================
             MOBILE MENU
          ========================== */

          .mobile-navbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 14px 18px;
            background: #fff;
            position: sticky;
            top: 0;
            z-index: 999;
            box-shadow: 0 2px 12px rgba(0,0,0,0.08);
          }

          .mobile-logo img {
            width: 130px;
            object-fit: contain;
          }

          .menu-toggle-btn {
            border: none;
            background: transparent;
            padding: 0;
            display: flex;
            flex-direction: column;
            gap: 5px;
            cursor: pointer;
          }

          .menu-toggle-btn span {
            width: 27px;
            height: 3px;
            background: #111;
            border-radius: 30px;
            transition: 0.3s;
          }

          .mobile-sidebar {
            position: fixed;
            top: 0;
            left: 0;
            width: 290px;
            height: 100vh;
            background: #fff;
            z-index: 1001;
            transform: translateX(${menuOpen ? "0" : "-100%"});
            transition: 0.4s ease;
            overflow-y: auto;
            box-shadow: 0 0 20px rgba(0,0,0,0.12);
          }

          .mobile-sidebar-header {
            padding: 20px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            border-bottom: 1px solid #eee;
          }

          .mobile-sidebar-header img {
            width: 120px;
          }

          .close-sidebar {
            border: none;
            background: transparent;
            font-size: 30px;
            cursor: pointer;
            line-height: 1;
          }

          .mobile-menu-list {
            padding: 15px 0;
          }

          .mobile-menu-link {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 16px 22px;
            text-decoration: none;
            color: #111;
            font-size: 16px;
            font-weight: 500;
            border-bottom: 1px solid #f3f3f3;
            transition: 0.3s;
          }

          .mobile-menu-link:hover {
            background: #f8f8f8;
            color: #AE1C9A;
            padding-left: 28px;
          }

          .mobile-menu-link.active {
            background: #AE1C9A;
            color: #fff;
          }
.header-nav-menu{
  width: 100%;
  display: flex;
  justify-content: flex-end;
}
          .mobile-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            background: rgba(0,0,0,0.45);
            z-index: 1000;
            opacity: ${menuOpen ? "1" : "0"};
            visibility: ${menuOpen ? "visible" : "hidden"};
            transition: 0.3s;
          }

          .mobile-cart-icon {
            font-size: 22px;
            color: #111;
          }

          @media(min-width: 992px) {
            .mobile-navbar,
            .mobile-sidebar,
            .mobile-overlay {
              display: none;
            }
          }
        `}
      </style>

      {/* =========================
          MOBILE HEADER
      ========================== */}

      <div className="mobile-navbar d-lg-none">
        <button
          className="menu-toggle-btn"
          onClick={() => setMenuOpen(true)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <Link to="/" className="mobile-logo">
          <img
            src="../assets/images/logos/logo.webp"
            alt="logo"
          />
        </Link>

        <Link to="/Cart">
          <i className="fa fa-shopping-cart mobile-cart-icon"></i>
        </Link>
      </div>

      {/* OVERLAY */}
      <div
        className="mobile-overlay"
        onClick={() => setMenuOpen(false)}
      ></div>

      {/* SIDEBAR */}
      <div className="mobile-sidebar">
        <div className="mobile-sidebar-header">
          <img
            src="../assets/images/logos/logo.webp"
            alt="logo"
          />

          <button
            className="close-sidebar"
            onClick={() => setMenuOpen(false)}
          >
            ×
          </button>
        </div>

        <div className="mobile-menu-list">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className={`mobile-menu-link ${
                location.pathname === item.path ? "active" : ""
              }`}
            >
              {item.name}

              <i className="fa fa-angle-right"></i>
            </Link>
          ))}
        </div>
      </div>

      {/* =========================
          DESKTOP HEADER
      ========================== */}

      <div className="d-none d-lg-block">
        <header id="header" className="header">
          
          <div className="header-top-section"></div>

          <div className="header-center-section">
            <div className="container">

              <div className="header-center">

                <div className="logo">
                  <Link to="/">
                    <img
                      src="../assets/images/logos/logo.webp"
                      alt="logo"
                    />
                  </Link>
                </div>

                <div className="header-cart-items">
                  {/* YOUR DESKTOP ICONS */}
                </div>

              </div>

            </div>
          </div>

          <div className="header-bottom">
            <div className="container">

              <div className="header-nav">

                <div className="header-nav-menu">

                  <ul className="menu-list">

                    <li>
                      <Link to="/">
                        <span className="list-text">
                          Home
                        </span>
                      </Link>
                    </li>

                    <li>
                      <Link to="/Productslider">
                        <span className="list-text">
                          Shop
                        </span>
                      </Link>
                    </li>

                    <li>
                      <Link to="/Privacy">
                        <span className="list-text">
                          Privacy Policy
                        </span>
                      </Link>
                    </li>

                    <li>
                      <Link to="/Aboutus">
                        <span className="list-text">
                          About
                        </span>
                      </Link>
                    </li>

                    <li>
                      <Link to="/Contact">
                        <span className="list-text">
                          Contact
                        </span>
                      </Link>
                    </li>

                  </ul>

                </div>

              </div>

            </div>
          </div>

        </header>
      </div>
    </>
  );
}

export default Header;