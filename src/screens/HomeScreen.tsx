import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { AppDispatch, RootState } from '../store/store';
import { logout } from '../store/slices/authSlice';
import CustomCalendar from '../components/CustomCalendar';
import TimePicker from '../components/TimePicker';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { formatDateTime, getCurrentDateTime } from '../utils/dateUtils';

const HomeScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { selectedDate, selectedTime } = useAppSelector((state) => state.date);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [currentTime, setCurrentTime] = useState(getCurrentDateTime());

  // Update current time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(getCurrentDateTime());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => dispatch(logout())
        },
      ]
    );
  };

  const formatDisplayDate = (date: string) => {
    return moment(date).format('dddd, MMMM Do YYYY');
  };

  const formatDisplayTime = (time: string) => {
    return moment(time, 'HH:mm').format('h:mm A');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Text style={styles.welcomeText}>Welcome back!</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Date & Time Selection</Text>
        
        {/* Selected Date and Time Display */}
        <View style={styles.selectedDateTimeContainer}>
          <Text style={styles.selectedLabel}>Selected Date & Time:</Text>
          <Text style={styles.selectedDateTime}>
            {formatDateTime(selectedDate, selectedTime)}
          </Text>
        </View>

        {/* Date Picker Button */}
        <TouchableOpacity 
          style={styles.pickerButton} 
          onPress={() => setShowCalendar(true)}
        >
          <Text style={styles.pickerButtonText}>Select Date</Text>
          <Text style={styles.pickerButtonSubtext}>
            {formatDisplayDate(selectedDate)}
          </Text>
        </TouchableOpacity>

        {/* Time Picker Button */}
        <TouchableOpacity 
          style={styles.pickerButton} 
          onPress={() => setShowTimePicker(true)}
        >
          <Text style={styles.pickerButtonText}>Select Time</Text>
          <Text style={styles.pickerButtonSubtext}>
            {formatDisplayTime(selectedTime)}
          </Text>
        </TouchableOpacity>

        {/* Current Date and Time */}
        <View style={styles.currentTimeContainer}>
          <Text style={styles.currentTimeLabel}>Current Date & Time:</Text>
          <Text style={styles.currentTime}>
            {currentTime}
          </Text>
        </View>
      </View>

      {/* Custom Calendar Modal */}
      <CustomCalendar 
        visible={showCalendar} 
        onClose={() => setShowCalendar(false)} 
      />

      {/* Time Picker Modal */}
      <TimePicker 
        visible={showTimePicker} 
        onClose={() => setShowTimePicker(false)} 
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  userInfo: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  logoutButton: {
    backgroundColor: '#ff4757',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  logoutButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  selectedDateTimeContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  selectedLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  selectedDateTime: {
    fontSize: 18,
    color: '#007bff',
    fontWeight: 'bold',
  },
  pickerButton: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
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
  pickerButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  pickerButtonSubtext: {
    fontSize: 14,
    color: '#666',
  },
  currentTimeContainer: {
    backgroundColor: '#e8f4fd',
    padding: 20,
    borderRadius: 10,
    marginTop: 30,
    borderLeftWidth: 4,
    borderLeftColor: '#007bff',
  },
  currentTimeLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  currentTime: {
    fontSize: 16,
    color: '#007bff',
    fontWeight: '500',
  },
});

export default HomeScreen;