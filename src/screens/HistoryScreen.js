import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';

const { width } = Dimensions.get('window');

export default function HistoryScreen() {
  const [selectedMetric, setSelectedMetric] = useState('temperature');
  const [selectedPeriod, setSelectedPeriod] = useState('24h');

  // Sample data for different metrics and time periods
  const chartData = {
    temperature: {
      '24h': {
        labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
        datasets: [{
          data: [22, 21, 25, 28, 32, 26],
          color: (opacity = 1) => `rgba(255, 99, 132, ${opacity})`,
        }],
      },
      '7d': {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
          data: [24, 26, 25, 27, 29, 28, 25],
          color: (opacity = 1) => `rgba(255, 99, 132, ${opacity})`,
        }],
      },
      '30d': {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        datasets: [{
          data: [25, 27, 26, 28],
          color: (opacity = 1) => `rgba(255, 99, 132, ${opacity})`,
        }],
      },
    },
    humidity: {
      '24h': {
        labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
        datasets: [{
          data: [65, 68, 62, 58, 55, 60],
          color: (opacity = 1) => `rgba(54, 162, 235, ${opacity})`,
        }],
      },
      '7d': {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
          data: [62, 65, 68, 64, 60, 58, 63],
          color: (opacity = 1) => `rgba(54, 162, 235, ${opacity})`,
        }],
      },
      '30d': {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        datasets: [{
          data: [63, 65, 62, 64],
          color: (opacity = 1) => `rgba(54, 162, 235, ${opacity})`,
        }],
      },
    },
    waterLevel: {
      '24h': {
        labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
        datasets: [{
          data: [85, 82, 78, 75, 72, 80],
          color: (opacity = 1) => `rgba(75, 192, 192, ${opacity})`,
        }],
      },
      '7d': {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
          data: [80, 75, 85, 78, 82, 88, 85],
          color: (opacity = 1) => `rgba(75, 192, 192, ${opacity})`,
        }],
      },
      '30d': {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        datasets: [{
          data: [82, 78, 85, 80],
          color: (opacity = 1) => `rgba(75, 192, 192, ${opacity})`,
        }],
      },
    },
    feedLevel: {
      '24h': {
        labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
        datasets: [{
          data: [90, 85, 80, 75, 70, 65],
          color: (opacity = 1) => `rgba(255, 206, 86, ${opacity})`,
        }],
      },
      '7d': {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
          data: [95, 85, 75, 90, 80, 70, 85],
          color: (opacity = 1) => `rgba(255, 206, 86, ${opacity})`,
        }],
      },
      '30d': {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        datasets: [{
          data: [85, 78, 82, 88],
          color: (opacity = 1) => `rgba(255, 206, 86, ${opacity})`,
        }],
      },
    },
  };

  const metrics = [
    { key: 'temperature', label: 'Temperature', icon: 'thermometer-outline', unit: '°C' },
    { key: 'humidity', label: 'Humidity', icon: 'water-outline', unit: '%' },
    { key: 'waterLevel', label: 'Water Level', icon: 'beaker-outline', unit: '%' },
    { key: 'feedLevel', label: 'Feed Level', icon: 'nutrition-outline', unit: '%' },
  ];

  const periods = [
    { key: '24h', label: '24 Hours' },
    { key: '7d', label: '7 Days' },
    { key: '30d', label: '30 Days' },
  ];

  const currentData = chartData[selectedMetric][selectedPeriod];
  const currentMetric = metrics.find(m => m.key === selectedMetric);

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 1,
    color: (opacity = 1) => currentData.datasets[0].color(opacity),
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: currentData.datasets[0].color(),
    },
  };

  const getStatistics = () => {
    const data = currentData.datasets[0].data;
    const max = Math.max(...data);
    const min = Math.min(...data);
    const avg = (data.reduce((a, b) => a + b, 0) / data.length).toFixed(1);
    
    return { max, min, avg };
  };

  const stats = getStatistics();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Historical Data</Text>
        <Text style={styles.subtitle}>Sensor readings over time</Text>
      </View>

      <View style={styles.content}>
        {/* Metric Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Metric</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.metricsContainer}>
              {metrics.map((metric) => (
                <TouchableOpacity
                  key={metric.key}
                  style={[
                    styles.metricButton,
                    selectedMetric === metric.key && styles.metricButtonActive,
                  ]}
                  onPress={() => setSelectedMetric(metric.key)}
                >
                  <Ionicons
                    name={metric.icon}
                    size={24}
                    color={selectedMetric === metric.key ? '#fff' : '#4CAF50'}
                  />
                  <Text
                    style={[
                      styles.metricButtonText,
                      selectedMetric === metric.key && styles.metricButtonTextActive,
                    ]}
                  >
                    {metric.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Period Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Time Period</Text>
          <View style={styles.periodContainer}>
            {periods.map((period) => (
              <TouchableOpacity
                key={period.key}
                style={[
                  styles.periodButton,
                  selectedPeriod === period.key && styles.periodButtonActive,
                ]}
                onPress={() => setSelectedPeriod(period.key)}
              >
                <Text
                  style={[
                    styles.periodButtonText,
                    selectedPeriod === period.key && styles.periodButtonTextActive,
                  ]}
                >
                  {period.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Statistics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Statistics</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{stats.max}{currentMetric.unit}</Text>
              <Text style={styles.statLabel}>Maximum</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{stats.avg}{currentMetric.unit}</Text>
              <Text style={styles.statLabel}>Average</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{stats.min}{currentMetric.unit}</Text>
              <Text style={styles.statLabel}>Minimum</Text>
            </View>
          </View>
        </View>

        {/* Chart */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {currentMetric.label} - {periods.find(p => p.key === selectedPeriod).label}
          </Text>
          <View style={styles.chartContainer}>
            <LineChart
              data={currentData}
              width={width - 60}
              height={220}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          </View>
        </View>

        {/* Recent Events */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Events</Text>
          <View style={styles.eventsContainer}>
            <View style={styles.eventCard}>
              <View style={styles.eventIcon}>
                <Ionicons name="warning-outline" size={20} color="#FF9800" />
              </View>
              <View style={styles.eventContent}>
                <Text style={styles.eventTitle}>Temperature Alert</Text>
                <Text style={styles.eventDescription}>
                  Temperature exceeded 30°C at 2:30 PM
                </Text>
                <Text style={styles.eventTime}>2 hours ago</Text>
              </View>
            </View>

            <View style={styles.eventCard}>
              <View style={styles.eventIcon}>
                <Ionicons name="checkmark-circle-outline" size={20} color="#4CAF50" />
              </View>
              <View style={styles.eventContent}>
                <Text style={styles.eventTitle}>System Normal</Text>
                <Text style={styles.eventDescription}>
                  All sensors returned to normal ranges
                </Text>
                <Text style={styles.eventTime}>4 hours ago</Text>
              </View>
            </View>

            <View style={styles.eventCard}>
              <View style={styles.eventIcon}>
                <Ionicons name="information-circle-outline" size={20} color="#2196F3" />
              </View>
              <View style={styles.eventContent}>
                <Text style={styles.eventTitle}>Feed Refilled</Text>
                <Text style={styles.eventDescription}>
                  Feed level restored to 95%
                </Text>
                <Text style={styles.eventTime}>6 hours ago</Text>
              </View>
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
    backgroundColor: '#4CAF50',
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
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
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  metricsContainer: {
    flexDirection: 'row',
    paddingRight: 20,
  },
  metricButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginRight: 12,
    alignItems: 'center',
    minWidth: 100,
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
  metricButtonActive: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  metricButtonText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
  },
  metricButtonTextActive: {
    color: '#fff',
  },
  periodContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  periodButtonActive: {
    backgroundColor: '#4CAF50',
  },
  periodButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  periodButtonTextActive: {
    color: '#fff',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  chartContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  chart: {
    borderRadius: 16,
  },
  eventsContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  eventCard: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  eventIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  eventContent: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  eventDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  eventTime: {
    fontSize: 12,
    color: '#999',
  },
});