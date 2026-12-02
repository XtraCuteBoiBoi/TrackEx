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
                    <div className="saved-template-container">
                        {/* template name */}
                        <div className="saved-template-heading">
                            <span>
                                Buy Chicken Breast NTUC
                            </span>
                        </div>
                        {/* button and price */}
                        <div style={{ display: "flex", alignItems: "center" }}>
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
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <EditButton />
                                <DeleteButton />
                            </div>
                        </div>
                    </div>
                </div>



            </main>
        </div>
    )

};
export default SavedTemplates;