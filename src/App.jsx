import './App.css'
import { Navigate } from 'react-router'
import { Routes, Route } from "react-router"
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Expenses from './pages/Expenses'
import AddExpense from './pages/AddExpense'
import UpdateExpense from "./pages/UpdateExpense"
import SavedTemplates from "./pages/SavedTemplates"
import UpdateSavedTemplate from "./pages/UpdateSavedTemplate"
import Badges from "./pages/Badges"



function App() {
  // fixed userId for testing
  // const userId = "40H5LOCVJI0";


  return (
    <>
      {/* Define Routes */}
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/login' element={<Login />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/add-expense" element={<AddExpense />} />
        <Route path="/edit-expense/:id" element={<UpdateExpense />} />
        <Route path="/saved-templates" element={<SavedTemplates />} />
        <Route path="/edit-save-template/:id" element={<UpdateSavedTemplate />} />
        <Route path="/badges" element={<Badges />} />
        {/* <Route path="/*" element={<NotFound />} /> */}
      </Routes>
    </>
  )
}

export default App;

// Summary of Test Cases including positive/basic error handling cases https://ellipsus.com/read/nhJiH7eE0pMEzswtVTres/TrackEx-Test-Cases


// 1. Toast tutorial: https://youtu.be/-ol2fideNwU
// 2. Donut Plugins (Text): https://youtu.be/c2mzQKpd_DI
//    Used at: Donut component plugins props (plugins) in DonutChart.jsx
// 3. Child-Parent component Guide: https://dev.to/spukas/moving-arguments-from-child-to-parent-component-in-react-25lp
// 4. Generate hex colours: https://www.paulirish.com/2009/random-hex-color-code-snippets/
//    Used at: getRandomHex() in Dashboard.jsx
// 5. Navigate previous page (-1 to go previous page based web history): https://programmingarehard.com/2025/01/13/maybe-dont-navigate-1.html/
//    Used at: UpdateExpense.jsx in BackButton component
// 6. Use useSearchParams(): https://reactrouter.com/api/hooks/useSearchParams
//    Used at: Every page
