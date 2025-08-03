import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function ManualDataScreen() {
  const [formData, setFormData] = useState({
    vaccinationDate: new Date(),
    vaccinationType: '',
    birdCount: '',
    mortality: '',
    feedConsumption: '',
    waterConsumption: '',
    notes: '',
  });

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [records, setRecords] = useState([
    {
      id: 1,
      date: '2025-07-30',
      type: 'Vaccination',
      details: 'Newcastle Disease Vaccine - 1000 birds',
    },
    {
      id: 2,
      date: '2025-07-29',
      type: 'Feed Record',
      details: 'Feed consumption: 50kg, Water: 200L',
    },
  ]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setFormData(prev => ({ ...prev, vaccinationDate: selectedDate }));
    }
  };

  const handleSubmit = () => {
    if (!formData.vaccinationType && !formData.birdCount && !formData.notes) {
      Alert.alert('Error', 'Please fill in at least one field');
      return;
    }

    const newRecord = {
      id: records.length + 1,
      date: formData.vaccinationDate.toISOString().split('T')[0],
      type: formData.vaccinationType ? 'Vaccination' : 'General Record',
      details: `${formData.vaccinationType ? `Vaccine: ${formData.vaccinationType}` : ''} ${
        formData.birdCount ? `Birds: ${formData.birdCount}` : ''
      } ${formData.notes ? `Notes: ${formData.notes}` : ''}`.trim(),
    };

    setRecords(prev => [newRecord, ...prev]);
    
    // Reset form
    setFormData({
      vaccinationDate: new Date(),
      vaccinationType: '',
      birdCount: '',
      mortality: '',
      feedConsumption: '',
      waterConsumption: '',
      notes: '',
    });

    Alert.alert('Success', 'Record added successfully!');
  };

  const InputField = ({ label, value, onChangeText, placeholder, icon, multiline = false }) => (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={styles.inputWrapper}>
        <Ionicons name={icon} size={20} color="#666" style={styles.inputIcon} />
        <TextInput
          style={[styles.input, multiline && styles.multilineInput]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#999"
          multiline={multiline}
          numberOfLines={multiline ? 4 : 1}
        />
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Manual Data Entry</Text>
        <Text style={styles.subtitle}>Record important farm activities</Text>
      </View>

      <View style={styles.formSection}>
        <Text style={styles.sectionTitle}>Add New Record</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Date</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setShowDatePicker(true)}
          >
            <Ionicons name="calendar-outline" size={20} color="#666" />
            <Text style={styles.dateText}>
              {formData.vaccinationDate.toDateString()}
            </Text>
          </TouchableOpacity>
        </View>

        {showDatePicker && (
          <DateTimePicker
            value={formData.vaccinationDate}
            mode="date"
            display="default"
            onChange={handleDateChange}
          />
        )}

        <InputField
          label="Vaccination Type"
          value={formData.vaccinationType}
          onChangeText={(value) => handleInputChange('vaccinationType', value)}
          placeholder="e.g., Newcastle Disease, Infectious Bronchitis"
          icon="medical-outline"
        />

        <InputField
          label="Bird Count"
          value={formData.birdCount}
          onChangeText={(value) => handleInputChange('birdCount', value)}
          placeholder="Number of birds"
          icon="list-outline"
        />

        <InputField
          label="Mortality Count"
          value={formData.mortality}
          onChangeText={(value) => handleInputChange('mortality', value)}
          placeholder="Number of deaths (if any)"
          icon="alert-circle-outline"
        />

        <InputField
          label="Feed Consumption (kg)"
          value={formData.feedConsumption}
          onChangeText={(value) => handleInputChange('feedConsumption', value)}
          placeholder="Daily feed consumption"
          icon="nutrition-outline"
        />

        <InputField
          label="Water Consumption (L)"
          value={formData.waterConsumption}
          onChangeText={(value) => handleInputChange('waterConsumption', value)}
          placeholder="Daily water consumption"
          icon="water-outline"
        />

        <InputField
          label="Additional Notes"
          value={formData.notes}
          onChangeText={(value) => handleInputChange('notes', value)}
          placeholder="Any additional observations or notes"
          icon="document-text-outline"
          multiline={true}
        />

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Ionicons name="checkmark-circle-outline" size={24} color="#fff" />
          <Text style={styles.submitButtonText}>Add Record</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.recordsSection}>
        <Text style={styles.sectionTitle}>Recent Records</Text>
        {records.map((record) => (
          <View key={record.id} style={styles.recordCard}>
            <View style={styles.recordHeader}>
              <Text style={styles.recordDate}>{record.date}</Text>
              <View style={styles.recordTypeContainer}>
                <Text style={styles.recordType}>{record.type}</Text>
              </View>
            </View>
            <Text style={styles.recordDetails}>{record.details}</Text>
          </View>
        ))}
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
  formSection: {
    backgroundColor: '#fff',
    margin: 20,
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 15,
    backgroundColor: '#f9f9f9',
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: '#333',
  },
  multilineInput: {
    height: 100,
    textAlignVertical: 'top',
    paddingTop: 15,
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: '#f9f9f9',
  },
  dateText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 10,
  },
  submitButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 10,
    paddingVertical: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  recordsSection: {
    margin: 20,
    marginTop: 0,
  },
  recordCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  recordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  recordDate: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  recordTypeContainer: {
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  recordType: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
  },
  recordDetails: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
});