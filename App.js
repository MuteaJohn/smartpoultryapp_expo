import React, { useContext } from "react"; // Removed useEffect, useState as they are now in AuthContext
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
// AsyncStorage is now only used within AuthContext, so it's not strictly needed here anymore
// import AsyncStorage from '@react-native-async-storage/async-storage';

// Import screens
import SplashScreen from "./src/screens/SplashScreen";
import LoginScreen from "./src/screens/LoginScreen";
import SignUpScreen from "./src/screens/SignUpScreen";
import HomeScreen from "./src/screens/HomeScreen";
import ManualDataScreen from "./src/screens/ManualDataScreen";
import NotificationsScreen from "./src/screens/NotificationsScreen";
import HistoryScreen from "./src/screens/HistoryScreen";
import AIAssistantScreen from "./src/screens/AIAssistantScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import ForgotPasswordScreen from "./src/screens/ForgotPasswordScreen";

// Import AuthContext
import { AuthContext, AuthProvider } from "./src/screens/context/AuthContext";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

/**
 * MainTabs component defines the bottom tab navigator for authenticated users.
 */
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          // Determine the appropriate Ionicons based on the route name and focus state
          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Manual Data") {
            iconName = focused ? "create" : "create-outline";
          } else if (route.name === "Notifications") {
            iconName = focused ? "notifications" : "notifications-outline";
          } else if (route.name === "History") {
            iconName = focused ? "bar-chart" : "bar-chart-outline";
          } else if (route.name === "AI Assistant") {
            iconName = focused ? "chatbubbles" : "chatbubbles-outline";
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
          }

          // Return the Ionicons component for the tab bar icon
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        // Styling for the tab bar
        tabBarActiveTintColor: "#4CAF50", // Green for active tabs
        tabBarInactiveTintColor: "gray", // Gray for inactive tabs
        tabBarStyle: {
          backgroundColor: "#fff", // White background
          borderTopWidth: 1,
          borderTopColor: "#e0e0e0", // Light gray border at the top
          height: 60,
          paddingBottom: 5,
        },
        // Styling for the header common to all tabs
        headerStyle: {
          backgroundColor: "#4CAF50", // Green header background
        },
        headerTintColor: "#fff", // White header text color
        headerTitleStyle: {
          fontWeight: "bold", // Bold header title
        },
      })}
    >
      {/* Define the screens for the bottom tab navigator */}
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Manual Data" component={ManualDataScreen} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="AI Assistant" component={AIAssistantScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

/**
 * Inner App component that uses AuthContext to render different navigation stacks.
 * This component is NOT the default export.
 */
function App() {
  // <-- REMOVED 'export default' here
  // Consume authentication state from AuthContext
  const { isAuthenticated, isLoading } = useContext(AuthContext);

  // If the app is still loading (checking auth status), display the SplashScreen.
  if (isLoading) {
    return <SplashScreen />;
  }

  // Once loading is complete, render the main navigation container.
  return (
    <NavigationContainer>
      {/* The root Stack Navigator, with no header shown by default */}
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          // If the user is authenticated, render the MainTabs component as the primary screen.
          <Stack.Screen name="MainTabs" component={MainTabs} />
        ) : (
          // If the user is not authenticated, render the Login and SignUp screens.
          <Stack.Group>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
            <Stack.Screen
              name="ForgotPassword"
              component={ForgotPasswordScreen}
            />
          </Stack.Group>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

/**
 * RootApp component that wraps the main App component with AuthProvider.
 * This is the single default export for App.js.
 */
export default function RootApp() {
  // <-- THIS REMAINS THE DEFAULT EXPORT
  return (
    <AuthProvider>
      <App />
    </AuthProvider>
  );
}
