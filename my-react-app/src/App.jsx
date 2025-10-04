import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { useNavigate } from "react-router-dom";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const navigate = useNavigate();

  const goToProfile = () => {
    navigate("/profile");
  };

  return (
    <>
      <div className="login-container">
        <h1 className="welcome-text">Welcome!🌍</h1>
        <div className="login-box">
          <input type="text" placeholder="Username" />
          <input type="password" placeholder="Password" />
          <button className="login-button">Login</button>
        </div>
      </div>
    </>
  );
}
export default App;
