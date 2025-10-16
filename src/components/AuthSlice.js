import { createSlice } from "@reduxjs/toolkit";

// Helper functions for localStorage
const loadAuthFromStorage = () => {
  try {
    const authData = localStorage.getItem('auth');
    return authData ? JSON.parse(authData) : { isAuthenticated: false, userEmail: "", role: "" };
  } catch (error) {
    console.error("Error loading auth from localStorage:", error);
    return { isAuthenticated: false, userEmail: "", role: "" };
  }
};

const saveAuthToStorage = (authData) => {
  try {
    localStorage.setItem('auth', JSON.stringify(authData));
  } catch (error) {
    console.error("Error saving auth to localStorage:", error);
  }
};

const authSlice = createSlice({
  name: "auth",
  initialState: {
    message: "", // Stores the login alert message
    isAuthenticated: loadAuthFromStorage().isAuthenticated,
    userEmail: loadAuthFromStorage().userEmail,
    role: loadAuthFromStorage().role,
  },
  reducers: {
    setMessage: (state, action) => {
      state.message = action.payload; // Updates message from login
    },
    clearMessage: (state) => {
      state.message = ""; // Clears message when needed
    },
    login: (state, action) => {
      const { email, role = "user" } = action.payload;
      state.isAuthenticated = true;
      state.userEmail = email;
      state.role = role;
      
      // Save to localStorage
      saveAuthToStorage({
        isAuthenticated: true,
        userEmail: email,
        role: role
      });
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.userEmail = "";
      state.role = "";
      
      // Clear from localStorage
      localStorage.removeItem('auth');
    },
    restoreAuth: (state) => {
      const authData = loadAuthFromStorage();
      state.isAuthenticated = authData.isAuthenticated;
      state.userEmail = authData.userEmail;
      state.role = authData.role;
    },
  },
});

export const { setMessage, clearMessage, login, logout, restoreAuth } = authSlice.actions;
export default authSlice.reducer;



