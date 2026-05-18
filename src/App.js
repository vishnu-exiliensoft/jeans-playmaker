/**
 * Main App Component for Playmaker Jeans Customizer
 * 
 * This is the main application component that handles:
 * - 3D model rendering and customization
 * - State management for all customization options
 * - Price calculation and cart functionality
 * - Local storage persistence
 * - API data fetching
 * 
 * @author Playmaker Team
 * @version 1.0.0
 */

import React, { useRef, useEffect, useState } from "react";
import { Canvas, useLoader, useThree, useFrame } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import {
  TextureLoader,
  RepeatWrapping,
  SRGBColorSpace,
  DirectionalLight,
  PCFSoftShadowMap,
  ACESFilmicToneMapping,
} from "three";
import { OrbitControls, SoftShadows } from "@react-three/drei";
import { gsap } from "gsap"; // Import gsap for smooth animations

// Import custom components and API functions
import Sidebar from "./Sidebar";
import {
  fetchFabricsData,
  fetchCollarsData,
  fetchButtonsData,
} from "./api/api";
import { FABRIC_EFFECT_DATA } from "./components/fabricEffect/FabricEffectOptionsPanel";
import { FITTING_DATA } from "./components/fitting/FittingOptionsPanel";

/**
 * ShirtModel Component - 3D Model Renderer
 * 
 * This component handles the 3D rendering and customization of the jeans model.
 * It applies textures, materials, and visibility logic based on user selections.
 * 
 * @param {string} fabricTextureUrl - URL of the main fabric texture
 * @param {number} repeatScale - Scale factor for texture repetition
 * @param {boolean} showItalianCollar - Whether to show Italian collar
 * @param {boolean} showFranchCollar - Whether to show French collar
 * @param {string} collarFabricTextureUrl - URL of collar fabric texture
 * @param {Object} selectedCollar - Selected collar configuration
 * @param {Object} selectedWholeFabric - Selected whole fabric configuration
 * @param {string} selectedShirtBack - Selected shirt back style
 * @param {string} selectedPlacket - Selected placket style
 * @param {string} selectedFitting - Selected fitting style
 * @param {string} selectedFabricEffect - Selected fabric effect
 * @param {string} selectedPocket - Selected pocket option
 * @param {string} selectedLogoMesh - Selected logo mesh name
 * @param {string} logoImageUrl - URL of uploaded logo image
 * @param {boolean} logoEnabled - Whether logo is enabled
 * @param {boolean} showFrontView - Whether to show front view
 * @param {Object} selectedButton - Selected button configuration
 * @param {string} selectedButtonHoleThreadColor - Color of button hole thread
 * @param {string} selectedButtonStyle - Selected button style
 * @param {string} selectedBackPocketStyle - Selected back pocket style
 * @param {string} selectedFrontPocketStyle - Selected front pocket style
 * @param {string} selectedCoinPocketStyle - Selected coin pocket style
 * @param {string} selectedCoinPocket - Whether coin pocket is selected
 * @param {boolean} isPocketSelected - Whether pocket is currently selected
 */
