import { useEffect,useState } from "react";
import { Link } from "react-router";
import "./Header.css"

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [ darkMode, setDarkMode] = useState(false);

useEffect(() => {
    if (darkMode) {
      document.body.classList.add("bg-dark", "text-light");
      document.body.classList.remove("bg-light", "text-dark");
    } else {
      document.body.classList.add("bg-light", "text-dark");
      document.body.classList.remove("bg-dark", "text-light");
    }
  }, [darkMode]);
  return (
    <>
      {/* ===== Header Fixed ===== */}
      <header
        className="justify-content-between align-items-center"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 1000,
          backdropFilter: "blur(10px)",
          backgroundColor: "#2b94f0", // أصفر شفاف
        }}
      >
        <div>
          {/* ----- Logo + Navbar ----- */}
          <div className="d-flex justify-content-between align-items-center px-3 py-2 border-bottom">
            <h1 className="m-0">Stera</h1>

            {/* ===== Links for Large Screen ===== */}
            <ul className="d-none d-lg-flex gap-3 m-0 p-0 list-unstyled">
              <li>
                <Link
                  className={`text-decoration-none ${
                    darkMode ? "text-light" : "text-dark"
                  }`}
                  to="/"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className={`text-decoration-none ${
                    darkMode ? "text-light" : "text-dark"
                  }`}
                  to="/about"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  className={`text-decoration-none ${
                    darkMode ? "text-light" : "text-dark"
                  }`}
                  to="/shop"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  className={`text-decoration-none ${
                    darkMode ? "text-light" : "text-dark"
                  }`}
                  to="/contact"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  className={`text-decoration-none ${
                    darkMode ? "text-light" : "text-dark"
                  }`}
                  to="/category"
                >
                  Category
                </Link>
              </li>
            </ul>

            {/* ===== Large screen icons ===== */}
            <div className="d-none d-lg-flex gap-3 align-items-center">
              {/* Search */}
              <div className="position-relative">
                <input
                  type="search"
                  placeholder="Search"
                  className="form-control ps-5"
                  style={{ borderRadius: "22px" }}
                />
                <i className="fa-solid fa-magnifying-glass position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
              </div>

              {/* Dark mode */}
                <i
                className={`fa-solid ${darkMode ? "fa-moon" : "fa-sun"}`}
                style={{ fontSize: "24px", cursor: "pointer" }}
                onClick={() => setDarkMode(!darkMode)}>

              </i>


              {/* Cart */}
              <div style={{ position: "relative", display: "inline-block" }}>
                <i
                  className="fa-solid fa-cart-shopping"
                  style={{ fontSize: "28px", cursor: "pointer" }}
                  onClick={() => setCartCount(cartCount + 1)}
                ></i>
                {cartCount > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      top: "-6px",
                      right: "-10px",
                      backgroundColor: "red",
                      color: "white",
                      borderRadius: "50%",
                      padding: "2px 6px",
                      fontSize: "12px",
                      fontWeight: "bold",
                    }}
                  >
                    {cartCount}
                  </span>
                )}
              </div>

              {/* Profile */}
              <i
                className="fa-solid fa-user"
                style={{ fontSize: "24px", cursor: "pointer" }}
              ></i>
            </div>

            {/* ===== Hamburger icon for mobile ===== */}
            <i
              className="fa-solid fa-list d-lg-none"
              style={{ fontSize: "28px", cursor: "pointer" }}
              onClick={() => setMenuOpen(!menuOpen)}
            ></i>
          </div>

          {/* ===== Dropdown menu (Mobile/Tablet) ===== */}
          {menuOpen && (
            <div className="d-lg-none px-3 py-3 d-flex flex-column gap-3 bg-danger">
              {/* Links for small screens */}
              <ul className="m-0 p-0 list-unstyled d-flex flex-column gap-2">
                <li>
                  <Link className="text-decoration-none text-light" to="/">
                    Home
                  </Link>
                </li>
                <li>
                  <Link className="text-decoration-none text-light" to="/about">
                    About
                  </Link>
                </li>
                <li>
                  <Link className="text-decoration-none text-light" to="/shop">
                    Shop
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-decoration-none text-light"
                    to="/category"
                  >
                    Category
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-decoration-none text-light"
                    to="/contact"
                  >
                    Contact
                  </Link>
                </li>
              </ul>

              {/* Search */}
              <div className="position-relative">
                <input
                  type="search"
                  placeholder="Search"
                  className="form-control ps-5"
                  style={{ borderRadius: "22px" }}
                />
                <i className="fa-solid fa-magnifying-glass position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
              </div>

              {/* Icons */}
              <div className="d-flex gap-3 align-items-center mt-2">
                <i
                  className={`fa-solid ${darkMode ? "fa-moon" : "fa-sun"}`}
                  style={{ fontSize: "24px", cursor: "pointer" }}
                  onClick={() => setDarkMode(!darkMode)}
                ></i>

                <div style={{ position: "relative", display: "inline-block" }}>
                  <i
                    className="fa-solid fa-cart-shopping"
                    style={{ fontSize: "28px", cursor: "pointer" }}
                    onClick={() => setCartCount(cartCount + 1)}
                  ></i>
                  {cartCount > 0 && (
                    <span
                      style={{
                        position: "absolute",
                        top: "-6px",
                        right: "-10px",
                        backgroundColor: "red",
                        color: "white",
                        borderRadius: "50%",
                        padding: "2px 6px",
                        fontSize: "12px",
                        fontWeight: "bold",
                      }}
                    >
                      {cartCount}
                    </span>
                  )}
                </div>

                <i
                  className="fa-solid fa-user"
                  style={{ fontSize: "24px", cursor: "pointer" }}
                ></i>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* ===== Padding for body so header doesn't cover content ===== */}
      <div style={{ paddingTop: "80px" }}></div>
    </>
  );
}
