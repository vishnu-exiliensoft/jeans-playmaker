/**
 * SelectedWholeFabricDisplay Component
 * 
 * This component displays the currently selected whole-jeans fabric.
 * It shows the fabric image and name, and handles click events to open
 * the fabric selection panel.
 * 
 * @author Playmaker Team
 * @version 1.0.0
 */

import React from "react";

/**
 * SelectedWholeFabricDisplay Component
 * 
 * Shows the currently chosen whole-jeans fabric's image and name.
 * Structure intentionally mirrors SelectedFabricDisplay for consistency.
 * 
 * @param {Object} selectedWholeFabric - The currently selected whole fabric object
 * @param {Function} onClick - Function to call when the display is clicked
 * @returns {JSX.Element} The fabric display component
 */
export default function SelectedWholeFabricDisplay({
  selectedWholeFabric,
  onClick,
}) {
  // Fallback image to show if fabric image fails to load
  const fallbackImage = "/placeholder.png";

  // Get fabric image URL or use fallback
  const imageUrl = selectedWholeFabric?.imageUrl || fallbackImage;
  // Get fabric name or use default text
  const fabricName = selectedWholeFabric?.name || "Select whole-jeans fabric";

  return (
    <div className="selected-fabric-display" onClick={onClick}>
      <img
        src={imageUrl}
        alt={fabricName}
        className="selected-fabric-image"
        onError={(e) => {
          // Handle image loading errors by setting fallback image
          e.target.onerror = null; // Prevent infinite loop
          e.target.src = fallbackImage; // Set fallback image
        }}
      />
      <div className="selected-fabric-name">Jeans Fabric: {fabricName}</div>
    </div>
  );
}