function ShirtModel({
  fabricTextureUrl,
  repeatScale,
  showItalianCollar,
  showFranchCollar,
  collarFabricTextureUrl,
  selectedCollar,
  selectedWholeFabric,
  selectedShirtBack,
  selectedPlacket,
  selectedFitting,
  selectedFabricEffect,
  selectedPocket,
  selectedLogoMesh,
  logoImageUrl,
  logoEnabled,
  showFrontView,
  selectedButton,
  selectedButtonHoleThreadColor,
  selectedButtonStyle,
  selectedBackPocketStyle,
  selectedFrontPocketStyle,
  selectedCoinPocketStyle,
  selectedCoinPocket,
  isPocketSelected,
}) {
  // Load 3D model and textures using React Three Fiber hooks
  const gltf = useLoader(GLTFLoader, "/jeans.glb"); // Load the main 3D jeans model
  const fabricTexture = useLoader(TextureLoader, fabricTextureUrl); // Load main fabric texture
  const { gl } = useThree(); // Get WebGL context for texture optimization
  
  // Load whole fabric texture (for full-shirt customization)
  const wholeFabricTexture = useLoader(
    TextureLoader,
    (selectedWholeFabric && selectedWholeFabric.imageUrl) || fabricTextureUrl
  );
  
  // Load collar fabric texture (for collar customization)
  const loadedCollarTexture = useLoader(
    TextureLoader,
    collarFabricTextureUrl || fabricTextureUrl
  );
  
  // Always call hooks unconditionally; fallback to a transparent data URL when no logo selected
  const transparentPixel =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIW2P8z/D/PwAI/wN5Zb0q1wAAAABJRU5ErkJggg==";
  const uploadedLogoTexture = useLoader(
    TextureLoader,
    logoImageUrl || transparentPixel
  );

  // Refs for 3D model manipulation and animation
  const ref = useRef(); // Reference to the 3D model
  const groupRef = useRef(); // Reference to the model group for rotation
  const [direction, setDirection] = useState(1); // Direction for auto-rotation
  const [isDragging, setIsDragging] = useState(false); // Track if user is dragging
  const dragStartXRef = useRef(0); // Store initial drag position
  const angularVelocityRef = useRef(0); // Store rotation velocity for smooth animation
  const hasLoggedMeshesRef = useRef(false); // Prevent duplicate mesh logging
  const basePositionsRef = useRef(new Map()); // Store base Y positions per mesh for dynamic positioning

  // Animation effect for front/back view rotation
  useEffect(() => {
    if (groupRef.current) {
      gsap.to(groupRef.current.rotation, {
        y: showFrontView ? 0 : Math.PI, // Rotate to front (0) or back (π)
        duration: 0.5, // Animation duration in seconds
        ease: "power2.out", // Easing function for smoother animation
      });
    }
  });

  // Auto-rotation direction change effect
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection((prev) => -prev); // Change rotation direction every 20 seconds
    }, 20000);
    return () => clearInterval(interval); // Cleanup interval on unmount
  }, []);

  // Animation frame loop for smooth rotation
  useFrame(() => {
    if (groupRef.current) {
      // Apply inertial rotation + tiny auto rotation
      groupRef.current.rotation.y +=
        angularVelocityRef.current + direction * 0.00005;
      // Apply damping for smooth easing (reduces velocity over time)
      angularVelocityRef.current *= 0.5;
      // Avoid denormals (very small numbers that can cause performance issues)
      if (Math.abs(angularVelocityRef.current) < 1e-6)
        angularVelocityRef.current = 0;
    }
  });

  // Main effect for model setup and texture configuration
  useEffect(() => {
    if (gltf && gltf.scene) {
      // Set model scale and position
      gltf.scene.scale.set(1.8, 1.8, 1.8); // Scale up the model for better visibility
      gltf.scene.position.y = 0; // Center the model vertically

      // Configure main fabric texture properties
      fabricTexture.wrapS = RepeatWrapping; // Enable texture wrapping on S axis
      fabricTexture.wrapT = RepeatWrapping; // Enable texture wrapping on T axis
      fabricTexture.repeat.set(repeatScale, repeatScale); // Set texture repeat scale
      fabricTexture.colorSpace = SRGBColorSpace; // Use sRGB color space for accurate colors
      if (gl && gl.capabilities) {
        fabricTexture.anisotropy = gl.capabilities.getMaxAnisotropy(); // Enable anisotropic filtering for better quality
      }

      // Configure logo texture to preserve original colors
      if (uploadedLogoTexture && logoImageUrl) {
        uploadedLogoTexture.colorSpace = SRGBColorSpace; // Use sRGB for accurate logo colors
        uploadedLogoTexture.generateMipmaps = true; // Generate mipmaps for better performance
        if (gl && gl.capabilities) {
          uploadedLogoTexture.anisotropy = gl.capabilities.getMaxAnisotropy(); // Enable anisotropic filtering
        }
        uploadedLogoTexture.needsUpdate = true; // Force texture update
      }

      // Configure whole fabric texture properties
      if (wholeFabricTexture) {
        wholeFabricTexture.wrapS = RepeatWrapping; // Enable texture wrapping
        wholeFabricTexture.wrapT = RepeatWrapping;
        wholeFabricTexture.repeat.set(repeatScale, repeatScale); // Set repeat scale
        wholeFabricTexture.colorSpace = SRGBColorSpace; // Use sRGB color space
        if (gl && gl.capabilities) {
          wholeFabricTexture.anisotropy = gl.capabilities.getMaxAnisotropy(); // Enable anisotropic filtering
        }
      }

      // Configure collar fabric texture properties
      if (collarFabricTextureUrl) {
        loadedCollarTexture.wrapS = RepeatWrapping; // Enable texture wrapping
        loadedCollarTexture.wrapT = RepeatWrapping;
        loadedCollarTexture.repeat.set(repeatScale, repeatScale); // Set repeat scale
        loadedCollarTexture.colorSpace = SRGBColorSpace; // Use sRGB color space
        if (gl && gl.capabilities) {
          loadedCollarTexture.anisotropy = gl.capabilities.getMaxAnisotropy(); // Enable anisotropic filtering
        }
      }

      // Set to track all mesh names for debugging
      const meshNameSet = new Set();

      // Traverse all meshes in the 3D model and apply customization logic
      gltf.scene.traverse((child) => {
        if (child.isMesh) {
          meshNameSet.add(child.name); // Track mesh name for debugging
          child.castShadow = true; // Enable shadow casting
          child.receiveShadow = true; // Enable shadow receiving

          // Ensure base position stored and reset each run to avoid accumulation
          const baseMap = basePositionsRef.current;
          if (!baseMap.has(child.name)) {
            baseMap.set(child.name, child.position.y); // Store original Y position
          }
          const baseY = baseMap.get(child.name);
          child.position.y = baseY; // Reset to base position

          // Hide SleeveRightLogo by making it fully transparent
          if ((child.name === "logo", "SleeveRightLogo")) {
            const matArray = Array.isArray(child.material)
              ? child.material.map((m) => m.clone()) // Clone array of materials
              : [child.material.clone()]; // Clone single material
            // child.visible = false; // Alternative: hide completely
            matArray.forEach((mat) => {
              mat.transparent = false; // Disable transparency
              mat.alphaTest = 0.5; // Set alpha test threshold
              mat.opacity = 1; // Set full opacity
              mat.depthWrite = true; // Enable depth writing
              mat.needsUpdate = true; // Force material update
            });
            child.material = matArray.length === 1 ? matArray[0] : matArray; // Apply material(s)
          }

          // Apply Whole-Shirt fabric to specific meshes when selected
          if (selectedWholeFabric) {
            // List of mesh names that should receive the whole fabric texture
            const wholeTargets = [
              "Left", "BoxPlacket", "BoxPlate", "Plan", "SidePlacket", "SinglePlacket",
              "RoundFlop", "ClassicSquar", "Solder", "AngleFlap", "Diamond",
              "ClassicAngle", "ClassicRound", "FrenchAngel", "FrenchRound",
              "FullSleeve", "Half", "AngleCuff", "Square", "RoundCuff",
              "StraightFront", "StraightBack", "RELAXED2", "RELAXEDWrinklesBack",
              "Wrinkles", "BackBodyTop", "balt", "FrontInnerPocket", "BPocket",
              "Loop", "TicketPocket", "OutlineCoinPocket", "coin2DownColor",
              "coin3Back", "OutlineCoin3"
              // "Outline", // Commented out as needed
            ]; // Extend this list as needed for new meshes
            
            // Apply whole fabric texture to matching meshes
            if (wholeTargets.includes(child.name)) {
              const matArray = Array.isArray(child.material)
                ? child.material.map((m) => m.clone()) // Clone array of materials
                : [child.material.clone()]; // Clone single material
              matArray.forEach((mat) => {
                mat.map = wholeFabricTexture; // Apply whole fabric texture
                mat.roughness = 0.8; // Set material roughness
                mat.metalness = 0.2; // Set material metalness
                mat.envMapIntensity = 0; // Disable environment mapping
                mat.needsUpdate = true; // Force material update
              });
              child.material = matArray.length === 1 ? matArray[0] : matArray; // Apply material(s)
            }
          }

          // Apply fabric texture to selected collar mesh
          if (selectedCollar && child.name === selectedCollar.backendkey) {
            const matArray = Array.isArray(child.material)
              ? child.material.map((m) => m.clone()) // Clone array of materials
              : [child.material.clone()]; // Clone single material

            matArray.forEach((mat) => {
              mat.map = fabricTexture; // Apply main fabric texture to collar
              mat.roughness = 1; // Set high roughness for fabric look
              mat.metalness = 0.2; // Set low metalness for fabric
              mat.envMapIntensity = 0; // Disable environment mapping
              mat.needsUpdate = true; // Force material update
            });

            child.material = matArray.length === 1 ? matArray[0] : matArray; // Apply material(s)
          }

          // Button styling based on selected button style - target specific button meshes
          const buttonMeshNames = [
            "PlacketBtn", // Main placket button
            "CollarBtnDown", // Collar button
            "3btnColler", // 3-button collar
            "2BtnCollar", // 2-button collar
            "1BandBtn", // Single band button
          ];

          // Button hole thread meshes - these show the stitching around button holes
          const buttonHoleThreadMeshNames = [
            "2btnHole", "3BtnHole", // Button holes
            "BoxThread", "BatmanThread", // Thread patterns
            "3BtnBandThread", "2btnBandThread", // Band thread patterns
            "ModenThread", "TuxedoThread", // Style-specific threads
            "BackThread", "FrontThread", // Position-specific threads
            "Coin_Pocket1", "coin_Pocket2Thread", "Coin_Pocket5", // Coin pocket threads
            "coin3Thread", "coinPocketThread4", // More coin pocket threads
            "BP001", "BP002", "BP003", "BP004", "BP005", "BP006", "BP007", "BP008", // Back pocket threads
            "FB001Thread", "FB002Thread", // Front pocket threads
            "FPT003Thread", "FPT004Thread", "FPT005Thread", // More front pocket threads
            "RELAXEDThread", // Relaxed fit thread
          ];

          // Debug: Check if this is a button mesh (currently empty for debugging)
          if (buttonMeshNames.includes(child.name)) {
          }

          // Apply button styling to selected button meshes
          if (selectedButton && buttonMeshNames.includes(child.name)) {
            // Make button mesh visible when button is selected
            child.visible = true;

            const matArray = Array.isArray(child.material)
              ? child.material.map((m) => m.clone()) // Clone array of materials
              : [child.material.clone()]; // Clone single material

            matArray.forEach((mat) => {
              // Apply button color from API if available
              if (selectedButton && selectedButton.color) {
                // Handle different color formats
                let colorValue = selectedButton.color;

                // If color doesn't start with #, add it
                if (
                  typeof colorValue === "string" &&
                  !colorValue.startsWith("#")
                ) {
                  colorValue = "#" + colorValue; // Add # prefix for hex colors
                }

                mat.color.set(colorValue); // Apply button color
              }
              mat.metalness = 0.2; // Set low metalness for button material
              mat.roughness = 1; // Set high roughness for button material
              mat.envMapIntensity = 0; // Disable environment mapping
              mat.needsUpdate = true; // Force material update
            });

            child.material = matArray.length === 1 ? matArray[0] : matArray; // Apply material(s)
          }

          // Button hole thread styling - apply selected button hole thread color
          if (
            selectedButtonHoleThreadColor &&
            buttonHoleThreadMeshNames.includes(child.name)
          ) {

            // Make button hole thread mesh visible
            child.visible = true;

            const matArray = Array.isArray(child.material)
              ? child.material.map((m) => m.clone())
              : [child.material.clone()];

            matArray.forEach((mat) => {
              // Handle different color formats
              let colorValue = selectedButtonHoleThreadColor;

              // If color doesn't start with #, add it
              if (
                typeof colorValue === "string" &&
                !colorValue.startsWith("#")
              ) {
                colorValue = "#" + colorValue;
              }

              mat.color.set(colorValue);

              mat.metalness = 0.2;
              mat.roughness = 1;
              mat.envMapIntensity = 0;
              mat.needsUpdate = true;
            });

            child.material = matArray.length === 1 ? matArray[0] : matArray;
          }

          // Logo meshes: hide all by default
          const logoMeshes = [
            "DownLogo",
            "fullSleevesLogo",
            "logo",
            "SleeveLeftLogo",
            "SleeveRightLogo",
          ];
          if (logoMeshes.includes(child.name)) {
            child.visible = false;
          }

          // Sleeve Start Dynamic
          const sleeveMeshes = [
            // "MonigramLogo",
            "Monogram",
            "Monogram2",
            "Monogram3",
            "Logo"
          ];

          // Hide all sleeve meshes by default
          if (sleeveMeshes.includes(child.name)) {
            child.visible = false;
          }

          // Sleeve End Dynamic


          // Dynamic Collar (duplicate list used earlier)
          const dynamicCollar = [
            "Tuxedo",
            "Batman",
            "CollerIttalian",
            "Moden",
            "Round",
            "BtnDown",

            "Franch",
            "CutAway",
            "3btn_band",
            "2BtnBand",
            "CollarBtnDown",
            "Band",
          ];

          // Hide all dynamic collar meshes by default (early)
          if (dynamicCollar.includes(child.name)) {
            child.visible = false;
          }

          // Collar Start Dyanmic

          const collarsAndThread = [
            "Tuxedo",
            "Batman",
            "CollerIttalian",
            "Moden",
            "Round",
            "BtnDown",
            // "Band",
            "Franch",
            "CutAway",
            "3btn_band",
            "2BtnBand",
            "RoundThread",
            "ModenThread",
            "ItalianCollarThread",
            "BatmanThread",
            "BtnDownThread",
            "FranchThread",
            "CutAwayThread",
            "CollarBtnDown",
            "TuxedoThread",
            "3BtnBandThread",
            "2btnBandThread",
            "bandThread",
            "3btnColler",
            "2BtnCollar",
            // "1BandBtn",
            "2btnHole",
            "3BtnHole",
            "NeckHanger",
            // "NeckLogo",
          ];

          // Hide all collars by default
          if (collarsAndThread.includes(child.name)) {
            child.visible = false;
          }

          // Show selected collar
          if (selectedCollar && child.name === selectedCollar.backendkey) {
            child.visible = true;
          }

          // Cutaway 1 btn  Collar
          if (
            selectedCollar &&
            selectedCollar.backendkey == "CutAway" &&
            (child.name === "CutAway" ||
              child.name === "1BandBtn" ||
              child.name === "Band" ||
              child.name === "1BtnHole" ||
              child.name === "CutAwayThread" ||
              child.name === "bandThread")
          ) {
            child.visible = true;
          }

          // Cutaway 2 btn collar - deterministic offset from base
          if (
            selectedCollar &&
            selectedCollar.backendkey == "cutAway2Btn" &&
            child.name === "CutAway"
          ) {
            const baseY2 = basePositionsRef.current.get("CutAway");
            child.position.y = baseY2 + 0.015;
          }
          if (
            selectedCollar &&
            selectedCollar.backendkey == "cutAway2Btn" &&
            (child.name === "CutAway" ||
              child.name === "2BtnBand" ||
              child.name === "2btnBandThread" ||
              child.name === "2BtnCollar" ||
              child.name === "2btnHole" ||
              child.name === "CutAwayThread")
          ) {
            child.visible = true;
          }

          if (
            (selectedCollar &&
              selectedCollar.backendkey === "cutAway2Btn" &&
              child.name === "Band") ||
            child.name === "1BandBtn" ||
            child.name === "bandThread"
          ) {
            child.visible = false;
          }

          // Cutaway 3 btn collar - deterministic offset from base
          if (
            selectedCollar &&
            selectedCollar.backendkey == "CutAway3btn" &&
            child.name === "CutAway"
          ) {
            const baseY3 = basePositionsRef.current.get("CutAway");
            child.position.y = baseY3 + 0.06;
          }
          if (
            selectedCollar &&
            selectedCollar.backendkey === "CutAway3btn" &&
            (child.name === "CutAway" ||
              child.name === "3btn_band" ||
              child.name === "3BtnHole" ||
              child.name === "3btnColler" ||
              child.name === "3BtnHole" ||
              child.name === "CutAwayThread")
          ) {
            child.visible = true;
          }

          if (
            (selectedCollar &&
              selectedCollar.backendkey === "CutAway3btn" &&
              child.name === "Band") ||
            child.name === "1BandBtn"
          ) {
            child.visible = false;
          }

          // Frech 2 btn collar -
          if (
            selectedCollar &&
            selectedCollar.backendkey == "French2Btn" &&
            child.name === "Franch"
          ) {
            const baseY2 = basePositionsRef.current.get("Franch");
            child.position.y = baseY2 + 0.015;
          }
          if (
            selectedCollar &&
            selectedCollar.backendkey == "French2Btn" &&
            (child.name === "Franch" ||
              child.name === "2BtnBand" ||
              child.name === "2btnBandThread" ||
              child.name === "2BtnCollar" ||
              child.name === "2btnHole" ||
              child.name === "FranchThread")
          ) {
            child.visible = true;
          }

          if (
            (selectedCollar &&
              selectedCollar.backendkey === "French2Btn" &&
              child.name === "Band") ||
            child.name === "1BandBtn" ||
            child.name === "bandThread"
          ) {
            child.visible = false;
          }

          // Frech 3 btn collar -
          if (
            selectedCollar &&
            selectedCollar.backendkey == "French3Btn" &&
            child.name === "Franch"
          ) {
            const baseY2 = basePositionsRef.current.get("Franch");
            child.position.y = baseY2 + 0.06;
          }
          if (
            selectedCollar &&
            selectedCollar.backendkey == "French3Btn" &&
            (child.name === "Franch" ||
              child.name === "3btn_band" ||
              child.name === "3BtnHole" ||
              child.name === "3btnColler" ||
              child.name === "3BtnHole" ||
              child.name === "FranchThread")
          ) {
            child.visible = true;
          }

          if (
            (selectedCollar &&
              selectedCollar.backendkey === "French3Btn" &&
              child.name === "Band") ||
            child.name === "1BandBtn" ||
            child.name === "bandThread"
          ) {
            child.visible = false;
          }

          // Franch 1btn Collar

          if (
            selectedCollar &&
            selectedCollar.backendkey === "French1Btn" &&
            (child.name === "Franch" ||
              child.name === "Band" ||
              child.name === "1BandBtn" ||
              child.name === "1BtnHole" ||
              child.name === "FranchThread")
          ) {
            child.visible = true;
          }

          // CollerIttalian1 1btn Collar

          if (
            selectedCollar &&
            selectedCollar.backendkey === "CollerIttalian1" &&
            (child.name === "CollerIttalian" ||
              child.name === "Band" ||
              child.name === "1BandBtn" ||
              child.name === "1BtnHole" ||
              child.name === "ItalianCollarThread")
          ) {
            child.visible = true;
          }

          // CollerIttalian 2 btn collar -
          if (
            selectedCollar &&
            selectedCollar.backendkey == "CollerIttalian2" &&
            child.name === "CollerIttalian"
          ) {
            const baseY2 = basePositionsRef.current.get("CollerIttalian");
            child.position.y = baseY2 + 0.02;
          }
          if (
            selectedCollar &&
            selectedCollar.backendkey == "CollerIttalian2" &&
            (child.name === "CollerIttalian" ||
              child.name === "2BtnBand" ||
              child.name === "2btnBandThread" ||
              child.name === "2BtnCollar" ||
              child.name === "2btnHole" ||
              child.name === "ItalianCollarThread")
          ) {
            child.visible = true;
          }

          if (
            (selectedCollar &&
              selectedCollar.backendkey === "CollerIttalian2" &&
              child.name === "Band") ||
            child.name === "1BandBtn" ||
            child.name === "bandThread"
          ) {
            child.visible = false;
          }

          // CollerIttalian 3 btn collar -
          if (
            selectedCollar &&
            selectedCollar.backendkey == "CollerIttalian3" &&
            child.name === "CollerIttalian"
          ) {
            const baseY2 = basePositionsRef.current.get("CollerIttalian");
            child.position.y = baseY2 + 0.06;
          }
          if (
            selectedCollar &&
            selectedCollar.backendkey == "CollerIttalian3" &&
            (child.name === "CollerIttalian" ||
              child.name === "3btn_band" ||
              child.name === "3BtnHole" ||
              child.name === "3btnColler" ||
              child.name === "3BtnHole" ||
              child.name === "ItalianCollarThread")
          ) {
            child.visible = true;
          }

          if (
            (selectedCollar &&
              selectedCollar.backendkey === "CollerIttalian3" &&
              child.name === "Band") ||
            child.name === "1BandBtn" ||
            child.name === "bandThread"
          ) {
            child.visible = false;
          }

          // Moden  Collar
          if (
            selectedCollar &&
            selectedCollar.backendkey === "Moden" &&
            (child.name === "Moden" ||
              child.name === "Band" ||
              child.name === "1BandBtn" ||
              child.name === "1BtnHole" ||
              child.name === "bandThread" ||
              child.name === "ModenThread")
          ) {
            child.visible = true;
          }

          // Round  Collar
          if (
            selectedCollar &&
            selectedCollar.backendkey === "Round" &&
            (child.name === "Round" ||
              child.name === "Band" ||
              child.name === "1BandBtn" ||
              child.name === "1BtnHole" ||
              child.name === "bandThread" ||
              child.name === "RoundThread")
          ) {
            child.visible = true;
          }

          // Tuxedo  Collar
          if (
            selectedCollar &&
            selectedCollar.backendkey === "Tuxedo" &&
            (child.name === "Tuxedo" ||
              child.name === "Band" ||
              child.name === "1BandBtn" ||
              child.name === "1BtnHole" ||
              child.name === "bandThread" ||
              child.name === "TuxedoThread")
          ) {
            child.visible = true;
          }

          // Band Collar
          if (
            selectedCollar &&
            selectedCollar.backendkey === "Band" &&
            (child.name === "1BandBtn" ||
              child.name === "Band" ||
              child.name === "1BtnHole" ||
              child.name === "bandThread")
          ) {
            child.visible = true;
          }

          // Batman Collar
          if (
            selectedCollar &&
            selectedCollar.backendkey === "Batman" &&
            (child.name === "Batman" ||
              child.name === "Band" ||
              child.name === "1BandBtn" ||
              child.name === "bandThread" ||
              child.name === "BatmanThread")
          ) {
            child.visible = true;
          }

          // button Down Collar
          if (
            selectedCollar &&
            selectedCollar.backendkey === "BtnDown" &&
            (child.name === "BtnDown" ||
              child.name === "Band" ||
              child.name === "1BandBtn" ||
              child.name === "bandThread" ||
              child.name === "CollarBtnDown" ||
              child.name === "BtnDownThread")
          ) {
            child.visible = true;
          }
          if (
            selectedCollar &&
            selectedCollar.backendkey === "hiddenBtnDown" &&
            (child.name === "BtnDown" ||
              child.name === "Band" ||
              child.name === "1BandBtn" ||
              child.name === "bandThread" ||
              child.name === "BtnDownThread")
          ) {
            child.visible = true;
          }

          if (
            [
              "2",
              "3",
              "4",
              "5",
              "6",
              "7",
              "8",
              "9",
              "10",
              "11",
              "12",
              // "BackBodyTop",
              "BackEffect",
              // "BackThread",
              // "balt",
              "BP001",
              "BP002",
              "BP003",
              "BP004",
              "BP005",
              "BP006",
              "BP007",
              "BP008",
              // "BPocket",
              // "BtnBack",
              "BtnLogo1",
              
              "FB001Thread",
              "FB002Thread",
              "FPT003Thread",
              "FPT004Thread",
              "FPT005Thread",
              "FrontEffect",
              // "FrontInnerPocket",
              // "FrontThread",
              "Logo",
              // "Loop",
              // "MonigramLogo",
              // "Monogram",
              "Monogram2",
              "Monogram3",
              // "Outline",
              
             
              "RELAXED2",
              "RELAXEDThread",
              "RELAXEDWrinklesBack",
              "RELAXEDWrinklesFront",
              // "RepeatBtn",
              "StraightBack",
              // "StraightFront",
             
              "wrinklesFrontEffect",
              "Zip_Layar",
              "zipBackgroundPatti",
              "ZipBtn",
              "ZipSliderr",
              "zip",
              "Wrinkles",
            ].includes(child.name)
          ) {
            child.visible = false;
          }

           const outlinemesh = ["Outline"];
           
           // Set low opacity and alpha for outline mesh
           if (outlinemesh.includes(child.name)) {
             if (child.material) {
               const matArray = Array.isArray(child.material)
                 ? child.material
                 : [child.material];
               matArray.forEach((mat) => {
                 mat.transparent = true;
                 mat.opacity = .6; // Low opacity (30%)
                 mat.alphaTest = 1; // Low alpha test threshold
                 mat.needsUpdate = true;
               });
             }
           }

          const buttonstylemesh = [
            "2",
            "3",
            "4",
            "5",
            "6",
            "7",
            "8",
            "9",
            "10",
            "11",
            "12",
            "BtnLogo1",
          ];

          // Button style mesh visibility logic
          if (buttonstylemesh.includes(child.name)) {
            child.visible = false; // Hide all button style meshes by default
          }

          // Show specific button style mesh based on selected button style
          const styleNumber = selectedButtonStyle.replace("Style ", "");
          if (child.name === styleNumber || child.name === "BtnLogo1") {
            child.visible = true;
          }

          const fttingmesh = [
            "StraightFront",
            "StraightBack",
            "RELAXED2",
            "RELAXEDWrinklesBack",
          ];

          // Fitting mesh visibility logic
          if (fttingmesh.includes(child.name)) {
            child.visible = false; // Hide all fitting meshes by default
          }

          // Show specific fitting meshes based on selected fitting
          if (selectedFitting === "StraightFit") {
            if (
              child.name === "StraightFront" ||
              child.name === "StraightBack"
            ) {
              child.visible = true;
            }
          } else if (selectedFitting === "RelaxedFit") {
            if (
              child.name === "RELAXED2" ||
              child.name === "RELAXEDWrinklesBack"
            ) {
              child.visible = true;
            }
          }

          const effectmesh = [
            "FrontEffect",
            "BackEffect",
            "wrinklesBackEffect",
            "RELAXED2Effect",
            "RELAXEDWrinkelEffect",

            "RELAXEDWrinklesFront",
            "wrinklesFrontEffect",
            "RELAXEDBackEffect",
            "BackEffect",
            "FrontEffect2",
          ];

          // Fabric effect mesh visibility and opacity logic
          if (effectmesh.includes(child.name)) {
            child.visible = false; // Hide all effectmesh meshes by default
            // Set low opacity for effect meshes
            if (child.material) {
              const matArray = Array.isArray(child.material)
                ? child.material
                : [child.material];
              matArray.forEach((mat) => {
                mat.transparent = true;
                mat.opacity = 0.2; // Reduced opacity (30%)
                mat.alphaTest = 0.1; // Alpha test threshold
                mat.needsUpdate = true;
              });
            }
          }

          // Show specific effect meshes based on fabric effect and fitting combination
          if (
            selectedFabricEffect === "UsedWashEffect" &&
            selectedFitting === "StraightFit"
          ) {
            if (child.name === "FrontEffect" || child.name === "BackEffect") {
              child.visible = true;
            }
          } else if (
            selectedFabricEffect === "UsedEffectWithWrinkles" &&
            selectedFitting === "StraightFit"
          ) {
            if (
              child.name === "wrinklesFrontEffect" ||
              child.name === "BackEffect" ||
              child.name === "Wrinkles"
            ) {
              child.visible = true;
            }
          } else if (
            selectedFabricEffect === "UsedWashEffect" &&
            selectedFitting === "RelaxedFit"
          ) {
            if (child.name === "FrontEffect2" || child.name === "BackEffect") {
              child.visible = true;
              // Turn off shadows and adjust Z position for FrontEffect2
              if (child.name === "FrontEffect2") {
                child.position.z = 0;
                child.castShadow = false; // Turn off shadow casting
                child.receiveShadow = false; // Turn off shadow receiving
                child.position.z -= 0.02; // Move slightly in negative Z direction
              }
              if (child.name === "BackEffect") {
                child.castShadow = false; // Turn off shadow casting
                child.receiveShadow = false; // Turn off shadow receiving
                child.position.z -= 0.02; // Move slightly in negative Z direction
              }
            }
          } else if (
            selectedFabricEffect === "UsedEffectWithWrinkles" &&
            selectedFitting === "RelaxedFit"
          ) {
            if (
              child.name === "FrontEffect2" ||
              child.name === "BackEffect" ||
              child.name === "Wrinkles"
            ) {
              child.visible = true;
              // Turn off shadows and adjust Z position for FrontEffect2
              if (child.name === "FrontEffect2") {
                child.position.z = 0;
                child.castShadow = false; // Turn off shadow casting
                child.receiveShadow = false; // Turn off shadow receiving
                child.position.z -= 0.02; // Move slightly in negative Z direction
              }
              if (child.name === "BackEffect") {
                child.castShadow = false; // Turn off shadow casting
                child.receiveShadow = false; // Turn off shadow receiving
                child.position.z -= 0.02; // Move slightly in negative Z direction
              }
            }
          }

          const frontCoinpocketmesh = [
            "TicketPocket",
            "OutlineCoinPocket",
            "coin2DownColor",
            "coin_Pocket2Thread",
            "Coin_Pocket1",
            "coin2TopColor",
            "Coin_Pocket5",
            "coin3Back",
            "coinPocketThread4",
            "coin3Thread",
            "OutlineCoin3",
            "coin4PocketBack"
          ];

          // Coin pocket mesh visibility logic
          if (frontCoinpocketmesh.includes(child.name)) {
            child.visible = false; // Hide all coin pocket meshes by default
          }
          

          // Show specific coin pocket meshes based on selected coin pocket style
          if (selectedCoinPocket === "yes" && selectedCoinPocketStyle && selectedCoinPocketStyle !== "No Pocket") {
            const coinPocketStyleNumber = selectedCoinPocketStyle.replace("Style ", "");
            
            // Check which coin pocket style is selected and show corresponding meshes
            if (coinPocketStyleNumber === "1" && (child.name === "TicketPocket" || child.name === "Coin_Pocket1")) {
              child.visible = true;
            } else if (coinPocketStyleNumber === "2" && (child.name === "coin_Pocket2Thread" || child.name === "coin2DownColor" || child.name === "coin2TopColor")) {
              child.visible = true;
            } else if (coinPocketStyleNumber === "3" && (child.name === "coin3Back" || child.name === "coin3Thread" || child.name === "OutlineCoin3")) {
              child.visible = true;
            } else if (coinPocketStyleNumber === "4" && (child.name === "coinPocketThread4" || child.name === "coin4PocketBack")) {
              child.visible = true;
            } else if (coinPocketStyleNumber === "5" && (child.name === "Coin_Pocket5" || child.name === "TicketPocket")) {
              child.visible = true;
            }
          }



          const backpocketstylemesh = [
            "BP001",
            "BP002",
            "BP003",
            "BP004",
            "BP005",
            "BP006",
            "BP007",
            "BP008",
          ];

          if (backpocketstylemesh.includes(child.name)) {
            child.visible = false; // Hide all back pocket style meshes by default
          }

          


          // Back pocket style mesh visibility logic
          if (backpocketstylemesh.includes(child.name)) {
            child.visible = false; // Hide all back pocket style meshes by default
          }

          // Show specific back pocket style mesh based on selected back pocket style
          const backPocketStyleNumber = selectedBackPocketStyle.replace(
            "Style ",
            ""
          );
          const backPocketMeshName = `BP00${backPocketStyleNumber}`;
          if (child.name === backPocketMeshName) {
            child.visible = true;
          }



          const frontpocketstylemesh = [
            "FB001Thread",
            "FB002Thread",
            "FPT003Thread",
            "FPT004Thread",
            "FPT005Thread",
            
          ]; 

          // Front pocket style mesh visibility logic
          if (frontpocketstylemesh.includes(child.name)) {
            child.visible = false; // Hide all front pocket style meshes by default
          }

          // Show specific front pocket style mesh based on selected front pocket style
          const frontPocketStyleNumber = selectedFrontPocketStyle.replace(
            "Style ",
            ""
          );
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
          
          if (child.name === frontPocketMeshName) {
            child.visible = true;
          }

          // Collar End Dyanmic

          const BottomMesh = [
            "back",
            "MaoSlitsLongBack",
            "SlitsBack",
            "MaoSlitsBack",
            "LongSlitsBack",
          ];

          if (BottomMesh.includes(child.name)) {
            // Only show the mesh whose name matches selectedShirtBack; supports string or { backendkey }
            const selectedShirtBackKey =
              typeof selectedShirtBack === "string"
                ? selectedShirtBack
                : selectedShirtBack && selectedShirtBack.backendkey;
            child.visible =
              !!selectedShirtBackKey && child.name === selectedShirtBackKey;
          }

          // Placket Start Dynamic
          const PlacketMesh = [
            "BoxPlacket",
            // "SinglePlacket",
          ];

          // Show only the placket mesh that matches selectedPlacket (string or backendkey)
          if (PlacketMesh.includes(child.name)) {
            const selectedPlacketKey =
              typeof selectedPlacket === "string"
                ? selectedPlacket
                : selectedPlacket && selectedPlacket.backendkey;
            if (selectedPlacketKey === "boxPlackletNoButton") {
              // Special case: show BoxPlacket only and hide button mesh separately
              child.visible = child.name === "BoxPlacket";
            } else {
              child.visible = child.name === selectedPlacketKey;
            }
          }

          // Placket Start Dynamic
          const shirtBack = ["SidePlacket", "BoxPlate", "Plan"];

          // Show only the placket mesh that matches selectedPlacket (string or backendkey)
          if (shirtBack.includes(child.name)) {
            const selectedShirtBackKey =
              typeof selectedShirtBack === "string"
                ? selectedShirtBack
                : selectedShirtBack && selectedShirtBack.backendkey;
            if (selectedShirtBackKey === "boxPlackletNoButton") {
              // Special case: show BoxPlacket only and hide button mesh separately
              child.visible = child.name === "BoxPlacket";
            } else {
              child.visible = child.name === selectedShirtBackKey;
            }
          }

          // Hide the placket button mesh when no-button placket is selected
          if (child.name === "PlacketBtn") {
            const selectedPlacketKey =
              typeof selectedPlacket === "string"
                ? selectedPlacket
                : selectedPlacket && selectedPlacket.backendkey;
            child.visible = selectedPlacketKey !== "boxPlackletNoButton";
          }

          // Placket End Dynamic

          // Pocket Start Dynamic
          if (child.name === "pocket") {
            // Show pocket only if selectedPocket is "yes"
            child.visible = selectedPocket === "yes";
          }
          // Pocket End Dynamic

          // Logo application: apply uploaded logo texture to selected logo mesh
          if (
            selectedLogoMesh &&
            child.name === selectedLogoMesh &&
            logoImageUrl &&
            logoEnabled
          ) {
            const matArray = Array.isArray(child.material)
              ? child.material.map((m) => m.clone())
              : [child.material.clone()];
            matArray.forEach((mat) => {
              mat.map = uploadedLogoTexture;
              // Fix logo orientation by flipping the texture
              if (mat.map) {
                mat.map.flipY = false; // This flips the texture vertically
                mat.map.wrapS = RepeatWrapping;
                mat.map.wrapT = RepeatWrapping;
                // Preserve original logo colors
                mat.map.colorSpace = SRGBColorSpace;
                mat.map.generateMipmaps = true;
                mat.map.anisotropy = 16; // High quality texture filtering
              }
              mat.transparent = true;
              mat.alphaTest = 0.3;
              mat.depthWrite = true;
              mat.needsUpdate = true;
            });
            child.material = matArray.length === 1 ? matArray[0] : matArray;
            child.visible = true;
          } else if (selectedLogoMesh && child.name === selectedLogoMesh) {
            // Hide logo mesh if logo is disabled
            child.visible = false;
          }
        }
      });

      if (!hasLoggedMeshesRef.current) {
        try {
          const allNames = Array.from(meshNameSet.values());
        } catch (e) {}
        hasLoggedMeshesRef.current = true;
      }
      ref.current = gltf.scene;
    }
  }, [
    gltf,
    fabricTexture,
    wholeFabricTexture,
    loadedCollarTexture,
    collarFabricTextureUrl,
    repeatScale,
    showItalianCollar,
    showFranchCollar,
    selectedCollar,
    selectedWholeFabric,
    selectedShirtBack,
    selectedPlacket,
    selectedFitting,
    selectedFabricEffect,
    selectedPocket,
    selectedLogoMesh,
    logoImageUrl,
    logoEnabled,
    uploadedLogoTexture,
    selectedButton, // <-- Added selectedButton dependency
    selectedButtonHoleThreadColor, // <-- Added selectedButtonHoleThreadColor dependency
    selectedButtonStyle, // <-- Added selectedButtonStyle dependency
    selectedBackPocketStyle, // <-- Added selectedBackPocketStyle dependency
    selectedFrontPocketStyle, // <-- Added selectedFrontPocketStyle dependency
    selectedCoinPocketStyle, // <-- Added selectedCoinPocketStyle dependency
    selectedCoinPocket, // <-- Added selectedCoinPocket dependency
  ]);

  return (
    <group
      ref={groupRef}
      onPointerDown={(e) => {
        e.stopPropagation();
        setIsDragging(true);
        dragStartXRef.current = e.clientX || (e.pointer && e.pointer.x) || 0;
      }}
      onPointerUp={(e) => {
        e.stopPropagation();
        setIsDragging(false);
      }}
      onPointerOut={() => setIsDragging(false)}
      onPointerMove={(e) => {
        if (!isDragging) return;
        const x = e.clientX || (e.pointer && e.pointer.x) || 0;
        const deltaX = x - dragStartXRef.current;
        dragStartXRef.current = x;
        // accumulate angular velocity for smoother motion
        angularVelocityRef.current += deltaX * 0.003;
      }}
    >
      <primitive ref={ref} object={gltf.scene} />
    </group>
  );
}

