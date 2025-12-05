import React, { createContext } from "react";

export const UserContext = createContext();//create 

export const UserProvider = ({ children }) => { //provide
  const name = "saran"; 
  

  return (
    <UserContext.Provider value={name}>
      {children}
    </UserContext.Provider>
  );}