import React from "react";

/**
 * SelectedJeansThreadDisplay component shows the current chosen jeans thread color.
 */
export default function SelectedJeansThreadDisplay({ 
  selectedButtonHoleThreadColor, 
  buttonHoleThreadColors, 
  onClick 
}) {
  const selectedThread = buttonHoleThreadColors?.find(
    button => button.color === selectedButtonHoleThreadColor
  ) || {
    name: "Select jeans thread",
    color: "#000000",
    imageUrl: "/placeholder.png"
  };

  return (
    <div className="selected-fabric-display" onClick={onClick}>
      <img
        src={selectedThread.imageUrl}
        alt={selectedThread.name}
        className="selected-fabric-thumbnail"
        style={{ width: 40, height: 40, marginRight: 8 }}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "/placeholder.png";
        }}
      />
      <div className="selected-fabric-name">{selectedThread.name}</div>
    </div>
  );
}
