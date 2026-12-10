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
            <div className='quick-add-content-container'>
                <div className='quick-add-individual-container'>
                    {/* template name */}
                    <div className='quick-add-template-name-container'>
                        <span>
                            Buy Chicken Breast NTUC
                        </span>
                    </div>
                    {/* category */}
                    <div>
                        <span className='quick-add-category-container'>
                            Food & Drinks
                        </span>
                    </div>
                    {/* price + quick add button */}
                    <div className='price-quick-add-button-container'>
                        <span style={{ fontSize: "1.5rem", fontWeight: "700" }}>
                            $55.00
                        </span>
                        <button>
                            Quick Add
                        </button>
                    </div>
                </div>
                <div className='quick-add-individual-container'>
                    {/* template name */}
                    <div className='quick-add-template-name-container'>
                        <span>
                            Buy Chicken Breast NTUC
                        </span>
                    </div>
                    {/* category */}
                    <div>
                        <span className='quick-add-category-container'>
                            Food & Drinks
                        </span>
                    </div>
                    {/* price + quick add button */}
                    <div className='price-quick-add-button-container'>
                        <span style={{ fontSize: "1.5rem", fontWeight: "700" }}>
                            $55.00
                        </span>
                        <button>
                            Quick Add
                        </button>
                    </div>
                </div>
                <div className='quick-add-individual-container'>
                    {/* template name */}
                    <div className='quick-add-template-name-container'>
                        <span>
                            Buy Chicken Breast NTUC
                        </span>
                    </div>
                    {/* category */}
                    <div>
                        <span className='quick-add-category-container'>
                            Food & Drinks
                        </span>
                    </div>
                    {/* price + quick add button */}
                    <div className='price-quick-add-button-container'>
                        <span style={{ fontSize: "1.5rem", fontWeight: "700" }}>
                            $55.00
                        </span>
                        <button>
                            Quick Add
                        </button>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default QuickAddSideBar;