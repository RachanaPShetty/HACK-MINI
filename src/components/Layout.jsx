import React from "react";

const Layout = ({ children }) => {
  return (
    <div
      style={{
        position: "relative",  // ✅ added
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "calc(100vh - 60px)", // leaves space for navbar
        width: "100vw",
      }}
    >
      {children}
    </div>
  );
};

export default Layout;
