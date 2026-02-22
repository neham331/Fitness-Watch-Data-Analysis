import React, { useState } from 'react';
import { Activity, Heart, Footprints, Flame, Moon, Timer, BarChart2, Sun } from 'lucide-react';
import { mockFitnessData, aggregateDailyData, filterDataByTimeOfDay, calculateActivityDistribution } from './data/mockData';
import DashboardCard from './components/DashboardCard';
import ActivityChart from './components/ActivityChart';
import BarChart from './components/BarChart';
import PieChart from './components/PieChart';
import TimeFilter from './components/TimeFilter';
import DataAnalysis from './components/DataAnalysis';

function App() {
  const [selectedTime, setSelectedTime] = useState<'all' | 'morning' | 'afternoon' | 'evening'>('all');
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  
  const filteredData = filterDataByTimeOfDay(mockFitnessData, selectedTime);
  const dailyData = aggregateDailyData(filteredData);
  const activityDistribution = calculateActivityDistribution(filteredData);
  
  const latestDay = dailyData[dailyData.length - 1];
  const previousDay = dailyData[dailyData.length - 2];

  const calculateTrend = (current: number, previous: number) => {
    return Math.round(((current - previous) / previous) * 100);
  };

  const activityColors = ['#22C55E', '#3B82F6', '#8B5CF6'];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Dark Mode Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className={`fixed top-4 right-4 p-2 rounded-full transition-all duration-300 ${
          darkMode 
            ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600 hover:text-yellow-300' 
            : 'bg-gray-200 text-gray-600 hover:bg-gray-300 hover:text-gray-800'
        }`}
        title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
      </button>

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Fitness Analytics Dashboard
            </h1>
            <p className={`mt-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Track your daily fitness and health metrics
            </p>
          </div>
          <button
            onClick={() => setShowAnalysis(!showAnalysis)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              darkMode
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            <BarChart2 className="w-5 h-5" />
            {showAnalysis ? 'Hide Analysis' : 'Show Analysis'}
          </button>
        </div>

        <TimeFilter selectedTime={selectedTime} onTimeChange={setSelectedTime} darkMode={darkMode} />

        {showAnalysis ? (
          <DataAnalysis data={filteredData} darkMode={darkMode} />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <DashboardCard
                title="Steps"
                value={latestDay.totalSteps.toLocaleString()}
                icon={Footprints}
                trend={calculateTrend(latestDay.totalSteps, previousDay.totalSteps)}
                color="bg-blue-500"
                darkMode={darkMode}
              />
              <DashboardCard
                title="Average Heart Rate"
                value={`${latestDay.avgHeartRate} bpm`}
                icon={Heart}
                trend={calculateTrend(latestDay.avgHeartRate, previousDay.avgHeartRate)}
                color="bg-red-500"
                darkMode={darkMode}
              />
              <DashboardCard
                title="Calories Burned"
                value={latestDay.totalCalories.toLocaleString()}
                icon={Flame}
                trend={calculateTrend(latestDay.totalCalories, previousDay.totalCalories)}
                color="bg-orange-500"
                darkMode={darkMode}
              />
              <DashboardCard
                title="Distance (km)"
                value={latestDay.totalDistance.toFixed(1)}
                icon={Activity}
                trend={calculateTrend(latestDay.totalDistance, previousDay.totalDistance)}
                color="bg-green-500"
                darkMode={darkMode}
              />
              <DashboardCard
                title="Sleep Hours"
                value={latestDay.sleepHours.toFixed(1)}
                icon={Moon}
                trend={calculateTrend(latestDay.sleepHours, previousDay.sleepHours)}
                color="bg-purple-500"
                darkMode={darkMode}
              />
              <DashboardCard
                title="Active Minutes"
                value={latestDay.activeMinutes}
                icon={Timer}
                trend={calculateTrend(latestDay.activeMinutes, previousDay.activeMinutes)}
                color="bg-indigo-500"
                darkMode={darkMode}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <ActivityChart
                data={dailyData}
                dataKey="totalSteps"
                color="#3B82F6"
                title="Steps Trend"
                darkMode={darkMode}
              />
              <BarChart
                data={dailyData}
                dataKey="totalCalories"
                color="#F97316"
                title="Daily Calories Burned"
                darkMode={darkMode}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <PieChart
                data={activityDistribution}
                colors={activityColors}
                title="Activity Intensity Distribution"
                darkMode={darkMode}
              />
              <BarChart
                data={dailyData}
                dataKey="activeMinutes"
                color="#6366F1"
                title="Daily Active Minutes"
                darkMode={darkMode}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;