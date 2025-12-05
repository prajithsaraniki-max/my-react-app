import React from "react";
import Login from './Login';
const Home = ({ name }) => {
  return (
    <div>
      Home
      <Login name={name}/>
    </div>
  );
};

export default Home;
