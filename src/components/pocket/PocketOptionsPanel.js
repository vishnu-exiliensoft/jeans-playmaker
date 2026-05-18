import React, { useState } from "react";

/**
 * PocketOptionsPanel component displays pocket options with tabs for back pocket and front pocket styles.
 * It slides in and out based on the isVisible prop.
 */
export default function PocketOptionsPanel({
  selectedPocket,
  setSelectedPocket,
  selectedBackPocketStyle,
  setSelectedBackPocketStyle,
  selectedFrontPocketStyle,
  setSelectedFrontPocketStyle,
  selectedCoinPocketStyle,
  setSelectedCoinPocketStyle,
  selectedCoinPocket,
  setSelectedCoinPocket,
  isVisible,
  onSelection,
}) {
  const [activeTab, setActiveTab] = useState("back");

  const pocketOptions = [
    { name: "No Pocket", key: "no", imageUrl: "/no_pocket.png" },
    { name: "With Pocket", key: "yes", imageUrl: "/pocket.png" },
  ];

  const handlePocketSelection = (pocketKey) => {
    setSelectedPocket(pocketKey);
    // Close panel after selection if callback provided
    if (onSelection) {
      onSelection();
    }
  };

  if (!isVisible) return null;

  return (
    <div className={`fabric-options-container ${isVisible ? "is-visible" : ""}`}>
      <h3 className="fabric-options-title">Pocket Options</h3>
      
      {/* Tab Navigation */}
      <div className="button-tabs">
        <button
          className={`button-tab ${activeTab === "back" ? "active" : ""}`}
          onClick={() => setActiveTab("back")}
        >
          Back Pocket
        </button>
        <button
          className={`button-tab ${activeTab === "front" ? "active" : ""}`}
          onClick={() => setActiveTab("front")}
        >
          Front Pocket
        </button>
        <button
          className={`button-tab ${activeTab === "coin" ? "active" : ""}`}
          onClick={() => setActiveTab("coin")}
        >
          Coin Pocket
        </button>
      </div>

      {/* Tab Content */}
      <div className="fabric-list-container">
        {activeTab === "back" ? (
          // Back Pocket Style Tab
          <div className="button-style-options">
            {Array.from({ length: 8 }, (_, index) => {
              const styleNumber = index + 1;
              const styleName = `Style ${styleNumber}`;
              const meshName = `BP00${styleNumber}`;
              const imageUrl = `/pocket/backpocket/${meshName}.svg`;
              const isSelected = selectedBackPocketStyle === styleName;
              
              return (
                <div
                  key={styleName}
                  onClick={() => setSelectedBackPocketStyle(styleName)}
                  className={`button-style-option-item ${
                    isSelected ? "is-selected" : ""
                  }`}
                >
                  <div className="pocket-image-preview">
                    <img
                      src={imageUrl}
                      alt={styleName}
                      className="pocket-thumbnail"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/placeholder.png";
                      }}
                    />
                  </div>
                  <div className="style-name">{styleName}</div>
                </div>
              );
            })}
          </div>
        ) : activeTab === "front" ? (
          // Front Pocket Style Tab
          <div className="button-style-options">
            {Array.from({ length: 5 }, (_, index) => {
              const styleNumber = index + 1;
              const styleName = `Style ${styleNumber}`;
              let imageName;
              if (styleNumber === 1) {
                imageName = "FB001Thread";
              } else if (styleNumber === 2) {
                imageName = "FB002Thread";
              } else if (styleNumber === 3) {
                imageName = "FPT003Thread";
              } else if (styleNumber === 4) {
                imageName = "FPT004Thread";
              } else if (styleNumber === 5) {
                imageName = "FPT005Thread";
              }
              const imageUrl = `/pocket/frontpocket/${imageName}.svg`;
              const isSelected = selectedFrontPocketStyle === styleName;
              
              
              return (
                <div
                  key={styleName}
                  onClick={() => setSelectedFrontPocketStyle(styleName)}
                  className={`button-style-option-item ${
                    isSelected ? "is-selected" : ""
                  }`}
                >
                  <div className="pocket-image-preview">
                    <img
                      src={imageUrl}
                      alt={styleName}
                      className="pocket-thumbnail"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/placeholder.png";
                      }}
                    />
                  </div>
                  <div className="style-name">{styleName}</div>
                </div>
              );
            })}
          </div>
        ) : (
          // Coin Pocket Style Tab
          <div className="button-style-options">
            {Array.from({ length: 6 }, (_, index) => {
              let styleName, imageUrl;
              if (index === 0) {
                // No Pocket option
                styleName = "No Pocket";
                imageUrl = "/no_select.svg";
              } else {
                // Style 1 to Style 5
                const styleNumber = index;
                styleName = `Style ${styleNumber}`;
                let imageName;
                if (styleNumber === 1) {
                  imageName = "FB001Thread";
                } else if (styleNumber === 2) {
                  imageName = "FB002Thread";
                } else if (styleNumber === 3) {
                  imageName = "FPT003Thread";
                } else if (styleNumber === 4) {
                  imageName = "FPT004Thread";
                } else if (styleNumber === 5) {
                  imageName = "FPT005Thread";
                }
                imageUrl = `/pocket/frontpocket/${imageName}.svg`;
              }
              
              const isSelected = selectedCoinPocketStyle === styleName;
              
              return (
                <div
                  key={styleName}
                  onClick={() => {
                    setSelectedCoinPocketStyle(styleName);
                    if (styleName !== "No Pocket") {
                      setSelectedCoinPocket("yes");
                    } else {
                      setSelectedCoinPocket("no");
                    }
                  }}
                  className={`button-style-option-item ${
                    isSelected ? "is-selected" : ""
                  }`}
                >
                  <div className="pocket-image-preview">
                    <img
                      src={imageUrl}
                      alt={styleName}
                      className="pocket-thumbnail"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/placeholder.png";
                      }}
                    />
                  </div>
                  <div className="style-name">{styleName}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
