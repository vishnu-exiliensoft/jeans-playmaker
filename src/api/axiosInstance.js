/**
 * Axios Instance Configuration for Playmaker Jeans Customizer
 * 
 * This file configures the axios instance used for all API calls.
 * It sets up the base URL, default headers, and interceptors for
 * request/response handling.
 * 
 * @author Playmaker Team
 * @version 1.0.0
 */

import axios from "axios";

/**
 * Axios Instance Configuration
 * 
 * Creates a configured axios instance with:
 * - Base URL from environment variable or localhost for development
 * - Default headers for JSON content type
 * - Request and response interceptors for error handling
 */
const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || "http://localhost:3000", // Base URL for API calls
  headers: {
    "Content-Type": "application/json", // Set content type to JSON
    Accept: "application/json", // Accept JSON responses
  },
});

/**
 * Request Interceptor
 * 
 * This interceptor runs before every request is sent.
 * Currently configured to pass through all requests without modification.
 * Can be extended to add authentication tokens or other headers.
 * 
 * @param {Object} config - The request configuration object
 * @returns {Object} The modified or original config object
 */
axiosInstance.interceptors.request.use(
  (config) => {
    // Add any request modifications here (e.g., auth tokens)
    return config;
  },
  (error) => {
    // Handle request errors
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * 
 * This interceptor runs after every response is received.
 * Currently configured to pass through all responses without modification.
 * Can be extended to handle common response patterns or errors.
 * 
 * @param {Object} response - The response object
 * @returns {Object} The response object
 */
axiosInstance.interceptors.response.use(
  (response) => {
    // Add any response modifications here
    return response;
  },
  (error) => {
    // Handle response errors (e.g., 401, 403, 500)
    return Promise.reject(error);
  }
);

export default axiosInstance;
