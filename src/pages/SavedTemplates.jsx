import "./SavedTemplates.css"
import toast from "react-hot-toast";
import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router";
import PageHeading from '../components/PageHeading';
import SideBar from '../components/SideBar';
import EditButton from '../components/EditButton'
import DeleteButton from '../components/DeleteButton'
import DialogPrompt from "../components/DialogPrompt";
import SignOutButton from '../components/SignOutButton'
import UsernameButton from '../components/UsernameButton';


const SavedTemplates = () => {
    const navigate = useNavigate();
    const [originalSavedTemplates, setOriginalSavedTemplates] = useState([]) // save original state of the list
    const [savedTemplates, setSavedTemplates] = useState([]); // store sorted list
    const [expenseCategories, setExpenseCategories] = useState([])
    const [showDialog, setShowDialog] = useState(false);
    const [selectedSavedTemplate, setSelectedSavedTemplate] = useState(null)
    const [searchParams, setSearchParams] = useSearchParams();
    const userId = searchParams.get('id')

    const hostUrl = 'http://localhost:5050';
    const savedTemplateByIdUrl = `${hostUrl}/savedTemplates?userId=${userId}`
    const expenseCategoriesUrl = `${hostUrl}/expenseCategories`;

    // load all saved templates
    useEffect(() => {
        const loadSavedTemplates = async () => {
            try {
                const res = await fetch(savedTemplateByIdUrl);
                if (!res.ok) throw new Error('Failed to fetch saved templates');
                const data = await res.json();
                setOriginalSavedTemplates(data)
                setSavedTemplates(data)
            } catch (e) {
                console.error('Error fetching saved templates')
                toast.error('Error fetching saved templates')
            }
        };
        loadSavedTemplates();
    }, []);

    // load all expense categories
    useEffect(() => {
        const loadExpenseCategories = async () => {
            try {
                const res = await fetch(expenseCategoriesUrl);
                if (!res.ok) throw new Error('Failed to fetch expense categories');
                const data = await res.json();
                const filteredExpenseCategories = data.filter((category) => category.userId === null || category.userId === userId)
                setExpenseCategories(filteredExpenseCategories)
            } catch (e) {
                console.error('Error fetching expense categories:', e);
                toast.error('Error fetching expense categories')
            }
        };
        loadExpenseCategories()
    }, [])

    // display confirmation prompt
    const displayDialog = (savedTemplateId) => {
        setShowDialog(true);
        setSelectedSavedTemplate(savedTemplateId)
    }

    // cancel button in confirmation prompt
    const handleCancel = () => {
        setShowDialog(false)
        setSelectedSavedTemplate(null)
    };

    // delete button in confirmaiton prompt
    const handleConfirmDelete = () => {
        handleDelete(selectedSavedTemplate)
    }

    // delete function
    const handleDelete = async (id) => {
        try {
            const res = await fetch(`http://localhost:5050/savedTemplates/${id}`, {
                method: "DELETE"
            });
            if (!res.ok) throw new Error('Failed to delete expense');
            // keep expenses that does not meet the given ID using filter
            setSavedTemplates((prev) => prev.filter((s) => s.id !== id));
            toast.success('Deleted saved template successfully!')

            setShowDialog(false)
            setSelectedSavedTemplate(null)
        } catch (e) {
            console.error('Error deleting saved template:', e)
            toast.error("Unable to delete the saved template.");
        }
    }

    // map category from id to value
    let categoryNames = {}
    expenseCategories.forEach((category) => {
        { categoryNames[category.id] = category.categoryName }
    });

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
                    <div className="category-btn">
                        <button>{categoryNames[template.categoryId]}</button>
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
                        <EditButton onClick={() => navigate(`/edit-save-template/${template.id}?id=${userId}`)} />
                        <DeleteButton onClick={() => displayDialog(template.id)} />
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
        );
    }

    // sorting
    const handleSort = (e) => {
        // get option element's value
        let sortedOrder = e.target.value;
        let sortedSavedTemplates = [...savedTemplates]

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

        setSearchParams((search) => {
            search.set('sort', e.target.value);
            return search
        }, { replace: true })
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
                        <UsernameButton />
                        <SignOutButton />
                    </div>
                </div>
                {savedTemplates.length > 0
                    ? <div className="sub-heading-container">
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
                    :
                    <div style={{ marginTop: "1rem" }}>
                        <span>
                            No saved template was created. Please create a saved template from the Add/Update Expense page.
                        </span>
                    </div>}
                {/* sorting */}


                {/* saved template content */}
                <div className="saved-templates-wrapper">
                    {savedTemplates.length > 0 && divContainer}

                </div>

                {showDialog &&
                    <DialogPrompt
                        hasCancelled={handleCancel}
                        hasConfirmed={handleConfirmDelete}
                        title={'Delete Saved Template'}
                        content={
                            <>
                                <span>
                                    Are you sure to delete this record?
                                </span>
                                <span>
                                    This action cannot be undone.
                                </span>
                            </>
                        }
                        confirmedText={'Delete'} />
                }

            </main>
        </div>
    )

};
export default SavedTemplates;