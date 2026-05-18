import React from "react";

/**
 * SleeveOptionsPanel component displays the list of available sleeve options.
 * It slides in and out based on the isVisible prop.
 */
export default function SleeveOptionsPanel({
  selectedSleeve,
  setSelectedSleeve,
  isVisible,
  onSelection,
}) {
  const sleeveOptions = [
    { name: "Full Sleeve", key: "FullSleeve", imageUrl: "sleeves/longsleeve.svg" },
    { name: "French Round", key: "FrenchRound", imageUrl: "sleeves/french.svg" },
    { name: "French Angel", key: "FrenchAngel", imageUrl: "sleeves/frenchangle.svg" },
  ];

  const handleSleeveSelection = (sleeveKey) => {
    setSelectedSleeve(sleeveKey);
    // Close panel after selection if callback provided
    if (onSelection) {
      onSelection();
    }
  };

  return (
    <div
      className={`fabric-options-container ${isVisible ? "is-visible" : ""}`}
    >
      <h3 className="fabric-options-title">Select Sleeve Style</h3>
      <div className="fabric-list-container">
       { sleeveOptions.map((sleeve) => {
    const isSelected = selectedSleeve === sleeve.key;
    return (
      <div
        key={sleeve.key}
        onClick={() => handleSleeveSelection(sleeve.key)}
        className={`fabric-option-item ${isSelected ? "is-selected" : ""}`}
      >
        <img
          src={sleeve.imageUrl}
          alt={sleeve.name}
          className="fabric-option-thumbnail"
        />
        <div className="fabric-details">
          <div className="fabric-name">{sleeve.name}</div>
        </div>
      </div>
    );
})}
      </div>
    </div>
  );
}