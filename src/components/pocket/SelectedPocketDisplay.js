import React from "react";

export default function SelectedPocketDisplay({ 
  selectedPocket, 
  selectedBackPocketStyle, 
  selectedFrontPocketStyle, 
  selectedCoinPocketStyle,
  onClick 
}) {
  const getPocketDisplayName = (pocketKey) => {
    switch (pocketKey) {
      case "yes":
        return "With Pocket";
      case "no":
        return "No Pocket";
      default:
        return "Select Pocket";
    }
  };

  const backPocketStyle = selectedBackPocketStyle || "Style 1";
  const frontPocketStyle = selectedFrontPocketStyle || "Style 1";
  const coinPocketStyle = selectedCoinPocketStyle || "No Pocket";

  // Get back pocket image
  const backPocketStyleNumber = backPocketStyle.replace("Style ", "");
  const backPocketMeshName = `BP00${backPocketStyleNumber}`;
  const backPocketImageUrl = `/pocket/backpocket/${backPocketMeshName}.svg`;

  // Get front pocket image
  const frontPocketStyleNumber = frontPocketStyle.replace("Style ", "");
  let frontPocketMeshName;
  if (frontPocketStyleNumber === "1") {
    frontPocketMeshName = "FB001Thread";
  } else if (frontPocketStyleNumber === "2") {
    frontPocketMeshName = "FB002Thread";
  } else if (frontPocketStyleNumber === "3") {
    frontPocketMeshName = "FPT003Thread";
  } else if (frontPocketStyleNumber === "4") {
    frontPocketMeshName = "FPT004Thread";
  } else if (frontPocketStyleNumber === "5") {
    frontPocketMeshName = "FPT005Thread";
  }
  const frontPocketImageUrl = `/pocket/frontpocket/${frontPocketMeshName}.svg`;

  // Get coin pocket image
  let coinPocketImageUrl;
  if (coinPocketStyle === "No Pocket") {
    coinPocketImageUrl = "/no_select.svg";
  } else {
    const coinPocketStyleNumber = coinPocketStyle.replace("Style ", "");
    let coinPocketMeshName;
    if (coinPocketStyleNumber === "1") {
      coinPocketMeshName = "FB001Thread";
    } else if (coinPocketStyleNumber === "2") {
      coinPocketMeshName = "FB002Thread";
    } else if (coinPocketStyleNumber === "3") {
      coinPocketMeshName = "FPT003Thread";
    } else if (coinPocketStyleNumber === "4") {
      coinPocketMeshName = "FPT004Thread";
    } else if (coinPocketStyleNumber === "5") {
      coinPocketMeshName = "FPT005Thread";
    }
    coinPocketImageUrl = `/pocket/frontpocket/${coinPocketMeshName}.svg`;
  }

  return (
    <div className="selected-fabric-display" onClick={onClick}>
      <div className="pocket-styles-display">
        <div className="pocket-style-item">
          <div className="pocket-image-preview-small">
            <img
              src={backPocketImageUrl}
              alt={`Back ${backPocketStyle}`}
              className="pocket-thumbnail-small"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/placeholder.png";
              }}
            />
          </div>
          <div className="pocket-style-label">Back</div>
        </div>
        <div className="pocket-style-item">
          <div className="pocket-image-preview-small">
            <img
              src={frontPocketImageUrl}
              alt={`Front ${frontPocketStyle}`}
              className="pocket-thumbnail-small"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/placeholder.png";
              }}
            />
          </div>
          <div className="pocket-style-label">Front</div>
        </div>
        <div className="pocket-style-item">
          <div className="pocket-image-preview-small">
            <img
              src={coinPocketImageUrl}
              alt={`Coin ${coinPocketStyle}`}
              className="pocket-thumbnail-small"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/placeholder.png";
              }}
            />
          </div>
          <div className="pocket-style-label">Coin</div>
        </div>
      </div>
      <div className="selected-fabric-name">
        {getPocketDisplayName(selectedPocket)}
      </div>
    </div>
  );
}
