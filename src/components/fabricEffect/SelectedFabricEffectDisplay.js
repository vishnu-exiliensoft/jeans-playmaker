import React from "react";

/**
 * SelectedFabricEffectDisplay component shows the current chosen fabric effect's image and name.
 */
export default function SelectedFabricEffectDisplay({ selectedFabricEffect, fabricEffectData, onClick }) {
  const getFabricEffectDisplayInfo = (effectKey) => {
    switch (effectKey) {
      case "StoneWash":
        return {
          name: "Stone Wash",
          imageUrl: "/fabric_effect/stonewash.png"
        };
      case "UsedWashEffect":
        return {
          name: "Used Wash Effect",
          imageUrl: "/fabric_effect/used_effect.png"
        };
      case "UsedEffectWithWrinkles":
        return {
          name: "Used Effect with wrinkles",
          imageUrl: "/fabric_effect/effect_with_winkles.png"
        };
      default:
        return {
          name: "Select a fabric effect",
          imageUrl: "/placeholder.png"
        };
    }
  };

  const effect = getFabricEffectDisplayInfo(selectedFabricEffect);

  return (
    <div className="selected-fabric-display" onClick={onClick}>
      <img
        src={effect.imageUrl}
        alt={effect.name}
        className="fabric-effect-thumbnail-sidebar"
        style={{ marginRight: 8 }}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "/placeholder.png";
        }}
      />
      <div className="selected-fabric-name">{effect.name}</div>
    </div>
  );
}
