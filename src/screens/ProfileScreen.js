import React, { useState, useContext } from 'react'; // <-- ADD useContext
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
// AsyncStorage is now handled by AuthContext, so it's not strictly needed here for logout
// import AsyncStorage from '@react-native-async-storage/async-storage';
// CommonActions is no longer needed here as navigation reset is handled by App.js's state change
// import { CommonActions } from '@react-navigation/native';

// Import AuthContext
import { AuthContext } from './context/AuthContext'; // <-- ADD THIS LINE (adjust path if necessary)

export default function ProfileScreen({ navigation }) {
  const [userInfo, setUserInfo] = useState({
    userName: 'John Farmer',
    email: 'john.farmer@email.com',
    farmName: 'Green Valley Farm',
    phone: '+254 705 162 766',
    location: 'Shinyaluba, Kakamega, Kenya',
  });

  const [settings, setSettings] = useState({
    notifications: true,
    emailAlerts: false,
    darkMode: false,
    autoBackup: true,
  });

  const [isEditing, setIsEditing] = useState(false);

  // Get the signOut function from AuthContext
  const { signOut } = useContext(AuthContext); // <-- USE CONTEXT HERE

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              // Call the signOut function from AuthContext
              await signOut(); // <-- IMPORTANT CHANGE: Use signOut from context
              // App.js will automatically re-render and navigate to Login based on isAuthenticated state
            } catch (error) {
              console.error('Logout error:', error);
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          },
        },
      ]
    );
  };

  const handleSaveProfile = () => {
    setIsEditing(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const handleSettingChange = (setting, value) => {
    setSettings(prev => ({ ...prev, [setting]: value }));
  };

  const ProfileField = ({ label, value, onChangeText, icon, editable = true }) => (
    <View style={styles.fieldContainer}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.fieldWrapper}>
        <Ionicons name={icon} size={20} color="#666" style={styles.fieldIcon} />
        <TextInput
          style={[styles.fieldInput, !isEditing && styles.fieldInputDisabled]}
          value={value}
          onChangeText={onChangeText}
          editable={isEditing && editable}
          placeholderTextColor="#999"
        />
      </View>
    </View>
  );

  const SettingItem = ({ label, value, onValueChange, icon }) => (
    <View style={styles.settingItem}>
      <View style={styles.settingLeft}>
        <Ionicons name={icon} size={24} color="#4CAF50" style={styles.settingIcon} />
        <Text style={styles.settingLabel}>{label}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#767577', true: '#81b0ff' }}
        thumbColor={value ? '#4CAF50' : '#f4f3f4'}
      />
    </View>
  );

  const MenuButton = ({ label, icon, onPress, color = '#333', showArrow = true }) => (
    <TouchableOpacity style={styles.menuButton} onPress={onPress}>
      <View style={styles.menuLeft}>
        <Ionicons name={icon} size={24} color={color} style={styles.menuIcon} />
        <Text style={[styles.menuLabel, { color }]}>{label}</Text>
      </View>
      {showArrow && <Ionicons name="chevron-forward" size={20} color="#ccc" />}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color="#fff" />
          </View>
          <TouchableOpacity style={styles.editAvatarButton}>
            <Ionicons name="camera" size={16} color="#fff" />
          </TouchableOpacity>
        </View>
        <Text style={styles.userName}>{userInfo.userName}</Text>
        <Text style={styles.userEmail}>{userInfo.email}</Text>
      </View>

      <View style={styles.content}>
        {/* Profile Information */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Profile Information</Text>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
            >
              <Ionicons
                name={isEditing ? 'checkmark' : 'create-outline'}
                size={20}
                color="#4CAF50"
              />
              <Text style={styles.editButtonText}>
                {isEditing ? 'Save' : 'Edit'}
              </Text>
            </TouchableOpacity>
          </View>

          <ProfileField
            label="Username"
            value={userInfo.userName}
            onChangeText={(value) => setUserInfo(prev => ({ ...prev, userName: value }))}
            icon="person-outline"
          />

          <ProfileField
            label="Email"
            value={userInfo.email}
            onChangeText={(value) => setUserInfo(prev => ({ ...prev, email: value }))}
            icon="mail-outline"
            editable={false}
          />

          <ProfileField
            label="Farm Name"
            value={userInfo.farmName}
            onChangeText={(value) => setUserInfo(prev => ({ ...prev, farmName: value }))}
            icon="business-outline"
          />

          <ProfileField
            label="Phone"
            value={userInfo.phone}
            onChangeText={(value) => setUserInfo(prev => ({ ...prev, phone: value }))}
            icon="call-outline"
          />

          <ProfileField
            label="Location"
            value={userInfo.location}
            onChangeText={(value) => setUserInfo(prev => ({ ...prev, location: value }))}
            icon="location-outline"
          />
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>

          <SettingItem
            label="Push Notifications"
            value={settings.notifications}
            onValueChange={(value) => handleSettingChange('notifications', value)}
            icon="notifications-outline"
          />

          <SettingItem
            label="Email Alerts"
            value={settings.emailAlerts}
            onValueChange={(value) => handleSettingChange('emailAlerts', value)}
            icon="mail-outline"
          />

          <SettingItem
            label="Dark Mode"
            value={settings.darkMode}
            onValueChange={(value) => handleSettingChange('darkMode', value)}
            icon="moon-outline"
          />

          <SettingItem
            label="Auto Backup"
            value={settings.autoBackup}
            onValueChange={(value) => handleSettingChange('autoBackup', value)}
            icon="cloud-upload-outline"
          />
        </View>

        {/* Menu Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>

          <MenuButton
            label="Help & Support"
            icon="help-circle-outline"
            onPress={() => Alert.alert('Help', 'Contact support at support@smartpoultry.com')}
          />

          <MenuButton
            label="Privacy Policy"
            icon="shield-checkmark-outline"
            onPress={() => Alert.alert('Privacy Policy', 'Privacy policy content...')}
          />

          <MenuButton
            label="Terms of Service"
            icon="document-text-outline"
            onPress={() => Alert.alert('Terms of Service', 'Terms of service content...')}
          />

          <MenuButton
            label="About"
            icon="information-circle-outline"
            onPress={() => Alert.alert('About', 'Smart Poultry v1.0.0\nBuilt with React Native')}
          />
        </View>

        {/* Logout */}
        <View style={styles.section}>
          <MenuButton
            label="Logout"
            icon="log-out-outline"
            onPress={handleLogout}
            color="#FF5722"
            showArrow={false}
          />
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>Smart Poultry v1.0.0</Text>
          <Text style={styles.appInfoText}>© 2024 Smart Poultry Systems</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 30,
    paddingTop: 60,
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#2E7D32',
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  content: {
    padding: 20,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editButtonText: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 5,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  fieldWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 15,
    backgroundColor: '#f9f9f9',
  },
  fieldIcon: {
    marginRight: 10,
  },
  fieldInput: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: '#333',
  },
  fieldInputDisabled: {
    color: '#666',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    marginRight: 15,
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
  },
  menuButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    marginRight: 15,
  },
  menuLabel: {
    fontSize: 16,
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  appInfoText: {
    fontSize: 12,
    color: '#999',
    marginBottom: 5,
  },
});
