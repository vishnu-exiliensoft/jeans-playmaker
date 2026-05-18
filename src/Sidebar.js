/**
 * Sidebar Component - Main Customization Interface
 * 
 * This component provides the main user interface for customizing jeans.
 * It includes all the option panels and displays for different customization
 * categories like fabric, collar, buttons, pockets, etc.
 * 
 * @author Playmaker Team
 * @version 1.0.0
 */

import React, { useState } from "react";

// Import fabric-related components
import SelectedFabricDisplay from "./components/fabric/SelectedFabricDisplay";
import FabricOptionsPanel from "./components/fabric/FabricOptionsPanel";
import SelectedWholeFabricDisplay from "./components/fabric/SelectedWholeFabricDisplay";
import WholeFabricOptionsPanel from "./components/fabric/WholeFabricOptionsPanel";

// Import collar-related components
import SelectedCollarDisplay from "./components/collar/SelectedCollarDisplay";
import CollarOptionsPanel from "./components/collar/CollarOptionsPanel";

// Import shirt back components
import SelectedShirtBackDisplay from "./components/shirtback/SelectedShirtBackDisplay";
import ShirtBackOptionsPanel from "./components/shirtback/ShirtBackOptionsPanel";

// Import placket components
import SelectedPlacketDisplay from "./components/placket/SelectedPlacketDisplay";
import PlacketOptionsPanel from "./components/placket/PlacketOptionsPanel";

// Import fitting components
import SelectedFittingDisplay from "./components/fitting/SelectedFittingDisplay";
import FittingOptionsPanel from "./components/fitting/FittingOptionsPanel";

// Import fabric effect components
import SelectedFabricEffectDisplay from "./components/fabricEffect/SelectedFabricEffectDisplay";
import FabricEffectOptionsPanel from "./components/fabricEffect/FabricEffectOptionsPanel";

// Import pocket components
import SelectedPocketDisplay from "./components/pocket/SelectedPocketDisplay";
import PocketOptionsPanel from "./components/pocket/PocketOptionsPanel";

// Import logo components
import SelectedLogoDisplay from "./components/logo/SelectedLogoDisplay";
import LogoOptionsPanel from "./components/logo/LogoOptionsPanel";

// Import button components
import SelectedButtonDisplay from "./components/button/SelectedButtonDisplay";
import ButtonOptionsPanel from "./components/button/ButtonOptionsPanel";

// Import jeans thread components
import SelectedJeansThreadDisplay from "./components/jeansThread/SelectedJeansThreadDisplay";
import JeansThreadOptionsPanel from "./components/jeansThread/JeansThreadOptionsPanel";

/**
 * Sidebar Component - Main Customization Interface
 * 
 * This component manages all UI controls for jeans customization.
 * It receives all the necessary props from the parent App component
 * and manages the state for showing/hiding different option panels.
 * 
 * @param {Array} fabrics - Array of available fabric options
 * @param {Object} selectedFabric - Currently selected fabric
 * @param {Function} setSelectedFabric - Function to update selected fabric
 * @param {string} buttonColor - Current button color
 * @param {Function} setButtonColor - Function to update button color
 * @param {number} repeatScale - Texture repeat scale
 * @param {Function} setRepeatScale - Function to update repeat scale
 * @param {boolean} showItalianCollar - Whether to show Italian collar
 * @param {Function} setShowItalianCollar - Function to toggle Italian collar
 * @param {boolean} showFranchCollar - Whether to show French collar
 * @param {Function} setShowFranchCollar - Function to toggle French collar
 * @param {string} collarFabricTextureUrl - URL of collar fabric texture
 * @param {Function} setCollarFabricTextureUrl - Function to update collar texture
 * @param {string} addToCartMessage - Message to display when adding to cart
 * @param {Function} handleAddToCart - Function to handle add to cart action
 * @param {Function} randomColor - Function to generate random colors
 * @param {Array} collars - Array of available collar options
 * @param {Object} selectedCollar - Currently selected collar
 * @param {Function} setSelectedCollar - Function to update selected collar
 * @param {Object} selectedWholeFabric - Currently selected whole fabric
 * @param {Function} setSelectedWholeFabric - Function to update whole fabric
 * @param {string} selectedShirtBack - Currently selected shirt back style
 * @param {Function} setSelectedShirtBack - Function to update shirt back
 * @param {string} selectedPlacket - Currently selected placket style
 * @param {Function} setSelectedPlacket - Function to update placket
 * @param {Array} placketData - Array of available placket options
 * @param {string} selectedFitting - Currently selected fitting style
 * @param {Function} setSelectedFitting - Function to update fitting
 * @param {Array} fittingData - Array of available fitting options
 * @param {string} selectedFabricEffect - Currently selected fabric effect
 * @param {Function} setSelectedFabricEffect - Function to update fabric effect
 * @param {Array} fabricEffectData - Array of available fabric effects
 * @param {string} selectedPocket - Currently selected pocket option
 * @param {Function} setSelectedPocket - Function to update pocket
 * @param {string} selectedLogoMesh - Currently selected logo mesh
 * @param {Function} setSelectedLogoMesh - Function to update logo mesh
 * @param {string} logoImageUrl - URL of uploaded logo image
 * @param {Function} setLogoImageUrl - Function to update logo image
 * @param {boolean} logoEnabled - Whether logo is enabled
 * @param {Function} setLogoEnabled - Function to toggle logo
 * @param {Array} buttonHoleThreadColors - Array of available thread colors
 * @param {string} selectedButtonHoleThreadColor - Currently selected thread color
 * @param {Function} setSelectedButtonHoleThreadColor - Function to update thread color
 * @param {string} selectedButtonStyle - Currently selected button style
 * @param {Function} setSelectedButtonStyle - Function to update button style
 * @param {string} selectedBackPocketStyle - Currently selected back pocket style
 * @param {Function} setSelectedBackPocketStyle - Function to update back pocket style
 * @param {string} selectedFrontPocketStyle - Currently selected front pocket style
 * @param {Function} setSelectedFrontPocketStyle - Function to update front pocket style
 * @param {string} selectedCoinPocketStyle - Currently selected coin pocket style
 * @param {Function} setSelectedCoinPocketStyle - Function to update coin pocket style
 * @param {string} selectedCoinPocket - Whether coin pocket is selected
 * @param {Function} setSelectedCoinPocket - Function to toggle coin pocket
 */
