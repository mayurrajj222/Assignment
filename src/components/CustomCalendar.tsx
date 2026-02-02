import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
} from 'react-native';
import moment from 'moment';
import { RootState } from '../store/store';
import { setSelectedDate, setCurrentMonth } from '../store/slices/dateSlice';
import { useAppDispatch, useAppSelector } from '../hooks/redux';

interface CustomCalendarProps {
  visible: boolean;
  onClose: () => void;
}

const CustomCalendar: React.FC<CustomCalendarProps> = ({ visible, onClose }) => {
  const dispatch = useAppDispatch();
  const { selectedDate, currentMonth } = useAppSelector((state) => state.date);
  const [displayMonth, setDisplayMonth] = useState(moment(currentMonth));

  const generateCalendarDays = (month: moment.Moment) => {
    const startOfMonth = month.clone().startOf('month');
    const endOfMonth = month.clone().endOf('month');
    const startOfWeek = startOfMonth.clone().startOf('week');
    const endOfWeek = endOfMonth.clone().endOf('week');

    const days = [];
    const current = startOfWeek.clone();

    while (current.isSameOrBefore(endOfWeek)) {
      days.push(current.clone());
      current.add(1, 'day');
    }

    return days;
  };

  const generateSixMonthsCalendar = () => {
    const months = [];
    const startMonth = moment().subtract(1, 'month');
    
    for (let i = 0; i < 6; i++) {
      months.push(startMonth.clone().add(i, 'month'));
    }
    
    return months;
  };

  const handleDateSelect = (date: moment.Moment) => {
    dispatch(setSelectedDate(date.format('YYYY-MM-DD')));
    onClose();
  };

  const handleMonthChange = (direction: 'prev' | 'next') => {
    const newMonth = displayMonth.clone().add(direction === 'next' ? 1 : -1, 'month');
    setDisplayMonth(newMonth);
    dispatch(setCurrentMonth(newMonth.format('YYYY-MM')));
  };

  const renderCalendarMonth = (month: moment.Moment) => {
    const days = generateCalendarDays(month);
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
      <View key={month.format('YYYY-MM')} style={styles.monthContainer}>
        <Text style={styles.monthTitle}>{month.format('MMMM YYYY')}</Text>
        
        <View style={styles.weekDaysContainer}>
          {weekDays.map((day) => (
            <Text key={day} style={styles.weekDayText}>
              {day}
            </Text>
          ))}
        </View>

        <View style={styles.daysContainer}>
          {days.map((day, index) => {
            const isCurrentMonth = day.isSame(month, 'month');
            const isSelected = day.format('YYYY-MM-DD') === selectedDate;
            const isToday = day.isSame(moment(), 'day');

            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.dayButton,
                  !isCurrentMonth && styles.dayButtonInactive,
                  isSelected && styles.dayButtonSelected,
                  isToday && styles.dayButtonToday,
                ]}
                onPress={() => handleDateSelect(day)}
                disabled={!isCurrentMonth}
              >
                <Text
                  style={[
                    styles.dayText,
                    !isCurrentMonth && styles.dayTextInactive,
                    isSelected && styles.dayTextSelected,
                    isToday && styles.dayTextToday,
                  ]}
                >
                  {day.format('D')}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => handleMonthChange('prev')}>
            <Text style={styles.navButton}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Select Date</Text>
          <TouchableOpacity onPress={() => handleMonthChange('next')}>
            <Text style={styles.navButton}>›</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollView}>
          {generateSixMonthsCalendar().map((month) => renderCalendarMonth(month))}
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  navButton: {
    fontSize: 24,
    color: '#007bff',
    fontWeight: 'bold',
    padding: 10,
  },
  scrollView: {
    flex: 1,
  },
  monthContainer: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 15,
    color: '#333',
  },
  weekDaysContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  weekDayText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    width: 40,
    textAlign: 'center',
  },
  daysContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  dayButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 2,
    borderRadius: 20,
  },
  dayButtonInactive: {
    opacity: 0.3,
  },
  dayButtonSelected: {
    backgroundColor: '#007bff',
  },
  dayButtonToday: {
    borderWidth: 2,
    borderColor: '#007bff',
  },
  dayText: {
    fontSize: 16,
    color: '#333',
  },
  dayTextInactive: {
    color: '#ccc',
  },
  dayTextSelected: {
    color: '#fff',
    fontWeight: 'bold',
  },
  dayTextToday: {
    color: '#007bff',
    fontWeight: 'bold',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  closeButton: {
    backgroundColor: '#007bff',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CustomCalendar;