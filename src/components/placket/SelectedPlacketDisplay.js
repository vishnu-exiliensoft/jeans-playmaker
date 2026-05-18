import React from "react";

/**
 * SelectedPlacketDisplay component shows the current chosen placket's image and name.
 */
export default function SelectedPlacketDisplay({ selectedPlacket, placketData, onClick }) {
  const placket = placketData?.find(p => p.key === selectedPlacket) || {
    name: "Select a placket style",
    imageUrl: "/placeholder.png",
  };

  return (
    <div className="selected-fabric-display" onClick={onClick}>
      <img
        src={placket.imageUrl}
        alt={placket.name}
        className="selected-fabric-thumbnail"
        style={{ width: 40, height: 40, marginRight: 8 }}
      />
      <div className="selected-fabric-name">{placket.name}</div>
    </div>
  );
}
