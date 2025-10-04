export const getWeekRange = (date: Date): { startDate: string; endDate: string; weekLabel: string } => {
  const dayOfWeek = date.getDay();
  const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  
  const monday = new Date(date);
  monday.setDate(monday.getDate() + mondayOffset);
  
  const sunday = new Date(monday);
  sunday.setDate(sunday.getDate() + 6);
  
  const startDate = monday.toISOString().split('T')[0];
  const endDate = sunday.toISOString().split('T')[0];
  
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const startMonth = monthNames[monday.getMonth()];
  const endMonth = monthNames[sunday.getMonth()];
  
  const startDay = monday.getDate();
  const endDay = sunday.getDate();
  
  const weekLabel = startMonth === endMonth 
    ? `${startMonth} ${startDay} - ${endDay}`
    : `${startMonth} ${startDay} - ${endMonth} ${endDay}`;
  
  return { startDate, endDate, weekLabel };
};

export const getCurrentHourTime = (): string => {
  const now = new Date();
  return `${now.getHours().toString().padStart(2, '0')}:00:00`;
};

export const getNextHourTime = (): string => {
  const now = new Date();
  const nextHour = (now.getHours() + 1) % 24;
  return `${nextHour.toString().padStart(2, '0')}:00:00`;
};

export const formatTime = (time: string): string => {
  const timeWithoutSeconds = time.substring(0, 5);
  return `${timeWithoutSeconds}:00`;
};

export const formatDate = (date: string): string => {
  const dateObj = new Date(date);
  return dateObj.toISOString().split('T')[0];
};
