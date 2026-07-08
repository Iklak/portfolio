import React from "react";

function Button({ text, color, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`${color} px-6 py-3 rounded-lg font-semibold hover:scale-105 transition duration-300`}
    >
      {text}
    </button>
  );
}

export default Button;
