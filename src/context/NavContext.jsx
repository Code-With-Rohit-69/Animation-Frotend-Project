import React, { createContext, useState } from "react";

export const NavbarContext = createContext();

export const NavContextProvider = ({ children }) => {
  const [navOpen, setNavOpen] = useState(false);

  const value = {
    navOpen,
    setNavOpen,
  };

  return (
    <NavbarContext.Provider value={value}>{children}</NavbarContext.Provider>
  );
};
