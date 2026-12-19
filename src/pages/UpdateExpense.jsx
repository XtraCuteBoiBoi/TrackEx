import { useState, useEffect } from 'react';
import { useNavigate, useParams } from "react-router";
import PageHeading from '../components/PageHeading';
import QuickAddSideBar from '../components/QuickAddSideBar';
import BackButton from '../components/BackButton';
import ResetButton from "../components/ResetButton"
import toast from 'react-hot-toast';
import BadgeUnlockedToast from '../components/BadgeUnlockedToast';
import CheckAchievementCollectorBadge from '../components/CheckAchievementCollectorBadge';
import PopulateDataFromSavedTemplate from '../components/PopulateDataFromSavedTemplate';
import CategoryDropDownMenu from '../components/CategoryDropdownMenu';
import CreateCategory from '../components/CreateCategory';
import DeleteCategory from '../components/DeleteCategory';
import CategoryDialog from '../components/CategoryDialog';
import InputLabel from '../components/InputLabel';
import SubmitFormButton from '../components/SubmitFormButton';
import ExpenseForm from '../components/ExpenseForm';


const UpdateExpense = ({ userId }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [userBadges, setUserBadges] = useState([])
    const [isChecked, setIsChecked] = useState(false);
    const [hasData, setHasData] = useState(true)
    const [originalExpense, setOriginalExpense] = useState([])
    const [showCreateDialog, setShowCreateDialog] = useState(false);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [showWarningDialog, setShowWarningDialog] = useState(false);
    const [newCategory, setNewCategory] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [expenseCategories, setExpenseCategories] = useState([]);
    const [expense, setExpense] = useState({
        expenseName: "",
        categoryId: "",
        paidAmount: 0,
        purchasedDate: "",
        userId: userId
    });

    const hostUrl = 'http://localhost:5050'
    const savedTemplatesUrl = `${hostUrl}/savedTemplates`;
    const userBadgesUrl = `${hostUrl}/userBadges`;
    const expenseCategoriesUrl = `${hostUrl}/expenseCategories`;

    // load expense by ID
    useEffect(() => {
        const loadExpenseById = async () => {
            try {
                const res = await fetch(`${hostUrl}/expenses/${id}`);
                if (!res.ok) throw new Error('Failed to fetch expense');
                const data = await res.json();
                setExpense(data)
                setOriginalExpense(data)
            } catch (e) {
                console.error("Error fetching expense:", e);
                toast.error('Unable to load your expense.')
            }
        };
        loadExpenseById();
    }, [id])

    // load user badges
    useEffect(() => {
        const loadUserBadges = async () => {
            try {
                const res = await fetch(userBadgesUrl);
                if (!res.ok) throw new Error('Failed to fetch user badges');
                const data = await res.json();
                setUserBadges(data)
            } catch (e) {
                console.error('Error fetching user badges:', e)
            }
        };
        loadUserBadges()
    }, []);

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
                userId, userId,
                expenseCategories: expenseCategories,
                setExpenseCategories: setExpenseCategories,
                setShowCreateDialog: setShowCreateDialog
            })
            : DeleteCategory({
                value: selectedCategory,
                expenseCategories: expenseCategories,
                retrievedData: expense,
                setExpenseCategories: setExpenseCategories,
                setShowDeleteDialog: setShowDeleteDialog,
                setShowWarningDialog: setShowWarningDialog,
                confirmedDelete: showWarningDialog
            })
    }

    // tip from w3schools to use check for checkbox input
    // save template if it is set to true
    const handleCheckBoxChange = (e) => { setIsChecked(e.target.checked); }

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
                setExpense((prev) => ({
                    ...prev,
                    [name]: value
                }));
        }
    };

    async function insertUserBadges(apiUrl, payload) {
        return fetch(apiUrl, {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
    }

    // save and add expense after pressing "Add Expense" button
    const handleFormSubmit = async (e) => {
        e.preventDefault();

        let { expenseName, categoryId, purchasedDate, paidAmount } = expense;
        let amountPaid = Number(paidAmount)

        if (!expenseName.trim() || !categoryId || !purchasedDate || !paidAmount) return toast.error('Please fill in all fields!')

        if (expenseName.length > 50) return toast.error("Too many characters for a template name. Please shorten to less than or equal to 50 characters")
        if (amountPaid < 1) return toast.error("Please enter an amount of at least $1!");
        if (amountPaid > 1000000) return toast.error("Please enter an amount below $1 million!");

        const timeStamp = new Date().toISOString()

        // convert to string
        let payload = {
            ...expense,
            paidAmount: amountPaid.toFixed(2),
            lastModified: timeStamp
        }; console.log(payload)

        // update expense by ID
        try {
            const res = await fetch(`${hostUrl}/expenses/${id}`, {
                method: 'PUT',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });
            if (!res.ok) throw new Error('Failed to update expense!')

            toast.success('Updated expense successfully!')
        } catch (e) {
            console.error('Error updating expense:', e)
            toast.error('Unable to update the expense.')
            return;
        }

        // check if user's badges is matched with the pre-defined badge id (First Recorder, Record your first expense!)
        let foundFirstRecorderBadge = userBadges.find(badge => badge.badgeId === 'DA4gEvdhS1g')

        // First Recorder badge not unlocked yet
        if (!foundFirstRecorderBadge) {
            payload = {
                badgeId: "DA4gEvdhS1g",
                userId: userId,
                earnedAt: timeStamp,
            };
            try {
                const firstRecorderBadgeRes = await insertUserBadges(userBadgesUrl, payload)
                if (!firstRecorderBadgeRes.ok) throw new Error('Failed to add badge!')
                const updatedFirstRecorderBadge = await firstRecorderBadgeRes.json();

                setUserBadges(currentBadges => [...currentBadges, updatedFirstRecorderBadge])
                BadgeUnlockedToast('Achievement Unlocked!', "First Recorder")
            } catch (e) {
                console.error("Badge creation error:", e);
                toast.error("Expense added, but achievement could not be unlocked.");
            }
        }

        // if saved as template is checked, save expense details as saved template
        if (isChecked) {
            // check if user's badges is matched with the pre-defined badge id (Lazy Human, Saved an expense as Quick Add Template)
            let foundLazyHumanBadge = userBadges.find(badge => badge.badgeId === '3b9Ws2fKg8E')
            payload = {
                badgeId: "3b9Ws2fKg8E",
                userId: userId,
                earnedAt: timeStamp,
            };

            // Lazy Human badge not unlocked yet
            if (!foundLazyHumanBadge) {
                try {
                    const lazyHumanBadgeRes = await insertUserBadges(userBadgesUrl, payload)
                    if (!lazyHumanBadgeRes.ok) throw new Error('Failed to add badge!')
                    const updatedLazyHumanBadge = await lazyHumanBadgeRes.json();

                    setUserBadges(currentBadges => [...currentBadges, updatedLazyHumanBadge])
                    BadgeUnlockedToast('Achievement Unlocked!', "Lazy Human")
                } catch (e) {
                    console.error("Badge creation error:", e);
                    toast.error("Expense added, but achievement could not be unlocked.");
                }
            }

            payload = {
                templateName: expenseName,
                defaultAmount: (amountPaid).toFixed(2),
                categoryId: categoryId,
                userId: "40H5LOCVJI0",
                createdAt: timeStamp,
                lastModified: timeStamp,
            };

            try {
                const res = await insertUserBadges(savedTemplatesUrl, payload)
                if (!res.ok) throw new Error("Failed to add a Saved Template!");
                toast.success('Added expense as Saved Template!')
            } catch (e) {
                console.error('Error adding a Saved Template:', e)
                toast.error('Unable to add a Saved Template')
            }
        }
        await CheckAchievementCollectorBadge(userId, setUserBadges);
        navigate("/expenses")
    }

    const formattedPurchasedDate = () => expense.purchasedDate.split('T')[0]

    return (
        <div className='page-content'>
            {/* sidebar */}
            <QuickAddSideBar
                quickAddTemplate={(template) => PopulateDataFromSavedTemplate(template, setExpense, setHasData)}
                hasExpenseData={hasData}
                expenseCategories={expenseCategories}
                setExpenseCategories={setExpenseCategories}
                userBadges={userBadges}
                userId={userId}
                setUserBadges={setUserBadges}
                checkAchievementCollectorBadge={CheckAchievementCollectorBadge} />
            {/* main content */}
            <main className='main-content-container'>
                {/* page heading + heading container */}
                <div className="main-content-header-container">
                    {/* back button + page heading */}
                    <div className='main-content-header-backbtn'>
                        <BackButton hasData={hasData} navPage={-1} />
                        <PageHeading heading='Update Expense' />
                    </div>
                    <div className="header-container">
                        <span>Little Angel</span>
                        <span>Sign Out</span>
                    </div>
                </div>

                {/* content */}
                <ExpenseForm
                    expense={expense}
                    expenseCategories={expenseCategories}
                    handleChange={handleChange}
                    handleCheckBoxChange={handleCheckBoxChange}
                    isChecked={isChecked}
                    userId={userId}
                    setExpense={setExpense}
                    setIsChecked={setIsChecked}
                    setHasData={setHasData}
                    handleFormSubmit={handleFormSubmit}
                    submitBtnTxt={'Update Expense'}
                    resetBtn={
                        <ResetButton
                            expense={setExpense}
                            isChecked={setIsChecked}
                            hasData={setHasData}
                            userId={userId}
                            originalData={originalExpense} />
                    }
                />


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
export default UpdateExpense;