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
import DialogPrompt from '../components/DialogPrompt';


const UpdateExpense = ({ userId }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [userBadges, setUserBadges] = useState([])
    const [isChecked, setIsChecked] = useState(false);
    const [hasData, setHasData] = useState(true)
    const [originalExpense, setOriginalExpense] = useState([])
    const [showDialog, setShowDialog] = useState(false)
    const [newCategory, setNewCategory] = useState(null)
    const [expenseCategories, setExpenseCategories] = useState([])
    const [expense, setExpense] = useState({
        expenseName: "",
        categoryId: "",
        paidAmount: 0,
        purchasedDate: "",
        userId: userId
    })

    const hostUrl = 'http://localhost:5050'
    const savedTemplatesUrl = `${hostUrl}/savedTemplates`;
    const userBadgesUrl = `${hostUrl}/userBadges`;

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
    }, [])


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
    }, [expenseCategories])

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
        } catch (e) {
            console.error('Error deleting expense:', e)
            toast.error("Unable to delete an expense.");
        }
    }
    // tip from w3schools to use check for checkbox input
    // save template if it is set to true
    const handleCheckBoxChange = (e) => { setIsChecked(e.target.checked); }

    // update the form state whenever an input changes
    const handleChange = (e) => {

        if (e.target.value === 'create-category') {
            setShowDialog(true)
            displayDialog()
        }

        setHasData(true)
        // e.target refers to the input element that triggered the event (e.g. name="expenseName", value ="Buy Gift")
        const { name, value } = e.target;

        // [name] = use value that is currently stored inside the variable name as the property name.
        setExpense((prev) => ({
            ...prev,
            [name]: value
        }));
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

        if (expenseName.length > 50) return toast.error("Too many characters for an expense name. Please shorten it.")
        if (amountPaid < 1) return toast.error("Please enter an amount of at least $1!");
        if (amountPaid > 1000000) return toast.error("Please enter an amount below $1 million!");

        const timeStamp = new Date().toISOString()

        // convert to string
        let payload = {
            ...expense,
            paidAmount: amountPaid.toFixed(2),
            lastModified: timeStamp
        };

        // update expense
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
                const res = await insertUserBadges(savedTemplatesUrl, payload);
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

    const asterickElement = <span>*</span>
    const formattedPurchasedDate = () => expense.purchasedDate.split('T')[0]

    return (
        <div className='page-content'>
            {/* sidebar */}
            <QuickAddSideBar
                quickAddTemplate={(template) => PopulateDataFromSavedTemplate(template, setExpense, setHasData)}
                hasExpenseData={hasData}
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
                        {/* https://programmingarehard.com/2025/01/13/maybe-dont-navigate-1.html/ */}
                        {/* "-1" to go previous page dynamic based web history */}
                        <BackButton hasData={hasData} navPage={-1} />
                        <PageHeading heading='Update Expense' />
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
                                    <label htmlFor="expenseName">
                                        <div className='input-label-container'>
                                            <span>
                                                Name
                                            </span>
                                            {asterickElement}
                                        </div>
                                    </label>
                                    <input id='expenseName' name='expenseName' value={expense.expenseName} onChange={handleChange} placeholder='Expense Name' required />
                                </div>
                            </div>
                            {/* category + purchased date */}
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
                                    <select name="categoryId" id="categoryId" value={expense.categoryId} onChange={handleChange} required>
                                        <option value="">Select Category</option>
                                        <option value="WdsZGXF95Ik">Food & Drinks</option>
                                        <option value="qFj3F7Q9jZU">Transport</option>
                                        <option value="Vv8g2kzJ2pE">Education</option>
                                        <option value="oJzt0HCM">Shopping</option>
                                        <option value="qp1OqH79I58">Entertainment</option>
                                        <option value="zovhu_x7Vmk">Groceries</option>
                                        <option value="sAQ0SSbPhO0">Medical</option>
                                        <option value="jjZ-7gl2QsE">Gifts</option>
                                        {/* dynamically Add value and dropdown menu option */}
                                        <option value="MTW1u4nhgiw">Dating</option>
                                        <option value="tlLG8-mNjKk">Gaming</option>
                                    </select>
                                </div>
                                <div className='individual-label-input-container'>
                                    <label htmlFor="purchasedDate">
                                        <div className='input-label-container'>
                                            <span>
                                                Purchased Date
                                            </span>
                                            {asterickElement}
                                        </div>
                                    </label>
                                    <input id='purchasedDate' type="date" name='purchasedDate' max="2028-12-31" value={formattedPurchasedDate()} onChange={handleChange} required />
                                </div>
                            </div>
                            {/* price */}
                            <div className='row-container'>
                                <div className='individual-label-input-container'>
                                    <label htmlFor="paidAmount">
                                        <div className='input-label-container'>
                                            <span>
                                                Paid Amount ($)
                                            </span>
                                            {asterickElement}
                                        </div>
                                    </label>
                                    <input type="number" id="paidAmount" name='paidAmount' value={expense.paidAmount} onChange={handleChange} step="0.01" placeholder="1.00" required />
                                </div>
                            </div>
                            {/* checkbox */}
                            <div className='checkbox-save-template'>
                                <input type="checkbox" id="saveTemplate" onChange={handleCheckBoxChange} checked={isChecked} />
                                <label htmlFor="saveTemplate">Save as Quick Add Template</label>
                            </div>
                        </div>
                        {/* userid */}
                        <input type="text" value={userId} hidden readOnly />
                        {/* reset + add expense button */}
                        <div className='call-to-action-button-container'>
                            <ResetButton
                                expense={setExpense}
                                isChecked={setIsChecked}
                                hasData={setHasData}
                                userId={userId}
                                originalData={originalExpense} />
                            <button className='call-to-action-btn' onClick={(e) => handleFormSubmit(e)}>Update Expense</button>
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
export default UpdateExpense;