import React from "react";
import "./Hide.css";

function Hide() {
  const showText = true; // Change to false to hide the message

  return (
    <div className="hide-box">
      <h2 className="title">Show / Hide Text</h2>

      {showText ? (
        <p className="message">Hello, World!</p>
      ) : (
        <p className="message hidden">Text is Hidden</p>
      )}
    </div>
  );
}

export default Hide;
