import { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const usernameRef = useRef(null);
  const navigate = useNavigate();
useEffect(() => {
  // Clear the fields whenever Login page opens
  setUsername("");
  setPassword("");

  usernameRef.current.focus();
  usernameRef.current.style.backgroundColor = "yellow";
}, []);

  function gotoDashboard() {

    if (username.trim() === "" || password.trim() === "") {
      alert("Please enter Username and Password");
      usernameRef.current.focus();
      usernameRef.current.style.backgroundColor = "yellow";
      return;
    }
  
    if (username === "nishu" && password === "1234") {

      localStorage.setItem("username", username);
    
      alert("Welcome " + username + "! Login Successful.");
    
      navigate("/Dashboardstudent");
    
    
  
    } else {
      alert("Wrong Username or Password!");
      setPassword("");
      usernameRef.current.focus();
      usernameRef.current.style.backgroundColor = "yellow";
    }
  }

  return (

    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#2193b0,#6dd5ed)"
      }}
    >

      <div
        className="card shadow-lg border-0 p-5"
        style={{
          width: "100%",
          maxWidth: "450px",
          borderRadius: "20px"
        }}
      >

        <div className="text-center mb-4">

          <h2 className="fw-bold">
            Welcome Back
          </h2>

          <p className="text-muted">
            Login to continue
          </p>

        </div>

        <div className="mb-3">

          <label className="fw-bold mb-2">
            Username
          </label>
          <input
  ref={usernameRef}
  type="text"
  autoComplete="off"
  className="form-control"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              usernameRef.current.style.backgroundColor = "white";
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                gotoDashboard();
              }
            }}
          />

        </div>

        <div className="mb-4">

          <label className="fw-bold mb-2">
            Password
          </label>

          <div className="input-group">

            <input
              type={showPassword ? "text" : "password"}
              className="form-control"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  gotoDashboard();
                }
              }}
            />

            <button
              type="button"
              className="btn"
              style={{
                background: "linear-gradient(135deg,#2193b0,#6dd5ed)",
                color: "#fff"
              }}
              onClick={() => setShowPassword(!showPassword)}
            >
              <i
                className={
                  showPassword
                    ? "bi bi-eye-slash-fill"
                    : "bi bi-eye-fill"
                }
              ></i>
            </button>

          </div>

        </div>
        <div className="d-flex justify-content-end mb-4">

<Link
  to="/"
  className="text-decoration-none fw-bold"
  style={{ color: "#2193b0" }}
>
  Forgot Password?
</Link>

</div>

<button
className="btn w-100 py-3 fw-bold"
style={{
  background: "linear-gradient(135deg,#2193b0,#6dd5ed)",
  color: "#fff",
  border: "none",
  borderRadius: "30px",
  fontSize: "18px"
}}
onClick={gotoDashboard}
>
Login
</button>

<div className="text-center mt-4">

<i
  className="bi bi-facebook fs-4 mx-2"
  style={{ color: "#2193b0" }}
></i>

<i
  className="bi bi-instagram fs-4 mx-2"
  style={{ color: "#2193b0" }}
></i>

<i
  className="bi bi-linkedin fs-4 mx-2"
  style={{ color: "#2193b0" }}
></i>

<p className="mt-3 text-muted">
  © 2026 Tech Academy • All Rights Reserved
</p>

</div>

</div>

</div>

);

}

export default Login;