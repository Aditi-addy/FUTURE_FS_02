// src/api/api.jsx
import axios from "axios";

const BASE_URL = "http://localhost:8011/api/users"; 

// Register API
export const registerUser = async (userData) => {
  try {
    const response = await axios.post(`${BASE_URL}/register`, userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || "Registration failed";
  }
};

// Login API
export const loginUser = async (userData) => {
  try {
    const response = await axios.post(`http://localhost:8011/api/users/login`, userData, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 401) {
      throw error.response.data; // Custom message from backend
    }
    throw "Login failed: Server error";
  }
};


// Logout API
export const logoutUser = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/logout`, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || "Logout failed";
  }
};

// Access Secure Data
export const getSecureData = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/secure-data`, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || "Unauthorized";
  }
};

// Fetch All Products
export const fetchProducts = async () => {
  try {
    const response = await axios.get("http://localhost:8011/api/products");
    return response.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch products";
  }
};

export const fetchProductById = async (id) => {
  try {
    const response = await axios.get(`http://localhost:8011/api/products/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch product details";
  }
};

