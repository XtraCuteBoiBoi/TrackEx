import { useState, useEffect } from 'react';
import { useNavigate, useParams } from "react-router";
import PageHeading from '../components/PageHeading';
import QuickAddSideBar from '../components/QuickAddSideBar';
import BackButton from '../components/BackButton';
import PopulateDataFromSavedTemplate from '../components/PopulateDataFromSavedTemplate';
import ResetButton from '../components/ResetButton';
import toast from 'react-hot-toast';
import DialogPrompt from '../components/DialogPrompt';


const UpdateSavedTemplate = ({ userId }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [hasData, setHasData] = useState(true)
    const [originalTemplate, setOriginalTemplate] = useState(null)
    const [showDialog, setShowDialog] = useState(false)
    const [newCategory, setNewCategory] = useState(null)
    const [expenseCategories, setExpenseCategories] = useState([])
    const [savedTemplate, setSavedTemplate] = useState({
        templateName: "",
        categoryId: "",
        defaultAmount: 0,
        userId: userId
    });


    const hostUrl = 'http://localhost:5050';
    const savedTemplateByIdUrl = `${hostUrl}/savedTemplates/${id}`
    const expenseCategoriesUrl = `${hostUrl}/expenseCategories`;

    // load save template by id
    useEffect(() => {
        const loadSavedTemplateById = async () => {
            try {
                const res = await fetch(savedTemplateByIdUrl);
                if (!res.ok) throw new Error('Failed to fetch savedTemplate');
                const data = await res.json();
                setSavedTemplate(data)
                setOriginalTemplate(data)
            } catch (e) {
                console.error("Error fetching savedTemplate:", e);
            }
        };
        loadSavedTemplateById();
    }, [id]);

    // load all expense categories
    useEffect(() => {
        const loadExpenseCategories = async () => {
            try {
                const res = await fetch(expenseCategoriesUrl);
                if (!res.ok) throw new Error('Failed to fetch expense categories');
                const data = await res.json();
                setExpenseCategories(data)
            } catch (e) {
                console.error('Error fetching expense categories:', e)
            }
        };
        loadExpenseCategories()
    }, [])

    // create a dynamic dropdown menu and display months using sortedDescBudget
    let dropDownMenu = expenseCategories.map((budget) => {
        return (<option key={budget.id} value={budget.budgetMonth}>{months[budget.budgetMonth]}</option>)
    })

    // display confirmation prompt
    const displayDialog = () => setShowDialog(true);

    // cancel button in confirmation prompt
    const handleCancel = () => setShowDialog(false);

    // create button in confirmaiton prompt
    const handleConfirmCreate = () => handleCreate(newCategory)

    // create function
    const handleCreate = async (value) => {
        const payload = {
            categoryName: value,
            isPredefined: false,
            userId: userId,
        }
        try {
            console.log('value', value)
            const res = await fetch(`http://localhost:5050/expenseCategories`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })
            if (!res.ok) throw new Error('Failed to add an expense category.');
            const data = await res.json();
            console.log('hi', data)

            toast.success('Created expense category successfully!')

            setShowDialog(false)

            // // keep expenses that does not meet the given ID using filter
            // setExpenses((prev) => prev.filter((s) => s.id !== id));
            // toast.success('Deleted expense successfully!')
            // navigate('/expenses')

            // setShowDialog(false)
            // setSelectedExpenseId(null)
        } catch (e) {
            console.error('Error deleting expense:', e)
            toast.error("Unable to delete an expense.");
        }
    }

    // update th; form state whenever an input changes
    const handleChange = (e) => {
        console.log('t', e.target.value)

        if (e.target.value === 'create-category') {
            setShowDialog(true)
            displayDialog()
        }

        setHasData(true)
        // e.target refers to the input element that triggered the event (e.g. name="templateName", value ="Buy Gift")
        const { name, value } = e.target;

        // [name] = use value that is currently stored inside the variable name as the property name.
        setSavedTemplate((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // save and add savedTemplate after pressing "Add Expense" button
    const handleFormSubmit = async (e) => {
        e.preventDefault();

        let { templateName, categoryId, defaultAmount } = savedTemplate;
        const defaultAmtPaid = Number(defaultAmount)

        if (!templateName.trim() || !categoryId || !defaultAmount) return alert("Please fill in all fields!");

        if (templateName.length > 50) return alert("Too many characters for a template name. Please shorten it.")
        if (defaultAmtPaid < 1) return toast.error("Please enter an amount of at least $1!");
        if (defaultAmtPaid > 1000000) return toast.error("Please enter an amount below $1 million!");

        const timeStamp = new Date().toISOString()

        // convert to string
        const payload = {
            ...savedTemplate,
            defaultAmount: defaultAmtPaid.toFixed(2),
            lastModified: timeStamp
        };

        try {
            const res = await fetch(`http://localhost:5050/savedTemplates/${id}`, {
                method: 'PUT',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (!res.ok) throw new Error("Failed to update saved template!")
            toast.success('Updated saved template successfully!')
            navigate("/saved-templates")
        } catch (e) {
            console.error('Error updating savedTemplate:', e)
            toast.error('UNable to update the saved template')
        }
    }

    // create variable to store asterick
    const asterickElement = <span>*</span>

    return (
        <div className='page-content'>
            {/* sidebar */}
            <QuickAddSideBar
                quickAddTemplate={(template => PopulateDataFromSavedTemplate(template, setSavedTemplate, setHasData, 'templateName', 'defaultAmount'))}
                hasExpenseData={hasData}
                userId={userId}
                enableAchievements={false} />
            {/* main content */}
            <main className='main-content-container'>
                {/* page heading + heading container */}
                <div className="main-content-header-container">
                    {/* back button + page heading */}
                    <div className='main-content-header-backbtn'>
                        <BackButton hasData={hasData} navPage={'/saved-templates'} />
                        <PageHeading heading='Update Saved Template' />
                    </div>
                    <div className="header-container">
                        <span>Little Angel</span>
                        <span>Sign Out</span>
                    </div>
                </div>

                {/* content */}
                <div>
                    <form>
                        {/* labels and inputs */}
                        <div className='content-input-container'>
                            {/* name + date */}
                            <div className='row-container'>
                                <div className='individual-label-input-container'>
                                    <label htmlFor="templateName">
                                        <div className='input-label-container'>
                                            <span>
                                                Name
                                            </span>
                                            {asterickElement}
                                        </div>
                                    </label>
                                    <input id='templateName' name='templateName' value={savedTemplate.templateName} onChange={handleChange} placeholder='Template Name' required />
                                </div>
                            </div>
                            {/* category + price */}
                            <div className='row-container'>
                                <div className='individual-label-input-container'>
                                    <label htmlFor="categoryId">
                                        <div className='input-label-container'>
                                            <span>
                                                Category
                                            </span>
                                            {asterickElement}
                                        </div>
                                    </label>
                                    <select name="categoryId" id="categoryId" value={savedTemplate.categoryId} onChange={handleChange} required>
                                        <option value="">Select Category</option>
                                        <option value="WdsZGXF95Ik">Food & Drinks</option>
                                        <option value="qFj3F7Q9jZU">Transport</option>
                                        <option value="Vv8g2kzJ2pE">Education</option>
                                        <option value="oJzt0HCM-tc">Shopping</option>
                                        <option value="qp1OqH79I58">Entertainment</option>
                                        <option value="zovhu_x7Vmk">Groceries</option>
                                        <option value="sAQ0SSbPhO0">Medical</option>
                                        <option value="jjZ-7gl2QsE">Gifts</option>
                                        {/* dynamically Add value and dropdown menu option */}
                                        <option value="MTW1u4nhgiw">Dating</option>
                                        <option value="tlLG8-mNjKk">Gaming</option>
                                        <option value="create-category">Create Category</option>
                                    </select>
                                </div>
                                <div className='individual-label-input-container'>
                                    <label htmlFor="defaultAmount">
                                        <div className='input-label-container'>
                                            <span>
                                                Paid Amount ($)
                                            </span>
                                            {asterickElement}
                                        </div>
                                    </label>
                                    <input type="number" id="defaultAmount" name='defaultAmount' value={savedTemplate.defaultAmount} onChange={handleChange} step="0.01" placeholder="1.00" required />
                                </div>
                            </div>

                            {/* checkbox */}
                            <div></div>
                            {/* <div className='checkbox-save-template'>
                                <input type="checkbox" id="saveTemplate" onChange={handleCheckBoxChange} checked={isChecked} />
                                <label htmlFor="saveTemplate">Save as Quick Add Template</label>
                            </div> */}
                        </div>
                        {/* userid */}
                        <input type="text" value={savedTemplate.userId} hidden readOnly />
                        {/* reset + add savedTemplate button */}
                        <div className='call-to-action-button-container'>
                            <ResetButton
                                expense={setSavedTemplate}
                                hasData={setHasData}
                                userId={userId}
                                isSavedTemplate={true}
                                originalData={originalTemplate} />
                            <button className='call-to-action-btn' onClick={(e) => handleFormSubmit(e)}>Update Saved Template</button>
                        </div>

                    </form>

                </div>

                {showDialog && (
                    <DialogPrompt
                        hasCancelled={handleCancel}
                        hasConfirmed={handleConfirmCreate}
                        title={'Create New Category'}
                        content={
                            <>
                                <input
                                    className='confirmation-prompt-input'
                                    type="text"
                                    onChange={(e) => setNewCategory(e.target.value.trim())}
                                    placeholder='(e.g. Gaming, Shopping)' />
                            </>
                        }
                        confirmedText={'Create Category'} />
                )}

            </main>
        </div>
    );
};
export default UpdateSavedTemplate;