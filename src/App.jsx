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
  const userId = "40H5LOCVJI0";
  const [userBadges, setUserBadges] = useState([]);
  const hostUrl = 'http://localhost:5050/'

  // get userBadges
  useEffect(() => {
    const loadUserBadges = async () => {
      try {
        const res = await fetch(`${hostUrl}userBadges`);
        if (!res.ok) throw new Error('Failed to fetch badges');
        const data = await res.json();
        setUserBadges(data)
      } catch (e) {
        console.error('Error fetching badges', e);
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
        <Route path="/add-expense" element={<AddExpense userBadges={userBadges} userId={userId} />} />
        <Route path="/edit-expense/:id" element={<UpdateExpense userId={userId} />} />
        <Route path="/saved-templates" element={<SavedTemplates />} />
        <Route path="/edit-save-template/:id" element={<UpdateSavedTemplate />} />
        <Route path="/badges" element={<Badges userId={userId} />} />
      </Routes>
    </>
  )
}

export default App
