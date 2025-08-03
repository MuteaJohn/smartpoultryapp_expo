import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
  const [sensorData, setSensorData] = useState({
    temperature: 25.5,
    humidity: 65,
    waterLevel: 80,
    feedLevel: 45,
  });

  const [actuatorStates, setActuatorStates] = useState({
    bulb: false,
    fan: false,
    tap: false,
  });

  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    // Simulate real-time sensor data updates
    const interval = setInterval(() => {
      setSensorData(prev => ({
        temperature: Math.round((Math.random() * 10 + 20) * 10) / 10,
        humidity: Math.round(Math.random() * 30 + 50),
        waterLevel: Math.round(Math.random() * 40 + 60),
        feedLevel: Math.round(Math.random() * 60 + 20),
      }));
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const toggleActuator = (actuator) => {
    setActuatorStates(prev => ({
      ...prev,
      [actuator]: !prev[actuator],
    }));
    
    Alert.alert(
      'Actuator Control',
      `${actuator.charAt(0).toUpperCase() + actuator.slice(1)} ${
        !actuatorStates[actuator] ? 'turned ON' : 'turned OFF'
      }`
    );
  };

  const getSensorColor = (type, value) => {
    switch (type) {
      case 'temperature':
        return value > 30 ? '#FF5722' : value < 20 ? '#2196F3' : '#4CAF50';
      case 'humidity':
        return value > 80 ? '#FF9800' : value < 40 ? '#FF5722' : '#4CAF50';
      case 'waterLevel':
      case 'feedLevel':
        return value < 30 ? '#FF5722' : value < 60 ? '#FF9800' : '#4CAF50';
      default:
        return '#4CAF50';
    }
  };

  const SensorCard = ({ title, value, unit, icon, type }) => (
    <View style={styles.sensorCard}>
      <View style={styles.sensorHeader}>
        <Ionicons name={icon} size={24} color={getSensorColor(type, value)} />
        <Text style={styles.sensorTitle}>{title}</Text>
      </View>
      <Text style={[styles.sensorValue, { color: getSensorColor(type, value) }]}>
        {value}{unit}
      </Text>
    </View>
  );

  const ActuatorButton = ({ title, icon, isOn, onPress }) => (
    <TouchableOpacity
      style={[styles.actuatorButton, isOn && styles.actuatorButtonOn]}
      onPress={onPress}
    >
      <Ionicons
        name={icon}
        size={30}
        color={isOn ? '#fff' : '#4CAF50'}
      />
      <Text style={[styles.actuatorText, isOn && styles.actuatorTextOn]}>
        {title}
      </Text>
      <Text style={[styles.actuatorStatus, isOn && styles.actuatorStatusOn]}>
        {isOn ? 'ON' : 'OFF'}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <LinearGradient
        colors={['#4CAF50', '#8BC34A']}
        style={styles.header}
      >
        <Text style={styles.welcomeText}>Welcome to Smart Poultry</Text>
        <Text style={styles.farmName}>Green Valley Farm</Text>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sensor Readings</Text>
          <View style={styles.sensorsGrid}>
            <SensorCard
              title="Temperature"
              value={sensorData.temperature}
              unit="°C"
              icon="thermometer-outline"
              type="temperature"
            />
            <SensorCard
              title="Humidity"
              value={sensorData.humidity}
              unit="%"
              icon="water-outline"
              type="humidity"
            />
            <SensorCard
              title="Water Level"
              value={sensorData.waterLevel}
              unit="%"
              icon="beaker-outline"
              type="waterLevel"
            />
            <SensorCard
              title="Feed Level"
              value={sensorData.feedLevel}
              unit="%"
              icon="nutrition-outline"
              type="feedLevel"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Actuator Controls</Text>
          <View style={styles.actuatorsGrid}>
            <ActuatorButton
              title="Bulb"
              icon="bulb-outline"
              isOn={actuatorStates.bulb}
              onPress={() => toggleActuator('bulb')}
            />
            <ActuatorButton
              title="Fan"
              icon="refresh-outline"
              isOn={actuatorStates.fan}
              onPress={() => toggleActuator('fan')}
            />
            <ActuatorButton
              title="Water Tap"
              icon="water-outline"
              isOn={actuatorStates.tap}
              onPress={() => toggleActuator('tap')}
            />
          </View>
        </View>

        <View style={styles.quickStats}>
          <Text style={styles.sectionTitle}>Quick Stats</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>1,250</Text>
              <Text style={styles.statLabel}>Total Birds</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>98%</Text>
              <Text style={styles.statLabel}>Health Rate</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>15</Text>
              <Text style={styles.statLabel}>Days Old</Text>
            </View>
          </View>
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
    padding: 20,
    paddingTop: 40,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  farmName: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  sensorsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  sensorCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    width: '48%',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sensorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  sensorTitle: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
    fontWeight: '500',
  },
  sensorValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  actuatorsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actuatorButton: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    width: '30%',
    borderWidth: 2,
    borderColor: '#4CAF50',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  actuatorButtonOn: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  actuatorText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
    marginTop: 8,
  },
  actuatorTextOn: {
    color: '#fff',
  },
  actuatorStatus: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  actuatorStatusOn: {
    color: '#fff',
  },
  quickStats: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
});