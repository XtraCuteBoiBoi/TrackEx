import './App.css'
import { useState, useEffect } from 'react'

import { Routes, Route } from "react-router"
import Dashboard from './pages/Dashboard'
import Expenses from './pages/Expenses'
import AddExpense from './pages/AddExpense'
import UpdateExpense from "./pages/UpdateExpense"
import SavedTemplates from "./pages/SavedTemplates"
import UpdateSavedTemplate from "./pages/UpdateSavedTemplate"
import Badges from "./pages/Badges"




function App() {
  const [userBadges, setUserBadges] = useState([]);

  useEffect(() => {
    const loadUserBadges = async () => {
      try {
        const res = await fetch('http://localhost:5050/userBadges');
        if (!res.ok) throw new Error('Failed to fetch badges');
        const data = await res.json();
        setUserBadges(data)
      } catch (e) {
        console.error('Error fetching badges');
      }
    };
    loadUserBadges()
  }, [])

  return (
    <>
      {/* Define Routes */}
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/add-expense" element={<AddExpense userBadges={userBadges} />} />
        <Route path="/edit-expense/:id" element={<UpdateExpense />} />
        <Route path="/saved-templates" element={<SavedTemplates />} />
        <Route path="/edit-save-template/:id" element={<UpdateSavedTemplate />} />
        <Route path="/badges" element={<Badges />} />
      </Routes>
    </>
  )
}

export default App
