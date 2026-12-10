import './QuickAddSideBar.css'
import { NavLink } from "react-router";

const QuickAddSideBar = () => {
    return (
        // sidebar
        <aside className='quick-add-sidebar-container'>
            {/* heading + manage button */}
            <div className='quick-add-heading-container'>
                <div>
                    <span>
                        Quick Add
                    </span>
                </div>
                <div>
                    <button>
                        Manage
                    </button>
                </div>
            </div>
            {/* quick add templates content */}
            <div></div>
        </aside>
    );
};

export default QuickAddSideBar;