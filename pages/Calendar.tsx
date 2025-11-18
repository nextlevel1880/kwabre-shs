
import React from 'react';

const Calendar: React.FC = () => {
  const today = new Date();
  const month = today.getMonth();
  const year = today.getFullYear();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const blanks = Array(firstDayOfMonth).fill(null);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const MOCK_EVENTS = {
    7: { title: 'Mid-Term Exams Begin', color: 'bg-red-500' },
    15: { title: 'Founder\'s Day', color: 'bg-kwass-gold-500' },
    25: { title: 'Inter-House Sports', color: 'bg-green-500' },
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {today.toLocaleString('default', { month: 'long' })} {year}
          </h2>
          <button className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-kwass-blue-600 hover:bg-kwass-blue-700">
            Add Event
          </button>
        </div>
        
        <div className="grid grid-cols-7 gap-1 text-center font-semibold text-gray-600 dark:text-gray-400 mb-2">
          <div>Sun</div>
          <div>Mon</div>
          <div>Tue</div>
          <div>Wed</div>
          <div>Thu</div>
          <div>Fri</div>
          <div>Sat</div>
        </div>
        
        <div className="grid grid-cols-7 gap-2">
          {blanks.map((_, index) => (
            <div key={`blank-${index}`} className="border border-gray-200 dark:border-gray-700 rounded-md h-24"></div>
          ))}
          {days.map((day) => {
            const isToday = day === today.getDate();
            const event = MOCK_EVENTS[day as keyof typeof MOCK_EVENTS];
            return (
              <div key={day} className="border border-gray-200 dark:border-gray-700 rounded-md h-24 p-2 flex flex-col">
                <div className={`font-bold ${isToday ? 'bg-kwass-blue-600 text-white rounded-full w-7 h-7 flex items-center justify-center' : 'text-gray-800 dark:text-gray-200'}`}>
                  {day}
                </div>
                {event && (
                  <div className={`mt-1 text-xs text-white p-1 rounded-md ${event.color} overflow-hidden text-ellipsis whitespace-nowrap`}>
                    {event.title}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Calendar;
