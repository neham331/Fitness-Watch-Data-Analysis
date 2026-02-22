import React from 'react';

type TimeOfDay = 'all' | 'morning' | 'afternoon' | 'evening';

interface TimeFilterProps {
  selectedTime: TimeOfDay;
  onTimeChange: (time: TimeOfDay) => void;
  darkMode: boolean;
}

const TimeFilter: React.FC<TimeFilterProps> = ({ selectedTime, onTimeChange, darkMode }) => {
  return (
    <div className="flex space-x-4 mb-6">
      <button
        onClick={() => onTimeChange('all')}
        className={`px-4 py-2 rounded-lg transition-colors ${
          selectedTime === 'all'
            ? 'bg-blue-500 text-white'
            : darkMode
              ? 'bg-gray-700 text-gray-200 hover:bg-gray-600'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
        }`}
      >
        All Day
      </button>
      <button
        onClick={() => onTimeChange('morning')}
        className={`px-4 py-2 rounded-lg transition-colors ${
          selectedTime === 'morning'
            ? 'bg-blue-500 text-white'
            : darkMode
              ? 'bg-gray-700 text-gray-200 hover:bg-gray-600'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
        }`}
      >
        Morning (6AM-12PM)
      </button>
      <button
        onClick={() => onTimeChange('afternoon')}
        className={`px-4 py-2 rounded-lg transition-colors ${
          selectedTime === 'afternoon'
            ? 'bg-blue-500 text-white'
            : darkMode
              ? 'bg-gray-700 text-gray-200 hover:bg-gray-600'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
        }`}
      >
        Afternoon (12PM-6PM)
      </button>
      <button
        onClick={() => onTimeChange('evening')}
        className={`px-4 py-2 rounded-lg transition-colors ${
          selectedTime === 'evening'
            ? 'bg-blue-500 text-white'
            : darkMode
              ? 'bg-gray-700 text-gray-200 hover:bg-gray-600'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
        }`}
      >
        Evening (6PM-12AM)
      </button>
    </div>
  );
};

export default TimeFilter;