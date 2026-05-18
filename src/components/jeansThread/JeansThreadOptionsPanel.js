import React from "react";

/**
 * JeansThreadOptionsPanel component displays jeans thread color options.
 * It slides in and out based on the isVisible prop.
 */
export default function JeansThreadOptionsPanel({
  buttonHoleThreadColors,
  selectedButtonHoleThreadColor,
  setSelectedButtonHoleThreadColor,
  isVisible,
}) {
  return (
    <div
      className={`fabric-options-container ${isVisible ? "is-visible" : ""}`}
    >
      <h3 className="fabric-options-title">Jeans Thread Options</h3>
      
      <div className="fabric-list-container">
        {buttonHoleThreadColors.length === 0 ? (
          <div className="loading-collars-message">Loading Jeans Thread Colors...</div>
        ) : (
          <div className="button-style-options">
            {buttonHoleThreadColors.map((button) => {
              const color = button.color;
              const colorName = button.name;
              const isSelected = selectedButtonHoleThreadColor === color;
              
              return (
                <div
                  key={color}
                  onClick={() => setSelectedButtonHoleThreadColor(color)}
                  className={`button-style-option-item ${
                    isSelected ? "is-selected" : ""
                  }`}
                >
                  <div className="pocket-image-preview">
                    <img
                      src={button.imageUrl}
                      alt={colorName}
                      className="pocket-thumbnail"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/placeholder.png";
                      }}
                    />
                  </div>
                  <div className="style-name">{colorName}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
