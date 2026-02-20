import { useState, useEffect } from 'react'

export default function App() {
  const [habits, setHabits] = useState([])
  const [newHabit, setNewHabit] = useState('')
  const [darkMode, setDarkMode] = useState(false)

  // Load habits and dark mode preference from localStorage
  useEffect(() => {
    const savedHabits = localStorage.getItem('habits')
    const savedDarkMode = localStorage.getItem('darkMode')
    
    if (savedHabits) {
      setHabits(JSON.parse(savedHabits))
    }
    
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode))
    }
  }, [])

  // Save habits to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits))
  }, [habits])

  // Save dark mode preference and update document
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
    if (darkMode) {
      document.documentElement.classList.add('dark')
      document.body.style.backgroundColor = '#0f172a'
    } else {
      document.documentElement.classList.remove('dark')
      document.body.style.backgroundColor = '#f8fafc'
    }
  }, [darkMode])

  const addHabit = () => {
    if (newHabit.trim() === '') return
    
    const habit = {
      id: Date.now(),
      name: newHabit,
      streak: 0
    }
    
    setHabits([...habits, habit])
    setNewHabit('')
  }

  const incrementStreak = (id) => {
    setHabits(habits.map(habit => 
      habit.id === id ? { ...habit, streak: habit.streak + 1 } : habit
    ))
  }

  const resetStreak = (id) => {
    setHabits(habits.map(habit => 
      habit.id === id ? { ...habit, streak: 0 } : habit
    ))
  }

  const deleteHabit = (id) => {
    setHabits(habits.filter(habit => habit.id !== id))
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addHabit()
    }
  }

  return (
    <div className={`min-h-screen transition-all duration-300 ${darkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className={`text-4xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Habit Hero 🦸
          </h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`text-3xl p-3 rounded-full transition-all hover:scale-105 ${
              darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-gray-100 shadow-md'
            }`}
            aria-label="Toggle dark mode"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>

        {/* Input Section */}
        <div className={`rounded-3xl p-6 mb-8 shadow-lg transition-all ${
          darkMode ? 'bg-slate-800' : 'bg-white'
        }`}>
          <div className="flex gap-3">
            <input
              type="text"
              value={newHabit}
              onChange={(e) => setNewHabit(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter a new habit..."
              className={`flex-1 px-4 py-3 rounded-2xl outline-none transition-all ${
                darkMode 
                  ? 'bg-slate-700 text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500' 
                  : 'bg-slate-100 text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-400'
              }`}
            />
            <button
              onClick={addHabit}
              className={`px-6 py-3 rounded-2xl font-semibold transition-all hover:scale-105 ${
                darkMode 
                  ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                  : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}
            >
              ➕ Add
            </button>
          </div>
        </div>

        {/* Habits List */}
        <div className="space-y-4">
          {habits.length === 0 ? (
            <div className={`text-center py-12 rounded-3xl ${
              darkMode ? 'bg-slate-800 text-slate-400' : 'bg-white text-slate-500'
            }`}>
              <p className="text-xl">No habits yet. Start building your streak! 🚀</p>
            </div>
          ) : (
            habits.map(habit => (
              <div
                key={habit.id}
                className={`rounded-3xl p-6 shadow-lg transition-all hover:shadow-xl ${
                  darkMode ? 'bg-slate-800' : 'bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className={`text-xl font-semibold mb-2 ${
                      darkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {habit.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">🔥</span>
                      <span className={`text-lg font-bold ${
                        darkMode ? 'text-orange-400' : 'text-orange-500'
                      }`}>
                        {habit.streak} day{habit.streak !== 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => incrementStreak(habit.id)}
                      className={`p-3 rounded-2xl transition-all hover:scale-105 ${
                        darkMode 
                          ? 'bg-orange-600 hover:bg-orange-700 text-white' 
                          : 'bg-orange-500 hover:bg-orange-600 text-white'
                      }`}
                      title="Increment streak"
                    >
                      🔥
                    </button>
                    <button
                      onClick={() => resetStreak(habit.id)}
                      className={`px-4 py-3 rounded-2xl transition-all hover:scale-105 font-medium ${
                        darkMode 
                          ? 'bg-slate-700 hover:bg-slate-600 text-slate-300' 
                          : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
                      }`}
                      title="Reset streak"
                    >
                      Reset
                    </button>
                    <button
                      onClick={() => deleteHabit(habit.id)}
                      className={`p-3 rounded-2xl transition-all hover:scale-105 ${
                        darkMode 
                          ? 'bg-red-600 hover:bg-red-700 text-white' 
                          : 'bg-red-500 hover:bg-red-600 text-white'
                      }`}
                      title="Delete habit"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className={`mt-12 text-center ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
          <p>Build better habits, one day at a time ✨</p>
        </div>
      </div>
    </div>
  )
}