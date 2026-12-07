import "./SavedTemplates.css"
import PageHeading from '../components/PageHeading';
import SideBar from '../components/SideBar';
import EditButton from '../components/EditButton'
import DeleteButton from '../components/DeleteButton'

const SavedTemplates = () => {
    return (
        <div className='page-content'>
            {/* <SideBar /> */}
            <SideBar />
            {/* main content */}
            <main className='main-content-container'>
                {/* heading container */}
                <div className="main-content-header-container">
                    {/* page heading */}
                    <PageHeading heading='Dashboard' />
                    <div className="side-header-container">
                        {/* username */}
                        <span style={{ fontWeight: 600 }}>Little Angel</span>
                        {/* sign out */}
                        <span>Sign Out</span>
                    </div>
                </div>

                {/* saved template content */}
                <div>
                    <div className="saved-template-content-container">
                        <div className="saved-template-container">
                            {/* template name */}
                            <div className="saved-template-heading">
                                <span>
                                    Buy Chicken Breast NTUC
                                </span>
                            </div>
                            {/* button and price */}
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                <div>
                                    <button style={{ padding: "0.3rem" }}>Groceries</button>
                                </div>
                                <div>
                                    <span className="saved-template-heading">
                                        $8.10
                                    </span>
                                </div>
                            </div>

                            {/* date and action buttons */}
                            <div className="saved-template-footer">
                                <div>
                                    <span>Created on</span>
                                    <span className="saved-template-date">3 Nov 2026</span>
                                </div>
                                {/* action buttons */}
                                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                    <button style={{ display: "flex", alignItems: "center" }}>
                                        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <g id="Complete"><g id="edit"><g>
                                                <path d="M20,16v4a2,2,0,0,1-2,2H4a2,2,0,0,1-2-2V6A2,2,0,0,1,4,4H8" fill="none" stroke="#000000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                                                <polygon fill="none" points="12.5 15.8 22 6.2 17.8 2 8.3 11.5 8 16 12.5 15.8" stroke="#000000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                                            </g></g></g>
                                        </svg>
                                    </button>

                                    <button style={{ display: "flex", alignItems: "center" }}>
                                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M4 7H20" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M6 10L7.70141 19.3578C7.87432 20.3088 8.70258 21 9.66915 21H14.3308C15.2974 21 16.1257 20.3087 16.2986 19.3578L18 10" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5V7H9V5Z" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>

                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="saved-template-container">
                            {/* template name */}
                            <div className="saved-template-heading">
                                <span>
                                    Buy Chicken Breast NTUC
                                </span>
                            </div>
                            {/* button and price */}
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                <div>
                                    <button style={{ padding: "0.3rem" }}>Groceries</button>
                                </div>
                                <div>
                                    <span className="saved-template-heading">
                                        $8.10
                                    </span>
                                </div>
                            </div>

                            {/* date and action buttons */}
                            <div className="saved-template-footer">
                                <div>
                                    <span>Created on</span>
                                    <span className="saved-template-date">3 Nov 2026</span>
                                </div>
                                {/* action buttons */}
                                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                    <button style={{ display: "flex", alignItems: "center" }}>
                                        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <g id="Complete"><g id="edit"><g>
                                                <path d="M20,16v4a2,2,0,0,1-2,2H4a2,2,0,0,1-2-2V6A2,2,0,0,1,4,4H8" fill="none" stroke="#000000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                                                <polygon fill="none" points="12.5 15.8 22 6.2 17.8 2 8.3 11.5 8 16 12.5 15.8" stroke="#000000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                                            </g></g></g>
                                        </svg>
                                    </button>

                                    <button style={{ display: "flex", alignItems: "center" }}>
                                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M4 7H20" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M6 10L7.70141 19.3578C7.87432 20.3088 8.70258 21 9.66915 21H14.3308C15.2974 21 16.1257 20.3087 16.2986 19.3578L18 10" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5V7H9V5Z" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>

                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="saved-template-container">
                            {/* template name */}
                            <div className="saved-template-heading">
                                <span>
                                    Buy Chicken Breast NTUC
                                </span>
                            </div>
                            {/* button and price */}
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                <div>
                                    <button style={{ padding: "0.3rem" }}>Groceries</button>
                                </div>
                                <div>
                                    <span className="saved-template-heading">
                                        $8.10
                                    </span>
                                </div>
                            </div>

                            {/* date and action buttons */}
                            <div className="saved-template-footer">
                                <div>
                                    <span>Created on</span>
                                    <span className="saved-template-date">3 Nov 2026</span>
                                </div>
                                {/* action buttons */}
                                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                    <button style={{ display: "flex", alignItems: "center" }}>
                                        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <g id="Complete"><g id="edit"><g>
                                                <path d="M20,16v4a2,2,0,0,1-2,2H4a2,2,0,0,1-2-2V6A2,2,0,0,1,4,4H8" fill="none" stroke="#000000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                                                <polygon fill="none" points="12.5 15.8 22 6.2 17.8 2 8.3 11.5 8 16 12.5 15.8" stroke="#000000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                                            </g></g></g>
                                        </svg>
                                    </button>

                                    <button style={{ display: "flex", alignItems: "center" }}>
                                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M4 7H20" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M6 10L7.70141 19.3578C7.87432 20.3088 8.70258 21 9.66915 21H14.3308C15.2974 21 16.1257 20.3087 16.2986 19.3578L18 10" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5V7H9V5Z" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>

                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>



            </main>
        </div>
    )

};
export default SavedTemplates;