/**
 * StudioLights Component - Professional 3-Point Lighting Setup
 * 
 * This component sets up a professional studio lighting environment for the 3D model.
 * Uses a 3-point lighting system: key light, fill light, and rim light.
 * 
 * @returns {null} This component doesn't render anything visible
 */
function StudioLights() {
  const { scene } = useThree(); // Get the Three.js scene

  useEffect(() => {
    // Key Light - Main light source (brightest, creates primary shadows)
    const keyLight = new DirectionalLight(0xffffff, 3.5); // White light, high intensity
    keyLight.position.set(5, 5, 7); // Position to the right, above, and in front
    keyLight.castShadow = true; // Enable shadow casting
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5; // Near clipping plane
    keyLight.shadow.camera.far = 50; // Far clipping plane
    keyLight.shadow.bias = -0.0002; // Shadow bias to prevent shadow acne
    keyLight.shadow.normalBias = 0.001; // Normal bias for better shadow quality

    // Fill Light - Secondary light source (softer, fills in shadows)
    const fillLight = new DirectionalLight(0xffffff, 1.2); // White light, medium intensity
    fillLight.position.set(-5, 5, 5); // Position to the left, above, and in front
    fillLight.castShadow = true; // Enable shadow casting
    fillLight.shadow.mapSize.width = 2048; // Medium resolution shadow map
    fillLight.shadow.height = 2048;
    fillLight.shadow.bias = -0.0005; // Shadow bias
    fillLight.shadow.camera.far = 8; // Shorter range for fill light
    fillLight.shadow.normalBias = 0.05; // Normal bias

    // Rim Light - Back light (creates edge definition)
    const rimLight = new DirectionalLight(0xffffff, 1.2); // White light, medium intensity
    rimLight.position.set(0, 0, 10); // Position behind the model
    rimLight.castShadow = false; // Disable shadows for rim light

    // Add all lights to the scene
    scene.add(keyLight, fillLight, rimLight);

    // Cleanup function - remove lights when component unmounts
    return () => {
      scene.remove(keyLight, fillLight, rimLight);
    };
  }, [scene]);

  return null; // This component doesn't render anything visible
}

