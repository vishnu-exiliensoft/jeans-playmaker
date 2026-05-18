import React from "react";

/**
 * ButtonOptionsPanel component displays button style options.
 * It slides in and out based on the isVisible prop.
 */
export default function ButtonOptionsPanel({
  selectedButtonStyle,
  setSelectedButtonStyle,
  isVisible,
}) {

  return (
    <div
      className={`fabric-options-container ${isVisible ? "is-visible" : ""}`}
    >
      <h3 className="fabric-options-title">Button Style Options</h3>
      
      <div className="fabric-list-container">
        <div className="button-style-options">
          {Array.from({ length: 12 }, (_, index) => {
            const styleNumber = index + 1;
            const styleName = `Style ${styleNumber}`;
            const isSelected = selectedButtonStyle === styleName;
            
            return (
              <div
                key={styleName}
                onClick={() => setSelectedButtonStyle(styleName)}
                className={`button-style-option-item ${
                  isSelected ? "is-selected" : ""
                }`}
              >
                <div className="button-style-preview">
                  <img
                    src={`/button/button${styleNumber}.png`}
                    alt={`Button Style ${styleNumber}`}
                    className="button-style-icon"
                  />
                </div>
                <div className="style-name">{styleName}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