const Sidebar = ({
  fabrics,
  selectedFabric,
  setSelectedFabric,
  buttonColor,
  setButtonColor,
  repeatScale,
  setRepeatScale,
  showItalianCollar,
  setShowItalianCollar,
  showFranchCollar,
  setShowFranchCollar,
  collarFabricTextureUrl,
  setCollarFabricTextureUrl,
  addToCartMessage,
  handleAddToCart,
  randomColor,
  collars,
  selectedCollar,
  setSelectedCollar,
  selectedWholeFabric,
  setSelectedWholeFabric,
  selectedShirtBack,
  setSelectedShirtBack,
  selectedPlacket,
  setSelectedPlacket,
  placketData,
  selectedFitting,
  setSelectedFitting,
  fittingData,
  selectedFabricEffect,
  setSelectedFabricEffect,
  fabricEffectData,
  selectedPocket,
  setSelectedPocket,
  selectedLogoMesh,
  setSelectedLogoMesh,
  logoImageUrl,
  setLogoImageUrl,
  logoEnabled,
  setLogoEnabled,
  buttonHoleThreadColors,
  selectedButtonHoleThreadColor,
  setSelectedButtonHoleThreadColor,
  selectedButtonStyle,
  setSelectedButtonStyle,
  selectedBackPocketStyle,
  setSelectedBackPocketStyle,
  selectedFrontPocketStyle,
  setSelectedFrontPocketStyle,
  selectedCoinPocketStyle,
  setSelectedCoinPocketStyle,
  selectedCoinPocket,
  setSelectedCoinPocket,
}) => {
  // State management for showing/hiding different option panels
  const [showFabricOptions, setShowFabricOptions] = useState(false); // Show/hide fabric options panel
  const [showWholeFabricOptions, setShowWholeFabricOptions] = useState(false); // Show/hide whole fabric options panel
  const [showCollarOptions, setShowCollarOptions] = useState(false); // Show/hide collar options panel
  const [showShirtBackOptions, setShowShirtBackOptions] = useState(false); // Show/hide shirt back options panel
  const [showPlacketOptions, setShowPlacketOptions] = useState(false); // Show/hide placket options panel
  const [showFittingOptions, setShowFittingOptions] = useState(false); // Show/hide fitting options panel
  const [showFabricEffectOptions, setShowFabricEffectOptions] = useState(false); // Show/hide fabric effect options panel
  const [showPocketOptions, setShowPocketOptions] = useState(false); // Show/hide pocket options panel
  const [showLogoOptions, setShowLogoOptions] = useState(false); // Show/hide logo options panel
  const [showButtonOptions, setShowButtonOptions] = useState(false); // Show/hide button options panel
  const [showJeansThreadOptions, setShowJeansThreadOptions] = useState(false); // Show/hide jeans thread options panel
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false); // Show/hide mobile sidebar

  /**
   * Toggle Panel Function
   * 
   * This function handles showing/hiding different option panels.
   * It ensures only one panel is open at a time by closing all others
   * and toggling the selected panel.
   * 
   * @param {string} panel - The name of the panel to toggle
   */
  const togglePanel = (panel) => {
    // Initialize all panels as closed
    const nextState = {
      fabric: false,
      whole: false,
      collar: false,
      shirtBack: false,
      placket: false,
      fitting: false,
      fabricEffect: false,
      pocket: false,
      logo: false,
      button: false,
      jeansThread: false,
    };
    
    // Get current state of the selected panel
    const current = {
      fabric: showFabricOptions,
      whole: showWholeFabricOptions,
      collar: showCollarOptions,
      shirtBack: showShirtBackOptions,
      placket: showPlacketOptions,
      fitting: showFittingOptions,
      fabricEffect: showFabricEffectOptions,
      pocket: showPocketOptions,
      logo: showLogoOptions,
      button: showButtonOptions,
      jeansThread: showJeansThreadOptions,
    }[panel];
    
    // Toggle the selected panel (if it was open, close it; if closed, open it)
    nextState[panel] = !current;

    // Update all panel states
    setShowFabricOptions(nextState.fabric);
    setShowWholeFabricOptions(nextState.whole);
    setShowCollarOptions(nextState.collar);
    setShowShirtBackOptions(nextState.shirtBack);
    setShowPlacketOptions(nextState.placket);
    setShowFittingOptions(nextState.fitting);
    setShowFabricEffectOptions(nextState.fabricEffect);
    setShowPocketOptions(nextState.pocket);
    setShowLogoOptions(nextState.logo);
    setShowButtonOptions(nextState.button);
    setShowJeansThreadOptions(nextState.jeansThread);
  };

  /**
   * Toggle Mobile Sidebar Function
   * 
   * This function toggles the mobile sidebar visibility.
   * Used for mobile responsive design.
   */
  const toggleMobileSidebar = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  /**
   * Close Mobile Sidebar Function
   * 
   * This function closes the mobile sidebar and all open panels.
   * Used when user wants to close the sidebar completely.
   */
  const closeMobileSidebar = () => {
    setIsMobileSidebarOpen(false); // Close mobile sidebar
    // Close all open panels when sidebar is closed
    setShowFabricOptions(false);
    setShowWholeFabricOptions(false);
    setShowCollarOptions(false);
    setShowShirtBackOptions(false);
    setShowPlacketOptions(false);
    setShowFittingOptions(false);
    setShowPocketOptions(false);
    setShowLogoOptions(false);
    setShowButtonOptions(false);
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="mobile-sidebar-toggle">
        <button 
          className="mobile-customize-btn"
          onClick={toggleMobileSidebar}
          aria-label="Toggle customization options"
        >
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/>
            <path d="M7 7h.01"/>
          </svg>
          <span>Customize</span>
        </button>
      </div>

      {/* Sidebar Content */}
      <div className={`ui-controls-container ${isMobileSidebarOpen ? 'mobile-open' : ''}`}>
        {/* Close button for mobile */}
        <button 
          className="mobile-close-btn"
          onClick={closeMobileSidebar}
          aria-label="Close customization options"
        >
          <svg 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        {/* All Selected Displays */}
        <div className="selected-displays-container">
          <SelectedWholeFabricDisplay
            selectedWholeFabric={selectedWholeFabric}
            onClick={() => togglePanel("whole")}
          />

         
          <SelectedFittingDisplay
            selectedFitting={selectedFitting}
            fittingData={fittingData}
            onClick={() => togglePanel("fitting")}
          />

          <SelectedFabricEffectDisplay
            selectedFabricEffect={selectedFabricEffect}
            fabricEffectData={fabricEffectData}
            onClick={() => togglePanel("fabricEffect")}
          />

          <SelectedPocketDisplay
            selectedPocket={selectedPocket}
            selectedBackPocketStyle={selectedBackPocketStyle}
            selectedFrontPocketStyle={selectedFrontPocketStyle}
            selectedCoinPocketStyle={selectedCoinPocketStyle}
            onClick={() => togglePanel("pocket")}
          />


          <SelectedButtonDisplay
            selectedButtonStyle={selectedButtonStyle}
            onClick={() => togglePanel("button")}
          />

          <SelectedJeansThreadDisplay
            selectedButtonHoleThreadColor={selectedButtonHoleThreadColor}
            buttonHoleThreadColors={buttonHoleThreadColors}
            onClick={() => togglePanel("jeansThread")}
          />
        </div>

        {/* All Options Containers */}
        <div className="options-containers">
          <WholeFabricOptionsPanel
            fabrics={fabrics}
            selectedWholeFabric={selectedWholeFabric}
            setSelectedWholeFabric={(fabric) => {
              setSelectedWholeFabric(fabric);
              setShowWholeFabricOptions(false);
            }}
            isVisible={showWholeFabricOptions}
          />

          <CollarOptionsPanel
            collars={collars}
            selectedCollar={selectedCollar}
            setSelectedCollar={(collar) => {
              setSelectedCollar(collar);
              setShowCollarOptions(false);
            }}
            isVisible={showCollarOptions}
            showItalianCollar={showItalianCollar}
            setShowItalianCollar={(value) => {
              setShowItalianCollar(value);
              setShowCollarOptions(false);
            }}
            showFranchCollar={showFranchCollar}
            setShowFranchCollar={(value) => {
              setShowFranchCollar(value);
              setShowCollarOptions(false);
            }}
            collarFabricTextureUrl={collarFabricTextureUrl}
            setCollarFabricTextureUrl={(url) => {
              setCollarFabricTextureUrl(url);
              setShowCollarOptions(false);
            }}
          />

          <FabricOptionsPanel
            fabrics={fabrics}
            selectedFabric={selectedFabric}
            setSelectedFabric={(fabric) => {
              setSelectedFabric(fabric);
              setShowFabricOptions(false);
            }}
            isVisible={showFabricOptions}
            repeatScale={repeatScale}
            setRepeatScale={setRepeatScale}
          />

          <ShirtBackOptionsPanel
            selectedShirtBack={selectedShirtBack}
            setSelectedShirtBack={(shirtBackKey) => {
              // normalize: ensure string key
              const key =
                typeof shirtBackKey === "string"
                  ? shirtBackKey
                  : (shirtBackKey && shirtBackKey.backendkey) || "";
              setSelectedShirtBack(key);
              setShowShirtBackOptions(false);
            }}
            isVisible={showShirtBackOptions}
          />

          <PlacketOptionsPanel
            placketData={placketData}
            selectedPlacket={selectedPlacket}
            setSelectedPlacket={(placketKey) => {
              setSelectedPlacket(placketKey);
              setShowPlacketOptions(false);
            }}
            isVisible={showPlacketOptions}
          />

          <FittingOptionsPanel
            fittingData={fittingData}
            selectedFitting={selectedFitting}
            setSelectedFitting={(fittingKey) => {
              setSelectedFitting(fittingKey);
              setShowFittingOptions(false);
            }}
            isVisible={showFittingOptions}
          />

          <FabricEffectOptionsPanel
            fabricEffectData={fabricEffectData}
            selectedFabricEffect={selectedFabricEffect}
            setSelectedFabricEffect={(effectKey) => {
              setSelectedFabricEffect(effectKey);
              setShowFabricEffectOptions(false);
            }}
            isVisible={showFabricEffectOptions}
          />

          <PocketOptionsPanel
            selectedPocket={selectedPocket}
            setSelectedPocket={setSelectedPocket}
            selectedBackPocketStyle={selectedBackPocketStyle}
            setSelectedBackPocketStyle={setSelectedBackPocketStyle}
            selectedFrontPocketStyle={selectedFrontPocketStyle}
            setSelectedFrontPocketStyle={setSelectedFrontPocketStyle}
            selectedCoinPocketStyle={selectedCoinPocketStyle}
            setSelectedCoinPocketStyle={setSelectedCoinPocketStyle}
            selectedCoinPocket={selectedCoinPocket}
            setSelectedCoinPocket={setSelectedCoinPocket}
            isVisible={showPocketOptions}
            onSelection={() => setShowPocketOptions(false)}
          />


          <ButtonOptionsPanel
            selectedButtonStyle={selectedButtonStyle}
            setSelectedButtonStyle={(style) => {
              setSelectedButtonStyle(style);
              // Save to localStorage
              try {
                localStorage.setItem("shirt_selectedButtonStyle", style);
              } catch (err) {}
            }}
            isVisible={showButtonOptions}
            onSelection={() => setShowButtonOptions(false)}
          />

          <JeansThreadOptionsPanel
            buttonHoleThreadColors={buttonHoleThreadColors}
            selectedButtonHoleThreadColor={selectedButtonHoleThreadColor}
            setSelectedButtonHoleThreadColor={(color) => {
              setSelectedButtonHoleThreadColor(color);
              // Save to localStorage
              try {
                localStorage.setItem("shirt_selectedButtonHoleThreadColor", color);
              } catch (err) {}
            }}
            isVisible={showJeansThreadOptions}
            onSelection={() => setShowJeansThreadOptions(false)}
          />
        </div>




      </div>
    </>
  );
};

export default Sidebar;
