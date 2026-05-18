import React from "react";

/**
 * SelectedFittingDisplay component shows the current chosen fitting's image and name.
 */
export default function SelectedFittingDisplay({ selectedFitting, fittingData, onClick }) {
  const getFittingDisplayInfo = (fittingKey) => {
    switch (fittingKey) {
      case "StraightFit":
        return {
          name: "Straight Fit",
          imageUrl: "/fitting/straightfit.svg"
        };
      case "RelaxedFit":
        return {
          name: "Relaxed Fit",
          imageUrl: "/fitting/relaxedfit.svg"
        };
      default:
        return {
          name: "Select a fitting style",
          imageUrl: "/placeholder.png"
        };
    }
  };

  const fitting = getFittingDisplayInfo(selectedFitting);

  return (
    <div className="selected-fabric-display" onClick={onClick}>
      <img
        src={fitting.imageUrl}
        alt={fitting.name}
        className="fitting-thumbnail-sidebar"
        style={{ marginRight: 8 }}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "/placeholder.png";
        }}
      />
      <div className="selected-fabric-name">{fitting.name}</div>
    </div>
  );
}
