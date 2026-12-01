import SideBarNavButton from "./SideBarNavButton";
import image from "../assets/images.png"
import './SideBar.css'

const SideBar = () => {
    return(
        <nav className='sidebar-container'>
            {/* logo */}
            <div className="logo-container">
                <img src={image} alt="images"/>
            </div>
            {/* sidebar nav buttons */}
            <div className="nav-container">
                <SideBarNavButton title={'Dashboard'} />
                <SideBarNavButton title={'My Expenses'} />
                <SideBarNavButton title={'Saved Templates'} />
                <SideBarNavButton title={'Badges'} />
            </div>
        </nav>
    );
};

export default SideBar;