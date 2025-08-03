import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CommonActions } from '@react-navigation/native'; // Needed for reset in App.js

// Create the AuthContext
export const AuthContext = createContext();

/**
 * AuthProvider component manages the authentication state and provides
 * functions to sign in and sign out.
 * It also handles the initial check for a user token in AsyncStorage.
 */
export const AuthProvider = ({ children, navigation }) => {
  // State to track if the user is authenticated
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // State to track if the authentication check is complete (for splash screen)
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Function to check for an existing user token on app start
    const loadUserToken = async () => {
      try {
        // Simulate a splash screen delay (optional, but good for UX)
        await new Promise(resolve => setTimeout(resolve, 2000));

        const userToken = await AsyncStorage.getItem('userToken');
        if (userToken) {
          setIsAuthenticated(true); // User is authenticated if token exists
        }
      } catch (error) {
        console.error('Failed to load user token:', error);
      } finally {
        setIsLoading(false); // Authentication check is complete
      }
    };

    loadUserToken();
  }, []); // Run only once on component mount

  /**
   * Function to handle user sign-in.
   * Sets isAuthenticated to true and stores the token.
   * @param {string} token The authentication token received from the server.
   */
  const signIn = async (token) => {
    try {
      await AsyncStorage.setItem('userToken', token);
      setIsAuthenticated(true);
      // No need to dispatch reset here, App.js will re-render based on isAuthenticated
    } catch (error) {
      console.error('Error storing token:', error);
    }
  };

  /**
   * Function to handle user sign-out.
   * Clears authentication data and sets isAuthenticated to false.
   */
  const signOut = async () => {
    try {
      await AsyncStorage.removeItem('userToken');
      await AsyncStorage.removeItem('userEmail'); // Clear any other relevant user data
      setIsAuthenticated(false);
      // No need to dispatch reset here, App.js will re-render based on isAuthenticated
    } catch (error) {
      console.error('Error removing token:', error);
    }
  };

  // The value provided to consumers of this context
  const authContextValue = {
    isAuthenticated,
    isLoading,
    signIn,
    signOut,
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};
