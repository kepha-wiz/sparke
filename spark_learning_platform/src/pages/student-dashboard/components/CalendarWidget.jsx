import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CalendarWidget = ({ events }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const today = new Date();
  const currentMonth = currentDate?.getMonth();
  const currentYear = currentDate?.getFullYear();
  
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
  const firstDayWeekday = firstDayOfMonth?.getDay();
  const daysInMonth = lastDayOfMonth?.getDate();
  
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  const navigateMonth = (direction) => {
    setCurrentDate(new Date(currentYear, currentMonth + direction, 1));
  };
  
  const hasEvent = (day) => {
    return events?.some(event => {
      const eventDate = new Date(event.date);
      return eventDate?.getDate() === day && 
             eventDate?.getMonth() === currentMonth && 
             eventDate?.getFullYear() === currentYear;
    });
  };
  
  const getEventType = (day) => {
    const event = events?.find(event => {
      const eventDate = new Date(event.date);
      return eventDate?.getDate() === day && 
             eventDate?.getMonth() === currentMonth && 
             eventDate?.getFullYear() === currentYear;
    });
    return event?.type || '';
  };
  
  const getEventColor = (type) => {
    switch (type) {
      case 'webinar': return 'bg-primary';
      case 'assignment': return 'bg-warning';
      case 'exam': return 'bg-error';
      case 'deadline': return 'bg-accent';
      default: return 'bg-muted-foreground';
    }
  };
  
  const isToday = (day) => {
    return day === today?.getDate() && 
           currentMonth === today?.getMonth() && 
           currentYear === today?.getFullYear();
  };
  
  const upcomingEvents = events?.filter(event => new Date(event.date) >= today)?.sort((a, b) => new Date(a.date) - new Date(b.date))?.slice(0, 3);

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Calendar</h2>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" iconName="ChevronLeft" onClick={() => navigateMonth(-1)} />
          <Button variant="ghost" size="sm" iconName="ChevronRight" onClick={() => navigateMonth(1)} />
        </div>
      </div>
      <div className="mb-4">
        <h3 className="text-lg font-medium text-foreground text-center">
          {monthNames?.[currentMonth]} {currentYear}
        </h3>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-4">
        {dayNames?.map(day => (
          <div key={day} className="text-center text-xs font-medium text-muted-foreground p-2">
            {day}
          </div>
        ))}
        
        {Array.from({ length: firstDayWeekday }, (_, i) => (
          <div key={`empty-${i}`} className="p-2"></div>
        ))}
        
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const hasEventToday = hasEvent(day);
          const eventType = getEventType(day);
          const isTodayDate = isToday(day);
          
          return (
            <div key={day} className="relative">
              <button
                className={`w-full h-10 text-sm rounded-md transition-colors relative ${
                  isTodayDate 
                    ? 'bg-primary text-white font-medium' 
                    : hasEventToday 
                      ? 'bg-muted text-foreground hover:bg-muted/80' 
                      : 'text-foreground hover:bg-muted'
                }`}
              >
                {day}
                {hasEventToday && !isTodayDate && (
                  <div className={`absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 rounded-full ${getEventColor(eventType)}`}></div>
                )}
              </button>
            </div>
          );
        })}
      </div>
      <div className="space-y-3">
        <h4 className="font-medium text-foreground">Upcoming Events</h4>
        {upcomingEvents?.length > 0 ? (
          <div className="space-y-2">
            {upcomingEvents?.map((event) => (
              <div key={event?.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <div className={`w-3 h-3 rounded-full ${getEventColor(event?.type)}`}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{event?.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(event.date)?.toLocaleDateString()} at {event?.time}
                  </p>
                </div>
                <Icon name="ArrowRight" size={14} className="text-muted-foreground" />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-4">
            <Icon name="Calendar" size={24} className="text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No upcoming events</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CalendarWidget;