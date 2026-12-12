import './App.css'

import { Routes, Route } from "react-router"
import Dashboard from './pages/Dashboard'
import Expenses from './pages/Expenses'
import AddExpense from './pages/AddExpense'
import UpdateExpense from "./pages/UpdateExpense"
import SavedTemplates from "./pages/SavedTemplates"
import UpdateSavedTemplate from "./pages/UpdateSavedTemplates"
import Badges from "./pages/Badges"




function App() {

  return (
    <>
      {/* Define Routes */}
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/add-expense" element={<AddExpense />} />
        <Route path="/edit-expense/:id" element={<UpdateExpense />} />
        <Route path="/saved-templates" element={<SavedTemplates />} />
        <Route path="/edit-save-template/:id" element={<UpdateSavedTemplate />} />
        <Route path="/badges" element={<Badges />} />
      </Routes>
    </>
  )
}

export default App
