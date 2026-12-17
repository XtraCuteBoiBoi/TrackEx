import SideBarNavButton from "./SideBarNavButton";
import image from "../assets/logo.png"
import './SideBar.css'
import { NavLink } from "react-router";

const SideBar = () => {

    return (
        <aside className='sidebar-container'>
            {/* logo */}
            <div className="logo-container">
                <img src={image} alt="images" />
            </div>
            {/* sidebar nav buttons */}
            <div className="nav-container">
                {/* dashboard page */}
                <NavLink to='/'>
                    <SideBarNavButton title={'Dashboard'} />
                </NavLink>
                {/* my expense page */}
                <NavLink to={`/expenses`}>
                    {/* <NavLink to={`/expenses`}> */}
                    <SideBarNavButton title={'My Expenses'} />
                </NavLink>
                {/* saved template page */}
                <NavLink to='/saved-templates'>
                    <SideBarNavButton title={'Saved Templates'} />
                </NavLink>
                {/* badges page */}
                <NavLink to='/badges'>
                    <SideBarNavButton title={'Badges'} />
                </NavLink>
            </div>
        </aside>
    );
};

export default SideBar;