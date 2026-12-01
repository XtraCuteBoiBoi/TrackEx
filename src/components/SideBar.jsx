import SideBarNavButton from "./SideBarNavButton";
import image from "../assets/images.png"

const SideBar = () => {
    return(
        <nav className='sidebar-container'>
            
            <div className="logo-container">
                <img src={image} alt="images" image width={200} height={100}/>
            </div>
            <div className="nav-container">
                <SideBarNavButton title={'hello1'} />
                <SideBarNavButton title={'hello2'} />
                <SideBarNavButton title={'hello3'} />
                <SideBarNavButton title={'hello1'} />
            </div>
            
        </nav>
    );
};

export default SideBar;