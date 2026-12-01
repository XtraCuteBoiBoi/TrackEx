import SideBarNavButton from "./SideBarNavButton";
import image from "../assets/images.png"
import './SideBar.css'
import { NavLink } from "react-router";

const SideBar = () => {
    return(
        <nav className='sidebar-container'>
            {/* logo */}
            <div className="logo-container">
                <img src={image} alt="images"/>
            </div>
            {/* sidebar nav buttons */}
            <div className="nav-container">
                {/* dashboard page */}
                <NavLink to='/'>
                    <SideBarNavButton title={'Dashboard'} />
                </NavLink>
                {/* my expense page */}
                <NavLink to='/myExpenses'>
                    <SideBarNavButton title={'My Expenses'} />
                </NavLink>
                {/* saved template page */}
                <NavLink to='/savedTemplates'>
                    <SideBarNavButton title={'Saved Templates'} />
                </NavLink>
                {/* badges page */}
                <NavLink to='/badges'>
                    <SideBarNavButton title={'Badges'} />
                </NavLink>
            </div>
        </nav>
    );
};

export default SideBar;