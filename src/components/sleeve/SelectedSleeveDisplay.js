import React from "react";

/**
 * SelectedSleeveDisplay component shows the current chosen sleeve's image and name.
 */
export default function SelectedSleeveDisplay({ selectedSleeve, onClick }) {
  const sleeveData = {
    FullSleeve: {
      name: "Full Sleeve",
      imageUrl: "sleeves/longsleeve.svg", // public folder path
    },
    FrenchRound: {
      name: "French Round",
      imageUrl: "sleeves/french.svg",
    },
    FrenchAngel: {
      name: "French Angel",
      imageUrl: "sleeves/frenchangle.svg",
    },
  };

  const sleeve = sleeveData[selectedSleeve] || {
    name: "Select a sleeve style",
    imageUrl: "/placeholder.png",
  };

  return (
    <div className="selected-fabric-display" onClick={onClick}>
      <img
        src={sleeve.imageUrl}
        alt={sleeve.name}
        className="selected-fabric-thumbnail"
        style={{ width: 40, height: 40, marginRight: 8 }}
      />
      <div className="selected-fabric-name">{sleeve.name}</div>
    </div>
  );
}