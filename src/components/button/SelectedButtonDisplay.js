import React from "react";

/**
 * SelectedButtonDisplay component shows the current chosen button style.
 */
export default function SelectedButtonDisplay({ selectedButtonStyle, onClick }) {
  const buttonStyle = selectedButtonStyle || "Style 1";

  return (
    <div className="selected-fabric-display" onClick={onClick}>
      <div className="button-style-display">
        <div className="button-style-preview">
          <img
            src={`/button/button${buttonStyle.replace("Style ", "")}.png`}
            alt={`Button ${buttonStyle}`}
            className="button-style-icon"
          />
        </div>
      </div>
      <div className="selected-fabric-name">{buttonStyle}</div>
    </div>
  );
}
