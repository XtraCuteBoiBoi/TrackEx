import { useState, useEffect } from 'react';
import { useNavigate, useParams } from "react-router";
import PageHeading from '../components/PageHeading';
import QuickAddSideBar from '../components/QuickAddSideBar';
import BackButton from '../components/BackButton';
import PopulateDataFromSavedTemplate from '../components/PopulateDataFromSavedTemplate';
import ResetButton from '../components/ResetButton';
import toast from 'react-hot-toast';
import CategoryDropDownMenu from '../components/CategoryDropdownMenu';
import CreateCategory from '../components/CreateCategory';
import DeleteCategory from '../components/DeleteCategory';
import CategoryDialog from '../components/CategoryDialog';
import InputLabel from '../components/InputLabel';
import SubmitFormButton from '../components/SubmitFormButton';


const UpdateSavedTemplate = ({ userId }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [hasData, setHasData] = useState(true);
    const [originalTemplate, setOriginalTemplate] = useState(null);
    const [showCreateDialog, setShowCreateDialog] = useState(false);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [showWarningDialog, setShowWarningDialog] = useState(false)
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
    }, []);

    // cancel button in confirmation prompt
    const handleCancel = () => showCreateDialog ? setShowCreateDialog(false) : (setShowDeleteDialog(false), setShowWarningDialog(false));

    // create button in confirmation prompt
    const handleConfirmCategoryDialog = () => {
        showCreateDialog
            ? CreateCategory({
                value: newCategory,
                userId: userId,
                expenseCategories: expenseCategories,
                setExpenseCategories: setExpenseCategories,
                setShowCreateDialog: setShowCreateDialog
            })
            : DeleteCategory({
                value: selectedCategory,
                expenseCategories: expenseCategories,
                retrievedData: savedTemplate,
                setExpenseCategories: setExpenseCategories,
                setShowDeleteDialog: setShowDeleteDialog,
                setShowWarningDialog: setShowWarningDialog,
                confirmedDelete: showWarningDialog
            })
    }

    // update the form state whenever an input changes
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
        let defaultAmtPaid = Number(defaultAmount)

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

        // update saved template by ID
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


    return (
        <div className='page-content'>
            {/* sidebar */}
            <QuickAddSideBar
                quickAddTemplate={(template => PopulateDataFromSavedTemplate(template, setSavedTemplate, setHasData, 'templateName', 'defaultAmount'))}
                hasExpenseData={hasData}
                expenseCategories={expenseCategories}
                setExpenseCategories={setExpenseCategories}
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
                                    <InputLabel labelName={'templateName'} title={'Name'} />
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
                                    <InputLabel labelName={'categoryId'} title={'Category'} />
                                    <CategoryDropDownMenu
                                        expenseCategories={expenseCategories}
                                        selectEleValue={savedTemplate.categoryId}
                                        selectEleOnChange={handleChange}
                                    />
                                </div>
                                <div className='individual-label-input-container'>
                                    <InputLabel labelName={'defaultAmount'} title={'Paid Amount ($)'} />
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
                            <SubmitFormButton onClick={(e) => handleFormSubmit(e)} btnTxt={'Update Saved Template'} />
                        </div>

                    </form>

                </div>

                {/* show category dialog to create/delete + confirmed deletion */}
                <CategoryDialog
                    showCreateDialog={showCreateDialog}
                    showDeleteDialog={showDeleteDialog}
                    showWarningDialog={showWarningDialog}
                    handleCancel={handleCancel}
                    handleConfirm={handleConfirmCategoryDialog}
                    setNewCategory={setNewCategory}
                    setSelectedCategory={setSelectedCategory}
                    selectedCategory={selectedCategory}
                />

            </main>
        </div>
    );
};
export default UpdateSavedTemplate;