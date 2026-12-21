import toast from "react-hot-toast";
import { useEffect } from "react";
import { NavLink, useSearchParams, useNavigate } from "react-router";
import SideBarNavButton from "./SideBarNavButton";
import image from "../assets/logo.png"
import './SideBar.css'


const SideBar = () => {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams();
    const userId = searchParams.get('id');
    // if got time, check for if user tries to alter to other id value

    useEffect(() => {
        if (!userId || userId === '' || userId === null) {
            toast.error('Invalid user ID. Please login again.')
            navigate('/login')
        }
    }, [userId])

    return (
        <aside className='sidebar-container'>
            {/* logo */}
            <div className="logo-container">
                <img src={image} alt="images" />
            </div>
            {/* sidebar nav buttons */}
            <div className="nav-container">
                {/* dashboard page */}
                <NavLink to={`/?id=${userId}`}>
                    <SideBarNavButton title={'Dashboard'} />
                </NavLink>
                {/* my expense page */}
                <NavLink to={`/expenses?id=${userId}`}>
                    {/* <NavLink to={`/expenses`}> */}
                    <SideBarNavButton title={'My Expenses'} />
                </NavLink>
                {/* saved template page */}
                <NavLink to={`/saved-templates?id=${userId}`}>
                    <SideBarNavButton title={'Saved Templates'} />
                </NavLink>
                {/* badges page */}
                <NavLink to={`/badges?id=${userId}`}>
                    <SideBarNavButton title={'Badges'} />
                </NavLink>
            </div>
        </aside >
    );
};

export default SideBar;