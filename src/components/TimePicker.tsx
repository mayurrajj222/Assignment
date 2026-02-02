import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
} from 'react-native';
import moment from 'moment';
import { RootState } from '../store/store';
import { setSelectedTime } from '../store/slices/dateSlice';
import { useAppDispatch, useAppSelector } from '../hooks/redux';

interface TimePickerProps {
  visible: boolean;
  onClose: () => void;
}

const TimePicker: React.FC<TimePickerProps> = ({ visible, onClose }) => {
  const dispatch = useAppDispatch();
  const { selectedTime } = useAppSelector((state) => state.date);
  const [tempHour, setTempHour] = useState(moment(selectedTime, 'HH:mm').hour());
  const [tempMinute, setTempMinute] = useState(moment(selectedTime, 'HH:mm').minute());

  const hours = Array.from({ length: 24 }, (_, i) => i);
  const minutes = Array.from({ length: 60 }, (_, i) => i);

  const handleConfirm = () => {
    const timeString = moment().hour(tempHour).minute(tempMinute).format('HH:mm');
    dispatch(setSelectedTime(timeString));
    onClose();
  };

  const renderTimeColumn = (
    items: number[],
    selectedValue: number,
    onSelect: (value: number) => void,
    formatValue: (value: number) => string = (v) => v.toString().padStart(2, '0')
  ) => (
    <ScrollView style={styles.timeColumn} showsVerticalScrollIndicator={false}>
      {items.map((item) => (
        <TouchableOpacity
          key={item}
          style={[
            styles.timeItem,
            selectedValue === item && styles.timeItemSelected,
          ]}
          onPress={() => onSelect(item)}
        >
          <Text
            style={[
              styles.timeText,
              selectedValue === item && styles.timeTextSelected,
            ]}
          >
            {formatValue(item)}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Select Time</Text>
          </View>

          <View style={styles.timePickerContainer}>
            <View style={styles.timeColumnContainer}>
              <Text style={styles.columnLabel}>Hour</Text>
              {renderTimeColumn(hours, tempHour, setTempHour)}
            </View>

            <Text style={styles.timeSeparator}>:</Text>

            <View style={styles.timeColumnContainer}>
              <Text style={styles.columnLabel}>Minute</Text>
              {renderTimeColumn(minutes, tempMinute, setTempMinute)}
            </View>
          </View>

          <View style={styles.footer}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
              <Text style={styles.confirmButtonText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: '#fff',
    borderRadius: 10,
    width: '80%',
    maxHeight: '70%',
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  timePickerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    height: 200,
  },
  timeColumnContainer: {
    flex: 1,
    alignItems: 'center',
  },
  columnLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  timeColumn: {
    height: 150,
    width: 60,
  },
  timeItem: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    marginVertical: 2,
  },
  timeItemSelected: {
    backgroundColor: '#007bff',
  },
  timeText: {
    fontSize: 18,
    color: '#333',
  },
  timeTextSelected: {
    color: '#fff',
    fontWeight: 'bold',
  },
  timeSeparator: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginHorizontal: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  cancelButton: {
    flex: 1,
    marginRight: 10,
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#666',
  },
  confirmButton: {
    flex: 1,
    marginLeft: 10,
    padding: 15,
    borderRadius: 8,
    backgroundColor: '#007bff',
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
});

export default TimePicker;