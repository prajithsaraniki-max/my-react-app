
import React, { useContext } from "react";
import { UserContext } from "./UserContext";

const Login = () => {
  const name = useContext(UserContext);
  const headingStyle = {
    backgroundColor: "green",
    color: "white",
    padding: "15px 30px",
    borderRadius: "10px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    marginBottom: "20px",
  };
  return (
    <div>
      <h2 style={headingStyle}>Login Page</h2>
      <p>Hello, {name}! Please log in.</p>
    </div>
  );
};

export default Login;

