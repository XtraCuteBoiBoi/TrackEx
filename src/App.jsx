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
import BadgeUnlockedToast from './components/BadgeUnlockedToast'




function App() {
  const userId = "40H5LOCVJI0";
  // const [userBadges, setUserBadges] = useState([]);
  // const hostUrl = 'http://localhost:5050/'

  // get userBadges
  // useEffect(() => {
  //   const loadUserBadges = async () => {
  //     try {
  //       const res = await fetch(`${hostUrl}userBadges`);
  //       if (!res.ok) throw new Error('Failed to fetch badges');
  //       const data = await res.json();
  //       setUserBadges(data)
  //     } catch (e) {
  //       console.error('Error fetching badges', e);
  //     }
  //   };
  //   loadUserBadges()
  // }, [])

  return (
    <>
      {/* Define Routes */}
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/add-expense" element={<AddExpense userId={userId} />} />
        <Route path="/edit-expense/:id" element={<UpdateExpense userId={userId} />} />
        <Route path="/saved-templates" element={<SavedTemplates />} />
        <Route path="/edit-save-template/:id" element={<UpdateSavedTemplate userId={userId} />} />
        <Route path="/badges" element={<Badges userId={userId} />} />
        {/* <Route path="/*" element={<NotFound />} /> */}
      </Routes>
    </>
  )
}

export default App


// toast tutorial: https://youtu.be/-ol2fideNwU
// 2. Donut Plugins (Text): https://youtu.be/c2mzQKpd_DI
//    Used at: Donut component plugins props (plugins) in DonutChart.jsx
// guide from https://dev.to/spukas/moving-arguments-from-child-to-parent-component-in-react-25lp
// 4. Generate hex colours https://www.paulirish.com/2009/random-hex-color-code-snippets/
//    Used at: getRandomHex() in Dashboard.jsx
// navigate previous page using navigate(-1) https://programmingarehard.com/2025/01/13/maybe-dont-navigate-1.html/
