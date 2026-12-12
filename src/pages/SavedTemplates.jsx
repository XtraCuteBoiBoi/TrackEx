import "./SavedTemplates.css"
import PageHeading from '../components/PageHeading';
import SideBar from '../components/SideBar';
import EditButton from '../components/EditButton'
import DeleteButton from '../components/DeleteButton'
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

const SavedTemplates = () => {
    const [originalSavedTemplates, setOriginalSavedTemplates] = useState([]) // save original state of the list
    const [savedTemplates, setSavedTemplates] = useState([]); // store sorted list
    const [hasSorted, setHasSorted] = useState(false)
    const navigate = useNavigate();

    useEffect(() => {
        const loadSavedTemplates = async () => {
            try {
                const res = await fetch('http://localhost:5050/savedTemplates');
                if (!res.ok) throw new Error('Failed to fetch saved templates');
                const data = await res.json();
                setOriginalSavedTemplates(data)
                setSavedTemplates(data)
            } catch (e) {
                console.error('Error fetching saved templates')
            }
        };
        loadSavedTemplates();
    }, [])

    // map category from number to text
    let categoryName = {
        '1': 'Food & Drinks',
        '2': 'Transport',
        '3': 'Education',
        '4': 'Shopping',
        '5': 'Entertainment',
        '6': 'Groceries',
        '7': 'Medical',
        '8': 'Gifts',
        '9': 'Dating',
        '10': 'Gaming',
    };

    let divContainer = [];
    let rowContainer = [];

    for (let i = 0; i < savedTemplates.length; i++) {
        let template = savedTemplates[i];
        const date = new Date(template.createdAt);

        // display formatted date
        const formattedDate = date.toLocaleDateString("en-SG", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });

        // add individual template to a container (max 3 containers per row)
        rowContainer.push(
            <div className="saved-template-container" key={template.id}>
                {/* template name */}
                <div className="saved-template-heading">
                    <span>
                        {template.templateName}
                    </span>
                </div>
                {/* button and price */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                        <button style={{ padding: "0.3rem" }}>{categoryName[template.categoryId]}</button>
                    </div>
                    <div>
                        <span className="saved-template-heading">
                            ${template.defaultAmount}
                        </span>
                    </div>
                </div>

                {/* date and action buttons */}
                <div className="saved-template-footer">
                    <div>
                        <span>Created on</span>
                        <span className="saved-template-date">{formattedDate}</span>
                    </div>
                    {/* action buttons */}
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <EditButton onClick={() => navigate(`/edit-save-template/${template.id}`)} />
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

    // sorting
    const handleSort = (e) => {
        // get option element's value
        let sortedOrder = e.target.value;
        let sortedSavedTemplates = [...savedTemplates]
        console.log(sortedSavedTemplates)

        switch (sortedOrder) {
            // A-Z
            case 'name-asc':
                sortedSavedTemplates.sort((a, b) => a.templateName.localeCompare(b.templateName))
                break
            // Z-A
            case 'name-desc':
                sortedSavedTemplates.sort((a, b) => b.templateName.localeCompare(a.templateName))
                break
            case 'price-asc':
                sortedSavedTemplates.sort((a, b) => a.defaultAmount - b.defaultAmount)
                break
            case 'price-desc':
                sortedSavedTemplates.sort((a, b) => b.defaultAmount - a.defaultAmount)
                break
            case 'reset':
                sortedSavedTemplates = [...originalSavedTemplates]
                break

            default:
                sortedSavedTemplates = [...originalSavedTemplates]
        }

        // update the list with sortedList
        setSavedTemplates(sortedSavedTemplates)
        // update boolean value 
        setHasSorted(!hasSorted)
    }

    let totalTemplates = `(${savedTemplates.length})`


    return (
        <div className='page-content'>
            {/* <SideBar /> */}
            <SideBar />
            {/* main content */}
            <main className='main-content-container'>
                {/* page heading + heading container */}
                <div className="main-content-header-container">
                    <PageHeading heading='Saved Templates' />
                    <div className="header-container">
                        <span>Little Angel</span>
                        <span>Sign Out</span>
                    </div>
                </div>
                {/* sorting */}
                <div className="sub-heading-container">
                    <div>
                        <span>Total Templates</span>
                        <span style={{ marginLeft: "5px" }}>{totalTemplates}</span>
                    </div>
                    <div className="sort-btn">
                        <label htmlFor="sorting">Sort By:</label>
                        <select name="sorting" id="sorting" onChange={(e) => handleSort(e)}>
                            <option value="">Select Sort</option>
                            <option value="name-asc">Name: A-Z</option>
                            <option value="name-desc">Name: Z-A</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                            <option value="reset">Reset Sorting</option>
                        </select>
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