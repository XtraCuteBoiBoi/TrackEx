import './App.css'

import { Routes, Route } from "react-router"
import Dashboard from './pages/Dashboard'
import Expenses from './pages/Expenses'
import AddExpense from './pages/AddExpense'
import EditExpense from "./pages/EditExpense"
import SavedTemplates from "./pages/SavedTemplates"
import UpdateSavedTemplate from "./pages/UpdateSavedTemplates"




function App() {

  return (
    <>
      {/* Define Routes */}
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/add-expense" element={<AddExpense />} />
        <Route path="/edit-expense" element={<EditExpense />} />
        <Route path="/saved-templates" element={<SavedTemplates />} />
        <Route path="/edit-save-template" element={<UpdateSavedTemplate />} />
        {/* <Route path="/badges" element={<Badges/>} /> */}
      </Routes>
    </>
  )
}

export default App
