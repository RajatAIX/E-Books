import "../styles/navbar.css";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

function NavBar() {
  const navigate = useNavigate();

  const [islogin, setIslogin] = useState(false);
  const [loginUser, setLoginUser] = useState({});
  const [isOpen, SetIsOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  function gotoShwoBooks(name) {
    SetIsOpen(false);
    setMobileMenu(false);

    navigate(`/home/catagory/${name}`);
  }

  const logout = () => {
    fetch("http://localhost:8080/User/logoutAccount", {
      method: "POST",
      credentials: "include",
    })
      .then((res) => {
        if (res.ok) {
          setIslogin(false);
          navigate("/home");
        }
      })
      .catch((error) => console.log("logout error => ", error));
  };

  useEffect(() => {
    fetch("http://localhost:8080/User/auth/me", {
      method: "GET",
      credentials: "include",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("not authenticated");
        }

        return response.json();
      })
      .then((data) => {
        setIslogin(true);
        setLoginUser(data);
      })
      .catch(() => {
        setIslogin(false);
        setLoginUser({});
      });
  }, []);

  function closeMobileMenu() {
    setMobileMenu(false);
    SetIsOpen(false);
  }

  return (
    <div className="navbar__Container">
      <nav className="navbar">

        <div className="navbar__content">

          {/* Logo */}

          <Link
            to="/home"
            className="navbar__logo"
            onClick={closeMobileMenu}
          >
            E-Book
          </Link>


          {/* Desktop Navigation */}

          <div className="navbar__center">

            <Link
              to="/home"
              className="navbar__link"
              onClick={closeMobileMenu}
            >
              Home
            </Link>


            <div className="navbar__category">

              <button
                className={`navbar__link navbar__category-button ${
                  isOpen ? "active" : ""
                }`}
                onClick={() => SetIsOpen((prev) => !prev)}
              >
                Categories

                <ChevronDown
                  className={`category__arrow ${
                    isOpen ? "rotate" : ""
                  }`}
                  size={16}
                />
              </button>


              {isOpen && (
                <div className="dropdown">

                  <button
                    className="dropdown__list"
                    onClick={() => gotoShwoBooks("fiction")}
                  >
                    Fiction
                  </button>

                  <button
                    className="dropdown__list"
                    onClick={() => gotoShwoBooks("non_fiction")}
                  >
                    Non-Fiction
                  </button>

                  <button
                    className="dropdown__list"
                    onClick={() => gotoShwoBooks("animals")}
                  >
                    Animals
                  </button>

                  <button
                    className="dropdown__list"
                    onClick={() => gotoShwoBooks("education")}
                  >
                    Education
                  </button>

                </div>
              )}

            </div>


            <Link
              to="/home/about"
              className="navbar__link"
              onClick={closeMobileMenu}
            >
              About
            </Link>

          </div>


          {/* Desktop Right Section */}

          {islogin ? (
            <div className="navbar__user">

              <span className="navbar__username">
                {loginUser?.firstName} {loginUser?.lastName}
              </span>

              <Link
                to="/home/favourite"
                className="navbar__favourite"
              >
                Favourite
              </Link>

              <button
                className="navbar__logout"
                onClick={logout}
              >
                Logout
              </button>

            </div>
          ) : (
            <div className="navbar__right">

              <button
                className="navbar__signup"
                onClick={() => navigate("/signup")}
              >
                Sign up
              </button>

              <button
                className="navbar__login"
                onClick={() => navigate("/login")}
              >
                Login
              </button>

            </div>
          )}


          {/* Mobile Menu Button */}

          <button
            className="navbar__menuButton"
            onClick={() => {
              setMobileMenu((prev) => !prev);
              SetIsOpen(false);
            }}
            aria-label="Toggle navigation"
          >
            {mobileMenu ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>

        </div>


        {/* Mobile Navigation */}

        {mobileMenu && (
          <div className="navbar__mobileMenu">

            <Link
              to="/home"
              className="mobileMenu__link"
              onClick={closeMobileMenu}
            >
              Home
            </Link>


            <div className="mobileMenu__category">

              <button
                className="mobileMenu__categoryButton"
                onClick={() => SetIsOpen((prev) => !prev)}
              >
                Categories

                <ChevronDown
                  size={17}
                  className={isOpen ? "rotate" : ""}
                />
              </button>


              {isOpen && (
                <div className="mobileMenu__dropdown">

                  <button
                    onClick={() => gotoShwoBooks("fiction")}
                  >
                    Fiction
                  </button>

                  <button
                    onClick={() => gotoShwoBooks("non_fiction")}
                  >
                    Non-Fiction
                  </button>

                  <button
                    onClick={() => gotoShwoBooks("animals")}
                  >
                    Animals
                  </button>

                  <button
                    onClick={() => gotoShwoBooks("education")}
                  >
                    Education
                  </button>

                </div>
              )}

            </div>


            <Link
              to="/home/about"
              className="mobileMenu__link"
              onClick={closeMobileMenu}
            >
              About
            </Link>


            {islogin ? (
              <div className="mobileMenu__user">

                <span>
                  {loginUser?.firstName} {loginUser?.lastName}
                </span>

                <Link
                  to="/home/favourite"
                  onClick={closeMobileMenu}
                >
                  Favourite
                </Link>

                <button onClick={logout}>
                  Logout
                </button>

              </div>
            ) : (
              <div className="mobileMenu__auth">

                <button
                  className="mobileMenu__signup"
                  onClick={() => {
                    setMobileMenu(false);
                    navigate("/signup");
                  }}
                >
                  Sign up
                </button>

                <button
                  className="mobileMenu__login"
                  onClick={() => {
                    setMobileMenu(false);
                    navigate("/login");
                  }}
                >
                  Login
                </button>

              </div>
            )}

          </div>
        )}

      </nav>
    </div>
  );
}

export default NavBar;