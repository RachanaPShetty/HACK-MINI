import React from "react";
import { useNavigate } from "react-router-dom";

const BackButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className="btn btn-secondary"
      style={{
        position: "fixed",  // stays in place
        top: "80px",        // below navbar
        left: "20px",
        zIndex: 1000,       // always on top
      }}
    >
      ⬅ 
    </button>
  );
};

export default BackButton;
