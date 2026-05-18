/**
 * WholeFabricOptionsPanel Component
 * 
 * This component displays a panel for selecting whole-jeans fabric options.
 * It mirrors the structure of FabricOptionsPanel for consistency but is
 * specifically designed for selecting fabrics that apply to the entire jeans.
 * 
 * @author Playmaker Team
 * @version 1.0.0
 */

import React from "react";

/**
 * WholeFabricOptionsPanel Component
 * 
 * Displays a panel for selecting whole-jeans fabric options.
 * Mirrors FabricOptionsPanel structure but is intended for selecting
 * a fabric that applies to the entire jeans. UI/structure kept same for familiarity.
 * 
 * @param {Array} fabrics - Array of available fabric options
 * @param {Object} selectedWholeFabric - Currently selected whole fabric
 * @param {Function} setSelectedWholeFabric - Function to update selected whole fabric
 * @param {boolean} isVisible - Whether the panel is visible
 * @returns {JSX.Element} The fabric options panel component
 */
export default function WholeFabricOptionsPanel({
  fabrics,
  selectedWholeFabric,
  setSelectedWholeFabric,
  isVisible,
}) {
  return (
    <div
      className={`fabric-options-container ${isVisible ? "is-visible" : ""}`}
    >
      <h3 className="fabric-options-title">Select Whole-Jeans Fabric</h3>
      <div className="fabric-list-container">
        {/* Show loading message if no fabrics are available */}
        {fabrics.length === 0 ? (
          <div className="loading-fabrics-message">Loading fabrics...</div>
        ) : (
          /* Render fabric options list */
          fabrics.map((fabric) => {
            // Check if this fabric is currently selected
            const isSelected =
              selectedWholeFabric && selectedWholeFabric.id === fabric.id;

            return (
              <div
                key={fabric.id}
                onClick={() => setSelectedWholeFabric(fabric)}
                className={`fabric-option-item ${
                  isSelected ? "is-selected" : ""
                }`}
              >
                {/* Fabric thumbnail image */}
                <div className="fabric-thumbnail-wrapper">
                  <img
                    src={fabric.imageUrl}
                    alt={fabric.name}
                    className="fabric-option-thumbnail"
                  />
                </div>
                {/* Fabric details section */}
                <div className="fabric-details">
                  <div className="fabric-name">{fabric.name}</div>
                  <div className="fabric-info">{fabric.info}</div>
                  <div className="fabric-rating">
                    <span className="star-rating">★★★★☆</span> 4.5 (1379 votes)
                  </div>
                </div>
                {/* Fabric price display */}
                <div className="fabric-price">SDG {fabric.price}</div>
                {/* Info button (currently non-functional) */}
                <button className="ui-button info-button">INFO</button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
