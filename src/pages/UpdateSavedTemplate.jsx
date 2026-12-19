import { useState, useEffect } from 'react';
import { useNavigate, useParams } from "react-router";
import PageHeading from '../components/PageHeading';
import QuickAddSideBar from '../components/QuickAddSideBar';
import BackButton from '../components/BackButton';
import PopulateDataFromSavedTemplate from '../components/PopulateDataFromSavedTemplate';
import ResetButton from '../components/ResetButton';
import toast from 'react-hot-toast';
import DialogPrompt from '../components/DialogPrompt';
import CategoryDropDownMenu from '../components/CategoryDropdownMenu';


const UpdateSavedTemplate = ({ userId }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [hasData, setHasData] = useState(true);
    const [originalTemplate, setOriginalTemplate] = useState(null);
    const [showCreateDialog, setShowCreateDialog] = useState(false);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [newCategory, setNewCategory] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('')
    const [expenseCategories, setExpenseCategories] = useState([])
    const [savedTemplate, setSavedTemplate] = useState({
        templateName: "",
        categoryId: "",
        defaultAmount: 0,
        userId: userId
    });

    const hostUrl = 'http://localhost:5050';
    const savedTemplatesUrl = `${hostUrl}/savedTemplates`;
    const savedTemplateByIdUrl = `${hostUrl}/savedTemplates/${id}`
    const expenseCategoriesUrl = `${hostUrl}/expenseCategories`;
    const expensesUrl = `${hostUrl}/expenses`;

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
    }, []);

    // cancel button in confirmation prompt
    const handleCancel = () => showCreateDialog ? setShowCreateDialog(false) : setShowDeleteDialog(false);

    // create button in confirmaiton prompt
    const handleConfirm = () => showCreateDialog ? handleCreate(newCategory) : handleDelete(selectedCategory)

    // create category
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

            // update existing list and add on newly created category 
            setExpenseCategories((categories) => [...categories, data])

            toast.success('Created expense category successfully!')
            setShowCreateDialog(false)
        } catch (e) {
            console.error('Error deleting the expense:', e)
            toast.error("Unable to delete an expense.");
        }
    }

    const handleDelete = async (value) => {
        const category = expenseCategories.find((category) => category.categoryName === value)
        if (!category) return toast.error('Category not found. Please enter exact name.');

        const categoryId = category.id;
        const isCategoryPredefined = category.isPredefined

        let expenses = []
        let savedTemplates = []

        try {
            const res = await fetch(expensesUrl);
            if (!res.ok) throw new Error('Failed to fetch expense categories');
            const data = await res.json();
            expenses = data
        } catch (e) {
            console.error('Error retrieving expenses:', e);
            toast.error('Unable to retrieve expenses.')
        }
        try {
            const res = await fetch(savedTemplatesUrl);
            if (!res.ok) throw new Error('Failed to fetch expense categories');
            const data = await res.json();
            savedTemplates = data
        } catch (e) {
            console.error('Error retrieving expenses:', e);
            toast.error('Unable to retrieve expenses.')
        }
        console.log(expenses)
        console.log(expenses)


        let filteredExpenseMatchedID = expenses.filter((expense) => expense.categoryId === categoryId);
        let filteredSavedTemplatesMatchedID = savedTemplates.filter((template) => template.categoryId === categoryId);

        const expensesCount = filteredExpenseMatchedID.length;
        const savedTemplatesCount = filteredSavedTemplatesMatchedID.length;


        console.log('filtered', filteredExpenseMatchedID)
        console.log('filtered', filteredSavedTemplatesMatchedID)

        if (expensesCount > 0 || savedTemplatesCount > 0) {
            // return toast.error(`There are ${expensesCount > 0 ? (`${expensesCount.length} expense(s) and `) : ''}${savedTemplatesCount.length > 0 && savedTemplatesCount.length} saved template(s)`);
            return toast.error(`There are ${expensesCount > 0 ? `${expensesCount} ${expensesCount === 1 ? 'expense' : 'expenses'}` : ''}${expensesCount > 0 && savedTemplatesCount > 0 ? ' and ' : ''}${savedTemplatesCount > 0 ? `${savedTemplatesCount} saved template(s)` : ''}.`);
        }

        // predefined categories must not be deleted
        if (isCategoryPredefined) return toast.error('Predefined categories cannot be deleted.');

        // check if user tries to delete current category that is being used by this current template
        if (savedTemplate.categoryId === categoryId) return toast.error('Category is being used by this saved template.')

        const expenseCategoriesByIdUrl = `${hostUrl}/expenseCategories/${categoryId}`

        try {
            const res = await fetch(expenseCategoriesByIdUrl, {
                method: 'DELETE'
            });
            if (!res.ok) throw new Error('Failed to delete the expense category.');

            toast.success('Deleted expense category successfully!')

            setExpenseCategories((categories) => categories.filter((category) => category.id !== categoryId))
            setShowDeleteDialog(false)
        } catch (e) {
            console.error('Error deleting the category:', e);
            toast.error('Unable to delete the category.')
        }
    }

    // update th; form state whenever an input changes
    const handleChange = (e) => {
        switch (e.target.value) {
            case 'create-category':
                setShowCreateDialog(true)
                setShowDeleteDialog(false)
                break
            case 'delete-category':
                setShowDeleteDialog(true)
                setShowCreateDialog(false)
                break;

            default:
                setHasData(true)
                // e.target refers to the input element that triggered the event (e.g. name="templateName", value ="Buy Gift")
                const { name, value } = e.target;

                // [name] = use value that is currently stored inside the variable name as the property name.
                setSavedTemplate((prev) => ({
                    ...prev,
                    [name]: value
                }));
        }
    };

    // save and add savedTemplate after pressing "Add Expense" button
    const handleFormSubmit = async (e) => {
        e.preventDefault();

        let { templateName, categoryId, defaultAmount } = savedTemplate;
        const defaultAmtPaid = Number(defaultAmount)

        if (!templateName.trim() || !categoryId || !defaultAmount) return toast.error("Please fill in all fields!");

        if (templateName.length > 50) return toast.error("Too many characters for a template name. Please shorten to less than or equal to 50 characters")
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
            const res = await fetch(savedTemplateByIdUrl, {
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
                                    <input
                                        id='templateName'
                                        name='templateName'
                                        value={savedTemplate.templateName}
                                        onChange={handleChange}
                                        placeholder='Template Name'
                                        maxLength={50}
                                        required />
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
                                    <CategoryDropDownMenu
                                        expenseCategories={expenseCategories}
                                        selectEleValue={savedTemplate.categoryId}
                                        selectEleOnChange={handleChange}
                                    />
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
                            <div></div>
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

                {showCreateDialog && (
                    <DialogPrompt
                        hasCancelled={handleCancel}
                        hasConfirmed={handleConfirm}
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

                {showDeleteDialog && (
                    <DialogPrompt
                        hasCancelled={handleCancel}
                        hasConfirmed={handleConfirm}
                        title={'Delete Category'}
                        content={
                            <>
                                <input
                                    className='confirmation-prompt-input'
                                    type="text"
                                    onChange={(e) => setSelectedCategory(e.target.value.trim())}
                                    placeholder='Enter exact name (e.g. Gaming, Shopping)' />
                            </>
                        }
                        confirmedText={'Delete Category'} />
                )}

            </main>
        </div>
    );
};
export default UpdateSavedTemplate;