import React from "react";

/**
 * SelectedShirtBackDisplay component shows the current chosen shirt back's image and name.
 */
export default function SelectedShirtBackDisplay({ selectedShirtBack, onClick }) {
  const shirtBackData = {
    SidePlacket: {
      name: "Side Placket",
      imageUrl: "/back/sideplate.svg",
    },
    BoxPlate: {
      name: "Box Plate",
      imageUrl: "/back/boxplate.svg",
    },
    Plan: {
      name: "Plan",
      imageUrl: "/back/plainback.svg",
    },
  };

  const shirtBack = shirtBackData[selectedShirtBack] || {
    name: "Select a shirt back style",
    imageUrl: "/placeholder.png",
  };

  return (
    <div className="selected-fabric-display" onClick={onClick}>
      <img
        src={shirtBack.imageUrl}
        alt={shirtBack.name}
        className="selected-fabric-thumbnail"
        style={{ width: 40, height: 40, marginRight: 8 }}
      />
      <div className="selected-fabric-name">{shirtBack.name}</div>
    </div>
  );
}
