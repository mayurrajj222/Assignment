import moment from 'moment';

export const formatDate = (date: string, format: string = 'YYYY-MM-DD'): string => {
  return moment(date).format(format);
};

export const formatTime = (time: string, format: string = 'HH:mm'): string => {
  return moment(time, 'HH:mm').format(format);
};

export const formatDateTime = (date: string, time: string): string => {
  const dateTime = moment(`${date} ${time}`, 'YYYY-MM-DD HH:mm');
  return dateTime.format('dddd, MMMM Do YYYY [at] h:mm A');
};

export const getCurrentDateTime = (): string => {
  return moment().format('dddd, MMMM Do YYYY [at] h:mm:ss A');
};

export const isValidDate = (date: string): boolean => {
  return moment(date).isValid();
};

export const isValidTime = (time: string): boolean => {
  return moment(time, 'HH:mm', true).isValid();
};