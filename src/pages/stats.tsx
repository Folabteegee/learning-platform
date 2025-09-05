"use client";

import { useState } from "react";
import { 
  BarChart3, TrendingUp, Target, Award, Calendar, Clock, 
  BookOpen, X, Star, Zap, ChevronLeft, Home
} from "lucide-react";
import { useRouter } from "next/navigation";
import RootLayout from "@/app/layout";

export default function Stats() {
  const [timeRange, setTimeRange] = useState("monthly");
  const [selectedBadge, setSelectedBadge] = useState(null);
  const router = useRouter();

  // Sample user data
  const userStats = {
    level: 5,
    xp: 750,
    nextLevelXp: 1000,
    progressPercentage: 75,
    daysActive: 15,
    currentStreak: 5,
    longestStreak: 8,
    totalQuizzes: 24,
    correctAnswers: 168,
    totalQuestions: 210,
    accuracy: 80,
    totalStudyTime: 1250, // in minutes
    averageDailyStudy: 45,
  };

  // Category performance data
  const categoryPerformance = [
    { name: "Microbiology", correct: 42, total: 50, percentage: 84, trend: "up" },
    { name: "Botany", correct: 38, total: 50, percentage: 76, trend: "up" },
    { name: "Physics", correct: 35, total: 50, percentage: 70, trend: "down" },
    { name: "Arts", correct: 28, total: 40, percentage: 70, trend: "same" },
    { name: "Mathematics", correct: 15, total: 20, percentage: 75, trend: "up" },
  ];

  // Badges data
  const badges = [
    { id: 1, name: "Quick Learner", earned: true, date: "2024-01-15", description: "Complete 5 quizzes in one day" },
    { id: 2, name: "Science Whiz", earned: true, date: "2024-02-03", description: "Score 90%+ on any science quiz" },
    { id: 3, name: "Streak Master", earned: false, description: "Maintain a 7-day learning streak" },
    { id: 4, name: "Early Bird", earned: true, date: "2024-01-20", description: "Study before 8 AM for 5 days" },
    { id: 5, name: "Weekend Warrior", earned: false, description: "Complete 3 quizzes on a weekend" },
    { id: 6, name: "Perfectionist", earned: true, date: "2024-02-10", description: "Score 100% on any quiz" },
  ];

  // Study activity data
  const studyActivity = [
    { day: "Mon", minutes: 60 },
    { day: "Tue", minutes: 45 },
    { day: "Wed", minutes: 90 },
    { day: "Thu", minutes: 30 },
    { day: "Fri", minutes: 75 },
    { day: "Sat", minutes: 120 },
    { day: "Sun", minutes: 40 },
  ];

  // Find the maximum value for scaling the chart
  const maxStudyTime = Math.max(...studyActivity.map(activity => activity.minutes));

  return (
    <RootLayout>
      
      <div className="min-h-screen lg:mr-30 p-4 sm:p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header with back button */}
          <header className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => router.back()}
                className="p-2 rounded-full bg-white/20 shadow-sm hover:bg-white/30 transition backdrop-blur-sm"
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
                  <BarChart3 className="text-blue-500" />
                  Learning Statistics
                </h1>
                <p className="text-blue-100 mt-1 text-sm">Track your progress and performance over time</p>
              </div>
            </div>
          </header>

          {/* Time Range Selector */}
          <div className="flex gap-2 mb-8 bg-white/20 backdrop-blur-sm rounded-xl p-1 w-fit shadow-sm">
            {["weekly", "monthly", "alltime"].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition ${
                  timeRange === range 
                    ? 'bg-white text-blue-800' 
                    : 'text-white hover:bg-white/20'
                }`}
              >
                {range}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Level Progress Card */}
            <div className="bg-white/20 backdrop-blur-sm   rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <TrendingUp className="text-green-600" />
                Level Progress
              </h2>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-3xl font-bold text-white">Level {userStats.level}</span>
                  <p className="text-white text-sm">{userStats.xp} / {userStats.nextLevelXp} XP</p>
                </div>
                <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  {userStats.progressPercentage}%
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-700" 
                  style={{ width: `${userStats.progressPercentage}%` }}
                ></div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-600">Days Active</p>
                  <p className="text-xl font-bold text-gray-800">{userStats.daysActive}</p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-600">Current Streak</p>
                  <p className="text-xl font-bold text-gray-800 flex items-center gap-1">
                    {userStats.currentStreak} 
                    <Zap className="w-4 h-4 text-yellow-500 fill-yellow-400" />
                  </p>
                </div>
              </div>
            </div>

            {/* Accuracy Card */}
            <div className="bg-white/20 backdrop-blur-sm  rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Target className="text-green-600" />
                Accuracy
              </h2>
              <div className="flex items-center justify-center mb-4">
                <div className="relative w-40 h-40">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    {/* Background circle */}
                    <circle
                      className="text-gray-200 stroke-current"
                      strokeWidth="10"
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                    />
                    {/* Progress circle */}
                    <circle
                      className="text-green-500  stroke-current"
                      strokeWidth="10"
                      strokeLinecap="round"
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 - (251.2 * userStats.accuracy) / 100}
                      transform="rotate(-90 50 50)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <span className="text-3xl font-bold text-white">{userStats.accuracy}%</span>
                      <p className="text-xs text-white">Correct</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center text-white text-sm">
                {userStats.correctAnswers} out of {userStats.totalQuestions} questions
              </div>
            </div>

            {/* Study Time Card */}
            <div className="bg-white/20 backdrop-blur-sm  rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Clock className="text-purple-600" />
                Study Time
              </h2>
              <div className="mb-6 text-center">
                <span className="text-3xl font-bold text-white">
                  {Math.floor(userStats.totalStudyTime / 60)}h {userStats.totalStudyTime % 60}m
                </span>
                <p className="text-white text-sm">Total study time</p>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">Daily average: {userStats.averageDailyStudy} minutes</p>
                
                {/* Study time chart */}
                <div className="flex items-end justify-between h-32 mt-4">
                  {studyActivity.map((activity, index) => (
                    <div key={index} className="flex flex-col items-center">
                      <div className="text-xs text-gray-600 mb-1">{activity.day}</div>
                      <div
                        className="w-6 sm:w-8 rounded-t-lg bg-purple-500 transition-all duration-500 hover:bg-purple-600"
                        style={{ height: `${(activity.minutes / maxStudyTime) * 80}px` }}
                        title={`${activity.minutes} minutes`}
                      ></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Category Performance */}
            <div className="bg-white/20 backdrop-blur-sm  rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <BookOpen className="text-indigo-600" />
                Category Performance
              </h2>
              <div className="space-y-4">
                {categoryPerformance.map((category, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-xl">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-800">{category.name}</span>
                      <span className="font-bold text-gray-800">{category.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          category.percentage >= 80 ? 'bg-green-500' : 
                          category.percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${category.percentage}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-600 mt-1">
                      <span>{category.correct} correct</span>
                      <span>{category.total} questions</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Badges & Achievements */}
            <div className="bg-white/20 backdrop-blur-sm  rounded-2xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Award className="text-yellow-600" />
                Badges & Achievements
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {badges.map((badge) => (
                  <div 
                    key={badge.id}
                    onClick={() => setSelectedBadge(badge)}
                    className={`flex flex-col items-center p-3 rounded-xl cursor-pointer transition ${
                      badge.earned ? 'bg-yellow-50 hover:bg-yellow-100' : 'bg-gray-100 opacity-50'
                    }`}
                  >
                    <div className={`p-2 rounded-full mb-2 ${badge.earned ? 'bg-yellow-100' : 'bg-gray-200'}`}>
                      <Award className={`w-6 h-6 ${badge.earned ? 'text-yellow-600 fill-yellow-400' : 'text-gray-400'}`} />
                    </div>
                    <span className="text-sm font-medium text-center">{badge.name}</span>
                    {badge.earned && (
                      <span className="text-xs text-gray-500 mt-1">Earned</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white/20 backdrop-blur-sm  rounded-2xl p-6 shadow-lg mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Calendar className="text-red-600" />
              Recent Activity
            </h2>
            <div className="space-y-4">
              {[
                { action: "Completed", what: "Microbiology Quiz", result: "Score: 90%", time: "2 hours ago", xp: "+50 XP" },
                { action: "Earned", what: "Science Whiz Badge", result: "", time: "Yesterday", xp: "+100 XP" },
                { action: "Completed", what: "Botany Flashcards", result: "20/25 correct", time: "2 days ago", xp: "+30 XP" },
                { action: "Reached", what: "Level 5", result: "", time: "3 days ago", xp: "+200 XP" },
              ].map((activity, index) => (
                <div key={index} className="flex items-start gap-4 p-4 border-b border-gray-100 last:border-0">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <Star className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">
                      <span className="text-blue-600">{activity.action}</span> {activity.what}
                    </p>
                    {activity.result && <p className="text-sm text-gray-600">{activity.result}</p>}
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                  <div className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                    {activity.xp}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Badge Detail Modal */}
        {selectedBadge && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg">Badge Details</h3>
                <button onClick={() => setSelectedBadge(null)} className="text-gray-500 hover:text-gray-700">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex flex-col items-center text-center py-4">
                <div className={`p-4 rounded-full mb-4 ${selectedBadge.earned ? 'bg-yellow-100' : 'bg-gray-200'}`}>
                  <Award className={`w-12 h-12 ${selectedBadge.earned ? 'text-yellow-600 fill-yellow-400' : 'text-gray-400'}`} />
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">{selectedBadge.name}</h4>
                <p className="text-gray-600 mb-4">{selectedBadge.description}</p>
                
                {selectedBadge.earned ? (
                  <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg">
                    <p className="font-medium">Earned on {selectedBadge.date}</p>
                  </div>
                ) : (
                  <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg">
                    <p className="font-medium">Keep learning to unlock this badge!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </RootLayout>
  );
}