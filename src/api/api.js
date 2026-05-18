/**
 * API Functions for Playmaker Jeans Customizer
 * 
 * This file contains all the API functions used to fetch data from the backend.
 * It includes functions for fetching fabrics, collars, and buttons data.
 * 
 * @author Playmaker Team
 * @version 1.0.0
 */

import axiosInstance from "./axiosInstance";

/**
 * Fetch Fabrics Data Function
 * 
 * This function fetches all available fabrics from the API and filters
 * them to only include fabrics suitable for jeans.
 * 
 * @returns {Promise<Object>} Promise that resolves to filtered fabrics data
 * @throws {Error} Throws error if API call fails
 */
export const fetchFabricsData = async () => {
  try {
    const response = await axiosInstance.get(`/api/fabrics`);
    // Filter fabrics to only include those suitable for jeans
    const filteredFabrics = response.data.filter(
      (fabric) => fabric.fabric_for === "Jeans"
    );
    return { ...response, data: filteredFabrics };
  } catch (error) {
    throw error;
  }
};

/**
 * Fetch Collars Data Function
 * 
 * This function fetches all available collars from the API and filters
 * them to only include collars suitable for shirts.
 * 
 * @returns {Promise<Object>} Promise that resolves to filtered collars data
 * @throws {Error} Throws error if API call fails
 */
export const fetchCollarsData = async () => {
  try {
    const response = await axiosInstance.get(`/api/collars`);
    // Filter collars to only include those suitable for shirts
    const filteredCollars = response.data.filter(
      (collar) => collar.collar_for === "Shirt"
    );
    return { ...response, data: filteredCollars };
  } catch (error) {
    throw error;
  }
};

/**
 * Fetch Buttons Data Function
 * 
 * This function fetches all available buttons from the API.
 * No filtering is applied as all buttons are suitable for use.
 * 
 * @returns {Promise<Object>} Promise that resolves to buttons data
 * @throws {Error} Throws error if API call fails
 */
export const fetchButtonsData = async () => {
  try {
    const response = await axiosInstance.get(`/api/buttons`);
    return response;
  } catch (error) {
    throw error;
  }
};

