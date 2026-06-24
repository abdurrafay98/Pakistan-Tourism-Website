import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./../css/Navbar.css";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);

  // Load user on refresh
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Logout
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <>
      <nav className="navbar">

        {/* LOGO */}
        <div className="nav-left">
          <h2 className="logo">
            Travel<span className="logo-accent">X</span>
          </h2>
        </div>

        {/* NAV LINKS */}
        <ul className="nav-center">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/hotel-booking">Hotels</Link></li>
          <li><Link to="/flight-booking">Flights</Link></li>
          <li><Link to="/car-rental">Cars</Link></li>
        </ul>

        {/* RIGHT SIDE */}
        <div className="nav-right">

          {/* IF USER LOGGED IN */}
          {user ? (
            <>
              <span className="username">
                👋 {user.full_name}
              </span>

              <button className="logout" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button className="signin" onClick={() => setShowSignIn(true)}>
                Sign In
              </button>

              <button className="signup" onClick={() => setShowSignUp(true)}>
                Sign Up
              </button>
            </>
          )}
        </div>
      </nav>

      {/* ================= SIGN IN MODAL ================= */}
      {showSignIn && (
        <div className="modal-overlay" onClick={() => setShowSignIn(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>

            <span className="close" onClick={() => setShowSignIn(false)}>✖</span>

            <h2>Sign In</h2>

            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Password" />

            <button
              className="modal-btn"
              onClick={async () => {
                const email = document.querySelectorAll("input")[0].value;
                const password = document.querySelectorAll("input")[1].value;

                const res = await fetch("http://localhost:5000/api/auth/signin", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ email, password }),
                });

                const data = await res.json();

                if (res.status === 200) {
                  localStorage.setItem("user", JSON.stringify(data.user));
                  setUser(data.user);
                  setShowSignIn(false);
                } else {
                  alert(data.message || "Login failed");
                }
              }}
            >
              Login
            </button>

            <p onClick={() => {
              setShowSignIn(false);
              setShowSignUp(true);
            }}>
              Don't have an account? Sign Up
            </p>

          </div>
        </div>
      )}

      {/* ================= SIGN UP MODAL ================= */}
      {showSignUp && (
        <div className="modal-overlay" onClick={() => setShowSignUp(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>

            <span className="close" onClick={() => setShowSignUp(false)}>✖</span>

            <h2>Sign Up</h2>

            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Password" />

            <button
              className="modal-btn"
              onClick={async () => {
                const name = document.querySelectorAll("input")[2].value;
                const email = document.querySelectorAll("input")[3].value;
                const password = document.querySelectorAll("input")[4].value;

                const res = await fetch("http://localhost:5000/api/auth/signup", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ name, email, password }),
                });

                const data = await res.json();

                if (res.status === 201) {
                  alert("Account created! Please sign in.");
                  setShowSignUp(false);
                  setShowSignIn(true);
                } else {
                  alert(data.message || "Signup failed");
                }
              }}
            >
              Create Account
            </button>

            <p onClick={() => {
              setShowSignUp(false);
              setShowSignIn(true);
            }}>
              Already have an account? Sign In
            </p>

          </div>
        </div>
      )}
    </>
  );
}