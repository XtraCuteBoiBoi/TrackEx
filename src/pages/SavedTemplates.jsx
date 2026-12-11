import "./SavedTemplates.css"
import PageHeading from '../components/PageHeading';
import SideBar from '../components/SideBar';
import EditButton from '../components/EditButton'
import DeleteButton from '../components/DeleteButton'
import { useState, useEffect } from "react";

const SavedTemplates = () => {
    const [savedTemplates, setSavedTemplates] = useState([]);

    useEffect(() => {
        const loadSavedTemplates = async () => {
            try {
                const res = await fetch('http://localhost:5050/savedTemplates');
                if (!res.ok) throw new Error('Failed to fetch saved templates');
                const data = await res.json();
                setSavedTemplates(data)
                console.log(data)
            } catch (e) {
                console.error('Error fetching saved templates')
            }
        };
        loadSavedTemplates();
    }, [])
    console.log('saved', savedTemplates)

    let divContainer = [];
    let rowContainer = [];

    for (let i = 0; i < savedTemplates.length; i++) {
        let template = savedTemplates[i];

        rowContainer.push(
            <div className="saved-template-container" key={template.id}>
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
                        <EditButton />
                        <DeleteButton />
                    </div>
                </div>
            </div>
        )

        // once there are 3 containers, create a row container and insert individual container inside it
        if (rowContainer.length === 3) {
            divContainer.push(
                <div className="saved-template-content-container" key={i}>
                    {rowContainer}
                </div>
            )
            // reset next row
            rowContainer = [];
        }
    }

    if (rowContainer.length > 0) {
        divContainer.push(
            <div className="saved-template-content-container" key="last-row">
                {rowContainer}
            </div>
        )
    }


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
                <div className="saved-templates-wrapper">
                    {divContainer}


                </div>



            </main>
        </div>
    )

};
export default SavedTemplates;