/**
 * Main App Component - Playmaker Jeans Customizer
 * 
 * This is the root component that manages the entire application state and UI.
 * It handles data fetching, state management, price calculation, and renders
 * the 3D model viewer and customization sidebar.
 * 
 * @returns {JSX.Element} The complete application UI
 */
export default function App() {
  // Set document title for the browser tab
  useEffect(() => {
    document.title = "Playmaker Jeans Customizer";
  }, []);

  // Loading state management
  const [isLoading, setIsLoading] = useState(true); // Track if app is still loading
  const [loadingProgress, setLoadingProgress] = useState(0); // Track loading progress (0-100)

  // Initialize prices from localStorage on component mount
  useEffect(() => {
    try {
      // Load saved selections and update prices
      const savedFabric = localStorage.getItem("shirt_selectedFabric");
      const savedWholeFabric = localStorage.getItem(
        "shirt_selectedWholeFabric"
      );
      const savedCollar = localStorage.getItem("shirt_selectedCollar");
      const savedShirtBack = localStorage.getItem("shirt_selectedShirtBack");
      const savedPlacket = localStorage.getItem("shirt_selectedPlacket");
      const savedPocket = localStorage.getItem("shirt_selectedPocket");
      const savedLogoMesh = localStorage.getItem("shirt_selectedLogoMesh");
      const savedButton = localStorage.getItem("shirt_selectedButton");

      if (savedFabric) {
        const fabric = JSON.parse(savedFabric);
        setSelectedOptionsPrices((prev) => ({
          ...prev,
          fabric: fabric?.price || 0,
        }));
      }
      if (savedWholeFabric) {
        const wholeFabric = JSON.parse(savedWholeFabric);
        setSelectedOptionsPrices((prev) => ({
          ...prev,
          wholeFabric: wholeFabric?.price || 0,
        }));
      }
      if (savedCollar) {
        const collar = JSON.parse(savedCollar);
        setSelectedOptionsPrices((prev) => ({
          ...prev,
          collar: collar?.price || 0,
        }));
      }
      if (savedShirtBack) {
        try {
          const shirtBack = JSON.parse(savedShirtBack);
          setSelectedOptionsPrices((prev) => ({
            ...prev,
            shirtBack: shirtBack?.price || 0,
          }));
        } catch {
          // If not JSON, treat as string (no price)
          setSelectedOptionsPrices((prev) => ({
            ...prev,
            shirtBack: 0,
          }));
        }
      }
      if (savedPlacket) {
        try {
          const placket = JSON.parse(savedPlacket);
          setSelectedOptionsPrices((prev) => ({
            ...prev,
            placket: placket?.price || 0,
          }));
        } catch {
          // If not JSON, treat as string (no price)
          setSelectedOptionsPrices((prev) => ({
            ...prev,
            placket: 0,
          }));
        }
      }
      if (savedPocket) {
        try {
          const pocket = JSON.parse(savedPocket);
          setSelectedOptionsPrices((prev) => ({
            ...prev,
            pocket: pocket?.price || 0,
          }));
        } catch {
          // If not JSON, treat as string (no price)
          setSelectedOptionsPrices((prev) => ({
            ...prev,
            pocket: 0,
          }));
        }
      }
      if (savedLogoMesh) {
        setSelectedOptionsPrices((prev) => ({ ...prev, logo: 25 }));
      }
      if (savedButton) {
        const button = JSON.parse(savedButton);
        setSelectedOptionsPrices((prev) => ({
          ...prev,
          button: button?.price || 0,
        }));
      }
    } catch (err) {
    }
  }, []);

  // Add state for tracking prices
  const [selectedOptionsPrices, setSelectedOptionsPrices] = useState({
    fabric: 0,
    wholeFabric: 0,
    collar: 0,
    shirtBack: 0,
    placket: 0,
    fitting: 0,
    fabricEffect: 0,
    pocket: 0,
    logo: 0,
    button: 0,
  });
  const [showFrontView, setShowFrontView] = useState(true); // New state for front/back view
  const [isPocketSelected, setIsPocketSelected] = useState(false); // State for pocket zoom effect
  
  // Progress states for add to cart
  const [showProgress, setShowProgress] = useState(false);
  const [progressValue, setProgressValue] = useState(0);
  const [addToCartMessage, setAddToCartMessage] = useState("");

  /**
   * Calculate Total Price Function
   * 
   * This function calculates the total price of the customized jeans by
   * adding up all the individual option prices. It ensures all prices
   * are properly parsed as numbers and handles any missing values.
   * 
   * @returns {number} The total price of all selected options
   */
  const calculateTotalPrice = () => {
    // Calculate fabric, fabric effect, and fitting prices
    const wholeFabricPrice = parseFloat(selectedOptionsPrices.wholeFabric) || 0; // Whole fabric price
    const fabricEffectPrice = parseFloat(selectedOptionsPrices.fabricEffect) || 0; // Fabric effect price
    const fittingPrice = parseFloat(selectedOptionsPrices.fitting) || 0; // Fitting price

    // Calculate total by adding fabric, fabric effect, and fitting prices
    const totalPrice = wholeFabricPrice + fabricEffectPrice + fittingPrice;

    return totalPrice;
  };

  const [fabricsData, setFabricsData] = useState([]);
  const [selectedFabric, setSelectedFabric] = useState(() => {
    // Load from localStorage on component mount
    try {
      const savedFabric = localStorage.getItem("shirt_selectedFabric");
      if (savedFabric) {
        return JSON.parse(savedFabric);
      }
      return null; // Will be set after fabrics are loaded
    } catch (err) {
      return null;
    }
  });
  const [collarsData, setCollarsData] = useState([]);
  const [selectedCollar, setSelectedCollar] = useState(() => {
    // Load from localStorage on component mount
    try {
      const savedCollar = localStorage.getItem("shirt_selectedCollar");
      if (savedCollar) {
        return JSON.parse(savedCollar);
      }
      return null; // Will be set after collars are loaded
    } catch (err) {
      return null;
    }
  });
  const [buttonsData, setButtonsData] = useState([]);
  const [selectedButton, setSelectedButton] = useState(() => {
    // Load from localStorage on component mount
    try {
      const savedButton = localStorage.getItem("shirt_selectedButton");
      if (savedButton) {
        return JSON.parse(savedButton);
      }
      return null; // Will be set after buttons are loaded
    } catch (err) {
      return null;
    }
  });

  const [selectedButtonHoleThreadColor, setSelectedButtonHoleThreadColor] =
    useState(() => {
      // Load from localStorage on component mount
      try {
        return (
          localStorage.getItem("shirt_selectedButtonHoleThreadColor") ||
          "#000000"
        );
      } catch (err) {
        return "#000000";
      }
    });

  const [selectedButtonStyle, setSelectedButtonStyle] = useState(() => {
    // Load from localStorage on component mount
    try {
      return localStorage.getItem("shirt_selectedButtonStyle") || "Style 1";
    } catch (err) {
      return "Style 1";
    }
  });

  const [selectedBackPocketStyle, setSelectedBackPocketStyle] = useState(() => {
    // Load from localStorage on component mount
    try {
      return localStorage.getItem("shirt_selectedBackPocketStyle") || "Style 1";
    } catch (err) {
      return "Style 1";
    }
  });

  const [selectedCoinPocketStyle, setSelectedCoinPocketStyle] = useState(() => {
    // Load from localStorage on component mount
    try {
      return localStorage.getItem("shirt_selectedCoinPocketStyle") || "No Pocket";
    } catch (err) {
      return "No Pocket";
    }
  });

  const [selectedCoinPocket, setSelectedCoinPocket] = useState(() => {
    // Load from localStorage on component mount
    try {
      return localStorage.getItem("shirt_selectedCoinPocket") || "no";
    } catch (err) {
      return "no";
    }
  });

  const [selectedFrontPocketStyle, setSelectedFrontPocketStyle] = useState(
    () => {
      // Load from localStorage on component mount
      try {
        return (
          localStorage.getItem("shirt_selectedFrontPocketStyle") || "Style 1"
        );
      } catch (err) {
        return "Style 1";
      }
    }
  );

  const [repeatScale, setRepeatScale] = useState(() => {
    // Load from localStorage on component mount
    try {
      return parseFloat(localStorage.getItem("shirt_repeatScale")) || 1;
    } catch (err) {
      return 1;
    }
  });
  const [showItalianCollar, setShowItalianCollar] = useState(() => {
    // Load from localStorage on component mount
    try {
      return localStorage.getItem("shirt_showItalianCollar") === "true";
    } catch (err) {
      return false;
    }
  });
  const [showFranchCollar, setShowFranchCollar] = useState(() => {
    // Load from localStorage on component mount
    try {
      return localStorage.getItem("shirt_showFranchCollar") === "true";
    } catch (err) {
      return false;
    }
  });
  const [collarFabricTextureUrl, setCollarFabricTextureUrl] = useState(() => {
    // Load from localStorage on component mount
    try {
      return localStorage.getItem("shirt_collarFabricTextureUrl") || null;
    } catch (err) {
      return null;
    }
  });
  const [selectedWholeFabric, setSelectedWholeFabric] = useState(() => {
    // Load from localStorage on component mount
    try {
      const savedWholeFabric = localStorage.getItem(
        "shirt_selectedWholeFabric"
      );
      if (savedWholeFabric) {
        return JSON.parse(savedWholeFabric);
      }
      return null; // Will be set after fabrics are loaded
    } catch (err) {
      return null;
    }
  });
  const [selectedShirtBack, setSelectedShirtBack] = useState(() => {
    // Load from localStorage on component mount
    try {
      return localStorage.getItem("shirt_selectedShirtBack") || "Plan";
    } catch (err) {
      return "Plan";
    }
  });
  const [selectedPlacket, setSelectedPlacket] = useState(() => {
    // Load from localStorage on component mount
    try {
      return localStorage.getItem("shirt_selectedPlacket") || "SinglePlacket";
    } catch (err) {
      return "SinglePlacket";
    }
  });
  const [selectedFitting, setSelectedFitting] = useState(() => {
    // Load from localStorage on component mount
    try {
      return localStorage.getItem("shirt_selectedFitting") || "StraightFit";
    } catch (err) {
      return "StraightFit";
    }
  });
  const [selectedFabricEffect, setSelectedFabricEffect] = useState(() => {
    // Load from localStorage on component mount
    try {
      return localStorage.getItem("shirt_selectedFabricEffect") || "StoneWash";
    } catch (err) {
      return "StoneWash";
    }
  });

  const [selectedPocket, setSelectedPocket] = useState(() => {
    // Load from localStorage on component mount
    try {
      return localStorage.getItem("shirt_selectedPocket") || null;
    } catch (err) {
      return null;
    }
  });
  const [selectedLogoMesh, setSelectedLogoMesh] = useState(() => {
    // Load from localStorage on component mount
    try {
      return localStorage.getItem("shirt_selectedLogoMesh") || null;
    } catch (err) {
      return null;
    }
  });
  const [logoImageUrl, setLogoImageUrl] = useState(() => {
    // Load from localStorage on component mount
    try {
      return localStorage.getItem("shirt_logoImageDataUrl") || null;
    } catch (err) {
      return null;
    }
  });
  const [logoEnabled, setLogoEnabled] = useState(() => {
    // Load from localStorage on component mount
    try {
      return localStorage.getItem("shirt_logoEnabled") === "true";
    } catch (err) {
      return false;
    }
  });

  // Static placket data (similar to how collars work)
  const placketData = [
    {
      name: "Single Placket",
      key: "SinglePlacket",
      imageUrl: "/packlet/singleplacklet.svg",
      price: 0,
    },
    {
      name: "Box Placklet",
      key: "BoxPlacket",
      imageUrl: "/packlet/box_placklet.svg",
      price: 5,
    },
    {
      name: "Box Placket no Button",
      key: "boxPlackletNoButton",
      imageUrl: "/packlet/hiddenbtn.svg",
      price: 0,
    },
  ];

  // Use imported fitting data
  const fittingData = FITTING_DATA;

  // Use imported fabric effect data
  const fabricEffectData = FABRIC_EFFECT_DATA;

  // Initialize fitting price on component mount
  useEffect(() => {
    const selectedFittingObj = FITTING_DATA.find(fitting => fitting.key === selectedFitting);
    const fittingPrice = selectedFittingObj ? selectedFittingObj.price : 0;
    setSelectedOptionsPrices((prev) => ({
      ...prev,
      fitting: fittingPrice,
    }));
  }, [selectedFitting]);

  // Initialize fabric effect price on component mount
  useEffect(() => {
    const selectedEffect = fabricEffectData.find(effect => effect.key === selectedFabricEffect);
    const effectPrice = selectedEffect ? selectedEffect.price : 0;
    setSelectedOptionsPrices((prev) => ({
      ...prev,
      fabricEffect: effectPrice,
    }));
  }, [selectedFabricEffect, fabricEffectData]);


  // Clear old placket localStorage value and set new default
  useEffect(() => {
    try {
      // Force clear localStorage and set default
      localStorage.removeItem("shirt_selectedPlacket");
      const defaultPlacket = placketData[0];
      setSelectedPlacket(defaultPlacket.key);
      localStorage.setItem("shirt_selectedPlacket", defaultPlacket.key);
    } catch (err) {
    }
  }, []);

  // Clear old fitting localStorage value and set new default
  useEffect(() => {
    try {
      // Force clear localStorage and set default
      localStorage.removeItem("shirt_selectedFitting");
      const defaultFitting = fittingData[0];
      setSelectedFitting(defaultFitting.key);
      localStorage.setItem("shirt_selectedFitting", defaultFitting.key);
    } catch (err) {
    }
  }, []);

  const fetchFabrics = async () => {
    try {
      setLoadingProgress(30);
      const response = await fetchFabricsData();
      const fabrics = response.data;
      setFabricsData(fabrics);
      if (fabrics.length > 0) {
        // Only set default if no saved selection exists
        if (!selectedFabric) {
          setSelectedFabric(fabrics[0]);
          // Update price for default selection
          const fabricPrice = parseFloat(fabrics[0]?.price) || 0;
          setSelectedOptionsPrices((prev) => ({
            ...prev,
            fabric: fabricPrice,
          }));
        }

        if (!selectedWholeFabric) {
          setSelectedWholeFabric(fabrics[0]);
          // Update price for default selection
          const wholeFabricPrice = parseFloat(fabrics[0]?.price) || 0;
          setSelectedOptionsPrices((prev) => ({
            ...prev,
            wholeFabric: wholeFabricPrice,
          }));
        }
      }
    } catch (error) {
    }
  };

  const fetchCollars = async () => {
    try {
      setLoadingProgress(60);
      const response = await fetchCollarsData();
      const collars = response.data;
      setCollarsData(collars);
      if (collars && collars.length > 0) {
        // Only set default if no saved selection exists
        if (!selectedCollar) {
          setSelectedCollar(collars[0]);
          setShowItalianCollar(collars[0].name === "Italian One Button");
          setShowFranchCollar(collars[0].name === "Franch Collar");

          // Update price for default collar selection
          const collarPrice = parseFloat(collars[0]?.price) || 0;
          setSelectedOptionsPrices((prev) => ({
            ...prev,
            collar: collarPrice,
          }));
        }
      }
    } catch (error) {
    }
  };

  const fetchButtons = async () => {
    try {
      setLoadingProgress(90);
      const response = await fetchButtonsData();
      const buttons = response.data;
      setButtonsData(buttons);
      if (buttons && buttons.length > 0) {
        // Only set default if no saved selection exists
        if (!selectedButton) {
          setSelectedButton(buttons[0]);

          // Update price for default button selection
          const buttonPrice = parseFloat(buttons[0]?.price) || 0;
          setSelectedOptionsPrices((prev) => ({
            ...prev,
            button: buttonPrice,
          }));
        }
      }
    } catch (error) {
    }
  };

  useEffect(() => {
    const initializeApp = async () => {
      try {
        await Promise.all([fetchFabrics(), fetchCollars(), fetchButtons()]);
        setLoadingProgress(100);
        // Small delay to show 100% completion
        setTimeout(() => {
          setIsLoading(false);
        }, 500);
      } catch (error) {
        setIsLoading(false);
      }
    };

    initializeApp();
  }, []);

  // Debug: Log total price whenever prices change
  useEffect(() => {
    const total = calculateTotalPrice();
  }, [selectedOptionsPrices]);

  const randomColor = () =>
    "#" +
    Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .padStart(6, "0");

  // Function to generate cropped image as blob
  const generateCroppedImageBlob = () => {
    return new Promise((resolve, reject) => {
      try {
        // Wait for the next frame to ensure the 3D model is fully rendered
        requestAnimationFrame(() => {
          // Get the canvas element from the Three.js renderer
          const canvas = document.querySelector('canvas');
          if (!canvas) {
            reject(new Error('Canvas not found'));
            return;
          }

          // Create a new canvas for cropping
          const croppedCanvas = document.createElement('canvas');
          const ctx = croppedCanvas.getContext('2d');
          
          // Set cropped canvas size (jeans specific dimensions)
          const cropWidth = 500;  // Width of the cropped area
          const cropHeight = 1500; // Height for jeans (taller to show full jeans)
          
          croppedCanvas.width = cropWidth;
          croppedCanvas.height = cropHeight;
          
          // Calculate crop position (center the model)
          const sourceX = (canvas.width - cropWidth) / 2;
          const sourceY = 0; // Crop from top
          
          // Draw the cropped portion
          ctx.drawImage(
            canvas,
            sourceX, sourceY, cropWidth, cropHeight, // Source rectangle
            0, 0, cropWidth, cropHeight // Destination rectangle
          );
          
          // Convert cropped canvas to blob with transparent background
          croppedCanvas.toBlob((blob) => {
            if (blob) {
              resolve(blob);
            } else {
              reject(new Error('Failed to create blob from cropped canvas'));
            }
          }, 'image/png'); // PNG format for transparency
        });
        
      } catch (error) {
        reject(error);
      }
    });
  };

  // Update price when fabric changes
  const setSelectedFabricWithPersistence = (fabric) => {
    setSelectedFabric(fabric);
    // Update price tracking
    setSelectedOptionsPrices((prev) => ({
      ...prev,
      fabric: fabric?.price || 0,
    }));
    // Save to localStorage
    try {
      localStorage.setItem("shirt_selectedFabric", JSON.stringify(fabric));
    } catch (err) {}
  };

  // Update price when whole fabric changes
  const setSelectedWholeFabricWithPersistence = (fabric) => {
    setSelectedWholeFabric(fabric);
    // Update price tracking
    setSelectedOptionsPrices((prev) => ({
      ...prev,
      wholeFabric: fabric?.price || 0,
    }));
    // Save to localStorage
    try {
      localStorage.setItem("shirt_selectedWholeFabric", JSON.stringify(fabric));
    } catch (err) {}
  };

  // Update price when collar changes
  const handleCollarSelection = (collar) => {
    setSelectedCollar(collar);
    // Update Italian collar visibility based on the selected collar
    setShowItalianCollar(collar.name === "Italian One Button");
    setShowFranchCollar(collar.name === "Franch Collar");
    // Update price tracking
    setSelectedOptionsPrices((prev) => ({
      ...prev,
      collar: collar?.price || 0,
    }));
    // Save to localStorage
    try {
      localStorage.setItem("shirt_selectedCollar", JSON.stringify(collar));
      localStorage.setItem(
        "shirt_showItalianCollar",
        (collar.name === "Italian One Button").toString()
      );
      localStorage.setItem(
        "shirt_showFranchCollar",
        (collar.name === "Franch Collar").toString()
      );
    } catch (err) {}
  };

  // Update price when shirt back changes
  const setSelectedShirtBackWithPersistence = (shirtBack) => {
    setSelectedShirtBack(shirtBack);
    // Update price tracking
    setSelectedOptionsPrices((prev) => ({
      ...prev,
      shirtBack: shirtBack?.price || 0,
    }));
    // Save to localStorage
    try {
      localStorage.setItem("shirt_selectedShirtBack", shirtBack);
    } catch (err) {}
  };

  // Update price when placket changes
  const setSelectedPlacketWithPersistence = (placket) => {
    setSelectedPlacket(placket);
    // Update price tracking
    setSelectedOptionsPrices((prev) => ({
      ...prev,
      placket: placket?.price || 0,
    }));
    // Save to localStorage
    try {
      localStorage.setItem("shirt_selectedPlacket", placket);
    } catch (err) {}
  };

  // Update price when fitting changes
  const setSelectedFittingWithPersistence = (fittingKey) => {
    setSelectedFitting(fittingKey);
    
    // Find the fitting object to get its price
    const selectedFitting = FITTING_DATA.find(fitting => fitting.key === fittingKey);
    const fittingPrice = selectedFitting ? selectedFitting.price : 0;
    
    // Update price tracking
    setSelectedOptionsPrices((prev) => ({
      ...prev,
      fitting: fittingPrice,
    }));
    
    // Save to localStorage
    try {
      localStorage.setItem("shirt_selectedFitting", fittingKey);
    } catch (err) {}
  };

  // Update price when fabric effect changes
  const setSelectedFabricEffectWithPersistence = (effectKey) => {
    setSelectedFabricEffect(effectKey);
    
    // Find the effect object to get its price
    const selectedEffect = fabricEffectData.find(effect => effect.key === effectKey);
    const effectPrice = selectedEffect ? selectedEffect.price : 0;
    
    // Update price tracking
    setSelectedOptionsPrices((prev) => ({
      ...prev,
      fabricEffect: effectPrice,
    }));
    
    // Save to localStorage
    try {
      localStorage.setItem("shirt_selectedFabricEffect", effectKey);
    } catch (err) {}
  };

  // Update price when pocket changes
  const setSelectedPocketWithPersistence = (pocket) => {
    setSelectedPocket(pocket);
    // Update price tracking
    setSelectedOptionsPrices((prev) => ({
      ...prev,
      pocket: pocket?.price || 0,
    }));
    // Save to localStorage
    try {
      localStorage.setItem("shirt_selectedPocket", JSON.stringify(pocket));
    } catch (err) {}
  };

  // Update price when logo changes
  const handleLogoSelection = (meshName) => {
    setSelectedLogoMesh(meshName);
    // Logo pricing logic - you can adjust this price
    const logoPrice = meshName ? 25 : 0; // Logo costs extra
    setSelectedOptionsPrices((prev) => ({
      ...prev,
      logo: logoPrice,
    }));
    // Save to localStorage
    try {
      localStorage.setItem("shirt_selectedLogoMesh", meshName || "");
    } catch (err) {}
  };

  // Update price when button changes
  const handleButtonSelection = (button) => {
    setSelectedButton(button);
    // Update price tracking
    setSelectedOptionsPrices((prev) => ({
      ...prev,
      button: button?.price || 0,
    }));
    // Save to localStorage
    try {
      localStorage.setItem("shirt_selectedButton", JSON.stringify(button));
    } catch (err) {}
  };

  // Handle button style selection
  const handleButtonStyleSelection = (style) => {
    setSelectedButtonStyle(style);
    // Save to localStorage
    try {
      localStorage.setItem("shirt_selectedButtonStyle", style);
    } catch (err) {}
  };

  // Handle back pocket style selection
  const handleBackPocketStyleSelection = (style) => {
    setSelectedBackPocketStyle(style);
    // Automatically switch to back view when back pocket is selected
    setShowFrontView(false);
    // Trigger zoom effect
    setIsPocketSelected(true);
    // Reset zoom effect after 2 seconds
    setTimeout(() => setIsPocketSelected(false), 2000);
    // Save to localStorage
    try {
      localStorage.setItem("shirt_selectedBackPocketStyle", style);
    } catch (err) {}
  };

  // Handle front pocket style selection
  const handleFrontPocketStyleSelection = (style) => {
    setSelectedFrontPocketStyle(style);
    // Automatically switch to front view when front pocket is selected
    setShowFrontView(true);
    // Trigger zoom effect
    setIsPocketSelected(true);
    // Reset zoom effect after 2 seconds
    setTimeout(() => setIsPocketSelected(false), 2000);
    // Save to localStorage
    try {
      localStorage.setItem("shirt_selectedFrontPocketStyle", style);
    } catch (err) {}
  };

  // Handle coin pocket style selection
  const handleCoinPocketStyleSelection = (style) => {
    setSelectedCoinPocketStyle(style);
    // Trigger zoom effect
    setIsPocketSelected(true);
    // Reset zoom effect after 2 seconds
    setTimeout(() => setIsPocketSelected(false), 2000);
    // Save to localStorage
    try {
      localStorage.setItem("shirt_selectedCoinPocketStyle", style);
    } catch (err) {}
  };

  // Add missing functions
  const setRepeatScaleWithPersistence = (scale) => {
    setRepeatScale(scale);
    try {
      localStorage.setItem("shirt_repeatScale", scale.toString());
    } catch (err) {}
  };

  const setCollarFabricTextureUrlWithPersistence = (url) => {
    setCollarFabricTextureUrl(url);
    try {
      localStorage.setItem("shirt_collarFabricTextureUrl", url || "");
    } catch (err) {}
  };

  // Utility function to clear all saved preferences
  const clearAllSavedPreferences = () => {
    try {
      localStorage.removeItem("shirt_selectedFabric");
      localStorage.removeItem("shirt_selectedCollar");
      localStorage.removeItem("shirt_selectedButton");
      localStorage.removeItem("shirt_selectedButtonStyle");

      localStorage.removeItem("shirt_repeatScale");
      localStorage.removeItem("shirt_showItalianCollar");
      localStorage.removeItem("shirt_showFranchCollar");
      localStorage.removeItem("shirt_collarFabricTextureUrl");
      localStorage.removeItem("shirt_selectedWholeFabric");
      localStorage.removeItem("shirt_selectedShirtBack");
      localStorage.removeItem("shirt_selectedPlacket");
      localStorage.removeItem("shirt_selectedFitting");
      localStorage.removeItem("shirt_selectedFabricEffect");
      localStorage.removeItem("shirt_selectedPocket");
      localStorage.removeItem("shirt_selectedLogoMesh");
      localStorage.removeItem("shirt_logoImageDataUrl");
      localStorage.removeItem("shirt_logoEnabled");
    } catch (err) {
    }
  };

  // Simulate realistic progress animation
  const simulateProgress = ({ from, to, duration, updateMessage, message }) => {
    const startTime = Date.now();
    const startProgress = from;
    const progressRange = to - from;
    
    setAddToCartMessage(updateMessage);
    
    const animateProgress = () => {
      const elapsed = Date.now() - startTime;
      const progressRatio = Math.min(elapsed / duration, 1);
      
      // Use easing function for more natural progress
      const easedProgress = 0.5 * (1 - Math.cos(Math.PI * progressRatio));
      const currentProgress = Math.round(startProgress + (progressRange * easedProgress));
      
      setProgressValue(currentProgress);
      
      if (progressRatio < 1) {
        // Continue animation
        setTimeout(animateProgress, 50);
      } else {
        // Reached target, now wait for backend response
        setAddToCartMessage(message);
        
        // Simulate waiting for backend response
        simulateBackendWaiting();
      }
    };
    
    animateProgress();
  };

  // Simulate backend processing (90%-100%)
  const simulateBackendWaiting = () => {
    let progress = 90;
    
    // Slowly progress from 90% to 95% while waiting
    const waitingInterval = setInterval(() => {
      progress = Math.min(progress + Math.random() * 0.5, 95);
      setProgressValue(Math.round(progress));
      
      // Random messages while waiting
      const messages = [
        "Adding to cart...",
        "Processing order...", 
        "Creating product...",
        "Finalizing customization...",
        "Almost done..."
      ];
      
      const randomMessage = messages[Math.floor(Math.random() * messages.length)];
      setAddToCartMessage(randomMessage);
      
    }, 800 + Math.random() * 1200); // Random interval between 800-2000ms
    
    // Complete after realistic backend response time
    setTimeout(() => {
      clearInterval(waitingInterval);
      
      // Final completion animation
      const finalAnimation = () => {
        progress = Math.min(progress + 1, 100);
        setProgressValue(progress);
        
        if (progress < 100) {
          setTimeout(finalAnimation, 150);
        } else {
          setAddToCartMessage("Product added to cart successfully!");
          setTimeout(() => {
            setShowProgress(false);
            setAddToCartMessage("");
          }, 1500);
        }
      };
      
      finalAnimation();
      
    }, 3000 + Math.random() * 2000); // Random completion time between 3-5 seconds
  };

  const handleAddToCart = async () => {
    try {
      // Show full screen progress
      setAddToCartMessage("Generating product image...");
      setShowProgress(true);
      setProgressValue(10);
      
      // Generate cropped image blob
      const imageBlob = await generateCroppedImageBlob();
      setProgressValue(30);
      setAddToCartMessage("Uploading image...");
      
      // Convert blob to base64 for API
      const reader = new FileReader();
      reader.onload = () => {
        const base64Image = reader.result; // PNG with transparent background
        setProgressValue(50);
        setAddToCartMessage("Creating product...");
        
        const title = `Custom Jeans - ${
          selectedWholeFabric?.name || "Default Fabric"
        }`;
        const description =
          `A custom-designed jeans with the following options:<br/><br/>` +
          `Fabric: ${selectedWholeFabric?.name || "N/A"}<br/>` +
          `Fitting: ${selectedFitting || "N/A"}<br/>` +
          `Wash: ${selectedFabricEffect || "N/A"}<br/>` +
          `Pockets: ${selectedPocket === "yes" ? "Yes" : "No"}<br/>` +
          `Button: ${selectedButton?.name || "N/A"}<br/>` +
          `Thread: ${selectedButtonHoleThreadColor || "N/A"}<br/>` +
          `Final Price: SDG ${calculateTotalPrice()}`;

        const customizationData = {
          type: "ADD_CUSTOM_SHIRT_TO_CART",
          payload: {
            title: title,
            description: description,
            price: calculateTotalPrice(),
            image: base64Image, // Base64 encoded PNG with transparent background
            customization_details: {
              "Fabric": selectedWholeFabric?.name || "N/A",
              "Fitting": selectedFitting || "N/A",
              "Wash": selectedFabricEffect || "N/A",
              "Pockets": selectedPocket === "yes" ? "Yes" : "No",
              "Button": selectedButton?.name || "N/A",
              "Thread": selectedButtonHoleThreadColor || "N/A",
              "Final Price": calculateTotalPrice(),
            },
          },
        };

        // Send data to the parent window (Shopify) using postMessage
        window.parent.postMessage(customizationData, "*");

        // Simulate realistic progress from 50% to 90%
        simulateProgress({
          from: 50,
          to: 90,
          duration: 3000, // 3 seconds
          updateMessage: "Processing customization data...",
          message: "Sending to backend..."
        });
      };
      
      reader.readAsDataURL(imageBlob);
      
    } catch (error) {
      console.error('Error generating product image:', error);
      setAddToCartMessage("Error generating product image. Please try again.");
      setShowProgress(false);
    }
  };


  return (
    <>
      {/* Loading Screen */}
      {isLoading && (
        <div className="loading-screen">
          <div className="loading-content">
            <div className="loading-logo">
              <svg
                width="80"
                height="80"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
                <path d="M7 7h.01" />
              </svg>
            </div>
            <h2>Playmaker Jeans Customizer</h2>
            <p>Loading your customization options...</p>
            <div className="loading-progress">
              <div className="loading-bar">
                <div
                  className="loading-fill"
                  style={{ width: `${loadingProgress}%` }}
                ></div>
              </div>
              <span className="loading-percentage">{loadingProgress}%</span>
            </div>
            <div className="loading-spinner">
              <div className="spinner-ring"></div>
            </div>
          </div>
        </div>
      )}

      {/* Progress Screen for Add to Cart */}
      {showProgress && (
        <div className="progress-screen">
          <div className="progress-content">
            <div className="progress-logo">
              <svg
                width="80"
                height="80"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
                <path d="M7 7h.01" />
              </svg>
            </div>
            <h2>Saving Product...</h2>
            <p>{addToCartMessage}</p>
            <div className="progress-progress">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${progressValue}%` }}
                ></div>
              </div>
              <span className="progress-percentage">{progressValue}%</span>
            </div>
            <div className="progress-spinner">
              <div className="spinner-ring"></div>
            </div>
          </div>
        </div>
      )}

      <Sidebar
        fabrics={fabricsData}
        selectedFabric={selectedFabric}
        setSelectedFabric={setSelectedFabricWithPersistence}
        buttonHoleThreadColors={buttonsData}
        selectedButtonHoleThreadColor={selectedButtonHoleThreadColor}
        setSelectedButtonHoleThreadColor={setSelectedButtonHoleThreadColor}
        selectedButtonStyle={selectedButtonStyle}
        setSelectedButtonStyle={handleButtonStyleSelection}
        selectedBackPocketStyle={selectedBackPocketStyle}
        setSelectedBackPocketStyle={handleBackPocketStyleSelection}
        selectedFrontPocketStyle={selectedFrontPocketStyle}
        setSelectedFrontPocketStyle={handleFrontPocketStyleSelection}
        selectedCoinPocketStyle={selectedCoinPocketStyle}
        setSelectedCoinPocketStyle={handleCoinPocketStyleSelection}
        selectedCoinPocket={selectedCoinPocket}
        setSelectedCoinPocket={setSelectedCoinPocket}
        repeatScale={repeatScale}
        setRepeatScale={setRepeatScaleWithPersistence}
        showItalianCollar={showItalianCollar}
        setShowItalianCollar={setShowItalianCollar}
        showFranchCollar={showFranchCollar}
        setShowFranchCollar={setShowFranchCollar}
        collarFabricTextureUrl={collarFabricTextureUrl}
        setCollarFabricTextureUrl={setCollarFabricTextureUrlWithPersistence}
        addToCartMessage={addToCartMessage}
        handleAddToCart={handleAddToCart}
        randomColor={randomColor}
        collars={collarsData}
        selectedCollar={selectedCollar}
        setSelectedCollar={handleCollarSelection}
        selectedWholeFabric={selectedWholeFabric}
        setSelectedWholeFabric={setSelectedWholeFabricWithPersistence}
        selectedShirtBack={selectedShirtBack}
        setSelectedShirtBack={setSelectedShirtBackWithPersistence}
        selectedPlacket={selectedPlacket}
        setSelectedPlacket={setSelectedPlacketWithPersistence}
        placketData={placketData}
        selectedFitting={selectedFitting}
        setSelectedFitting={setSelectedFittingWithPersistence}
        selectedFabricEffect={selectedFabricEffect}
        setSelectedFabricEffect={setSelectedFabricEffectWithPersistence}
        fabricEffectData={fabricEffectData}
        selectedPocket={selectedPocket}
        setSelectedPocket={setSelectedPocketWithPersistence}
        selectedLogoMesh={selectedLogoMesh}
        setSelectedLogoMesh={handleLogoSelection}
        logoImageUrl={logoImageUrl}
        setLogoImageUrl={(url) => {
          setLogoImageUrl(url);
          // Save to localStorage
          try {
            localStorage.setItem("shirt_logoImageDataUrl", url || "");
          } catch (err) {}
        }}
        logoEnabled={logoEnabled}
        setLogoEnabled={(enabled) => {
          setLogoEnabled(enabled);
          // Save to localStorage
          try {
            localStorage.setItem("shirt_logoEnabled", enabled.toString());
          } catch (err) {}
        }}
      />

      {selectedFabric && (
        <div className="canvas-container">
          <Canvas
            shadows
            className="main-canvas"
            camera={{ position: [0, 14, 2], fov: 32 }}
            dpr={[1, 1.25]}
            gl={{
              antialias: true,
              powerPreference: "high-performance",
              toneMapping: ACESFilmicToneMapping,
            }}
            onCreated={({ gl }) => {
              gl.outputColorSpace = SRGBColorSpace;
              gl.toneMappingExposure = 1.1;
              gl.shadowMap.enabled = true;
              gl.shadowMap.type = PCFSoftShadowMap;
              gl.shadowMap.autoUpdate = true;
              gl.capabilities &&
                gl.getContext().getExtension("EXT_texture_filter_anisotropic");
            }}
          >
            <StudioLights />
            {/* <SoftShadows size={10} samples={20} focus={0} flat={false} /> */}
            <SoftShadows size={6} samples={4} focus={0.5} flat={false} />
            {/* Backup: repeatScale was dynamic -> repeatScale={parseFloat(selectedFabric.textureRepeat)} */}
            <ShirtModel
              fabricTextureUrl={selectedFabric?.imageUrl}
              repeatScale={parseFloat(selectedWholeFabric.textureRepeat)}
              showItalianCollar={showItalianCollar}
              showFranchCollar={showFranchCollar}
              collarFabricTextureUrl={collarFabricTextureUrl}
              selectedCollar={selectedCollar}
              selectedWholeFabric={selectedWholeFabric}
              selectedShirtBack={selectedShirtBack}
              selectedPlacket={selectedPlacket}
              selectedFitting={selectedFitting}
              selectedFabricEffect={selectedFabricEffect}
              selectedPocket={selectedPocket}
              selectedLogoMesh={selectedLogoMesh}
              logoImageUrl={logoImageUrl}
              logoEnabled={logoEnabled}
              showFrontView={showFrontView} // Pass the state as a prop
              selectedButton={selectedButton}
              selectedButtonHoleThreadColor={selectedButtonHoleThreadColor}
              selectedButtonStyle={selectedButtonStyle}
              selectedBackPocketStyle={selectedBackPocketStyle}
              selectedFrontPocketStyle={selectedFrontPocketStyle}
              selectedCoinPocketStyle={selectedCoinPocketStyle}
              selectedCoinPocket={selectedCoinPocket}
              isPocketSelected={isPocketSelected}
            />
            <OrbitControls
              enableRotate={false}
              enableZoom={false}
              enablePan={false}
              maxPolarAngle={Math.PI / 2}
              minPolarAngle={Math.PI / 2.05}
              target={[0, 0.5, 0]}
            />
          </Canvas>
          <div className="custom-shirt-info">
            <h4 id="finalPrice">SDG {calculateTotalPrice()}</h4>
            <h2 className="fs-30">Custom Jeans</h2>

            {/* Price Breakdown - Base Price + Options with Pricing */}
            <div className="price-breakdown">
              {/* Base Price - Always show */}
              <div className="price-item base-price">
                <span>Custom Jeans: </span>
                <span>SDG 0</span>
              </div>

              {selectedOptionsPrices.wholeFabric > 0 && (
                <div className="price-item">
                  <span>Fabric: </span>
                  <span>SDG {selectedOptionsPrices.wholeFabric}</span>
                </div>
              )}

              {selectedOptionsPrices.fabricEffect > 0 && (
                <div className="price-item">
                  <span>Wash: </span>
                  <span>SDG {selectedOptionsPrices.fabricEffect}</span>
                </div>
              )}

              {selectedOptionsPrices.fitting > 0 && (
                <div className="price-item">
                  <span>Fitting: </span>
                  <span>SDG {selectedOptionsPrices.fitting}</span>
                </div>
              )}

              {/* Total Price */}
              <div className="price-item total-price">
                <span>Total Price: </span>
                <span>SDG {calculateTotalPrice()}</span>
              </div>
            </div>

            <div className="button-group">
              <button className="continue-btn" onClick={handleAddToCart}>
                Continue
              </button>
              <button
                className="reset-btn"
                onClick={() => {
                  // Show confirmation dialog
                  if (
                    window.confirm(
                      "Are you sure you want to reset everything? This will clear all selections and refresh the page."
                    )
                  ) {
                    // Clear all localStorage
                    try {
                      localStorage.clear();
                    } catch (err) {
                    }

                    // Reset all state to default values
                    setSelectedOptionsPrices({
                      fabric: 0,
                      wholeFabric: 0,
                      collar: 0,
                      bottom: 0,
                      placket: 0,
                      pocket: 0,
                      logo: 0,
                      button: 0,
                    });

                    // Refresh the page
                    window.location.reload();
                  }
                }}
              >
                Reset All
              </button>
            </div>
            <p className="delivery-note">Order Today, Receive in 2 weeks.</p>
          </div>
          <button
            className="view-toggle-btn"
            onClick={() => setShowFrontView((prev) => !prev)}
            style={{
              position: "absolute",
              bottom: "20px",
              right: "20px",
              background: "rgba(255, 255, 255, 0.7)",
              border: "none",
              borderRadius: "50%",
              width: "50px",
              height: "50px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
              boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
              zIndex: 1000,
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="23 4 23 10 17 10"></polyline>
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
