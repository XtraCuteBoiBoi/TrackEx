import './App.css'
import SideBar from './components/SideBar'
import MainContent from './components/MainContent'
import {Routes, Route} from "react-router"
import AddExpense from './pages/AddExpense'



function App() {

  return (
    <>
    <div className='page-content'>
      {/* <SideBar /> */}
      <SideBar />
      {/* main content */}
      <MainContent />
    </div>

    {/* Define Routes */}
    <Routes>
      <Route path='/' element={<Dashboard/>} />
      <Route path='/add-expense' element={<AddExpense/>} />
      <Route path='/edit-expense' element={<EditExpense/>} />
    </Routes>
    </>
  )
}

export default App
