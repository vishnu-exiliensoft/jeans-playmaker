import React from "react";

/**
 * FabricEffectOptionsPanel component displays the list of available fabric effect styles.
 */

// Centralized fabric effect data with prices
export const FABRIC_EFFECT_DATA = [
  {
    name: "Stone Wash",
    key: "StoneWash",
    imageUrl: "/fabric_effect/stonewash.png",
    price: 0,
  },
  {
    name: "Used Wash Effect",
    key: "UsedWashEffect",
    imageUrl: "/fabric_effect/used_effect.png",
    price: 50,
  },
  {
    name: "Used Effect with wrinkles",
    key: "UsedEffectWithWrinkles",
    imageUrl: "/fabric_effect/effect_with_winkles.png",
    price: 8,
  },
];

export default function FabricEffectOptionsPanel({
  selectedFabricEffect,
  setSelectedFabricEffect,
  isVisible,
}) {
  // Use centralized fabric effect data
  const fabricEffectOptions = FABRIC_EFFECT_DATA.map(effect => ({
    ...effect,
    imageUrl: effect.key === "StoneWash" ? "/fabric_effect/stonewash.png" : 
              effect.key === "UsedWashEffect" ? "/fabric_effect/used_effect.png" : 
              effect.key === "UsedEffectWithWrinkles" ? "/fabric_effect/effect_with_winkles.png" : 
              effect.imageUrl || "/placeholder.png"
  }));

  return (
    <div
      className={`fabric-options-container ${isVisible ? "is-visible" : ""}`}
    >
      <h3 className="fabric-options-title">Select Fabric Effect</h3>
      <div className="fabric-list-container">
        {fabricEffectOptions.map((effect) => {
          const isSelected = selectedFabricEffect === effect.key;
          return (
            <div
              key={effect.key}
              onClick={() => setSelectedFabricEffect(effect.key)}
              className={`fabric-option-item ${
                isSelected ? "is-selected" : ""
              }`}
            >
              <div className="fabric-effect-image-preview">
                <img
                  src={effect.imageUrl}
                  alt={effect.name}
                  className="fabric-effect-thumbnail"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/placeholder.png";
                  }}
                />
              </div>
              <div className="fabric-details">
                <div className="fabric-name">{effect.name}</div>
                <div className="fabric-price">
                  {effect.price > 0 ? `SDG ${effect.price}` : "Included"}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
