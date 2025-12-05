
import React, { useContext } from "react";
import { UserContext } from "./UserContext";

const Home = () => {
  const name = useContext(UserContext);
    const headingStyle = {
    backgroundColor: "green",
    color: "white",
    padding: "15px 30px",
    borderRadius: "10px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    marginBottom: "20px",
  };
  const paragraphStyle = {
    fontSize: "18px",
    fontWeight: "500",
  };
  return (
    <div>
      <h2 style={headingStyle}>Home Page</h2>
      <p style={paragraphStyle}>Welcome, {name}!</p>
    </div>
  );
};

export default Home;
