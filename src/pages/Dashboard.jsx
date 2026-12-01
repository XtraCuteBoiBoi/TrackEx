import { NavLink } from "react-router";
import SideBar from '../components/SideBar'
import MainContent from '../components/MainContent'


const Dashboard = () => {
    return(
        <div className='page-content'>
            {/* <SideBar /> */}
            <SideBar />
            {/* main content */}
            <MainContent />
        </div>
    )
    
};
export default Dashboard;