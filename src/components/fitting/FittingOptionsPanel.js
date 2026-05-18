import React from "react";

/**
 * FittingOptionsPanel component displays the list of available fitting styles.
 */

// Centralized fitting data with prices
export const FITTING_DATA = [
  {
    name: "Straight Fit",
    key: "StraightFit",
    imageUrl: "/fitting/straightfit.svg",
    price: 0,
  },
  {
    name: "Relaxed Fit",
    key: "RelaxedFit",
    imageUrl: "/fitting/relaxedfit.svg",
    price: 5,
  },
];

export default function FittingOptionsPanel({
  selectedFitting,
  setSelectedFitting,
  isVisible,
}) {
  // Use centralized fitting data
  const fittingOptions = FITTING_DATA.map(fitting => ({
    ...fitting,
    imageUrl: fitting.key === "StraightFit" ? "/fitting/straightfit.svg" : 
              fitting.key === "RelaxedFit" ? "/fitting/relaxedfit.svg" : 
              fitting.imageUrl || "/placeholder.png"
  }));

  return (
    <div
      className={`fabric-options-container ${isVisible ? "is-visible" : ""}`}
    >
      <h3 className="fabric-options-title">Select Fitting Style</h3>
      <div className="fabric-list-container">
        {fittingOptions.map((fitting) => {
          const isSelected = selectedFitting === fitting.key;
          return (
            <div
              key={fitting.key}
              onClick={() => setSelectedFitting(fitting.key)}
              className={`fabric-option-item ${
                isSelected ? "is-selected" : ""
              }`}
            >
              <div className="fitting-image-preview">
                <img
                  src={fitting.imageUrl}
                  alt={fitting.name}
                  className="fitting-thumbnail"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/placeholder.png";
                  }}
                />
              </div>
              <div className="fabric-details">
                <div className="fabric-name">{fitting.name}</div>
                <div className="fabric-price">
                  {fitting.price > 0 ? `SDG ${fitting.price}` : "Included"}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
