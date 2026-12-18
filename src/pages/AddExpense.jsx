import { useEffect, useState } from 'react';
import { useNavigate } from "react-router";
import PageHeading from '../components/PageHeading';
import QuickAddSideBar from '../components/QuickAddSideBar';
import BackButton from '../components/BackButton';
import ResetButton from "../components/ResetButton"
import BadgeUnlockedToast from '../components/BadgeUnlockedToast';
import toast from 'react-hot-toast';

const AddExpense = ({ userId }) => {
    const navigate = useNavigate();
    const [userBadges, setUserBadges] = useState([])
    const [isChecked, setIsChecked] = useState(false);
    const [hasData, setHasData] = useState(false)
    const [earnedBadges, setEarnedBadges] = useState([])
    const [expense, setExpense] = useState({
        expenseName: "",
        categoryId: "",
        paidAmount: 0,
        purchasedDate: "",
        userId: userId
    });

    // load user badges
    useEffect(() => {
        const loadUserBadges = async () => {
            try {
                const res = await fetch('http://localhost:5050/userBadges');
                if (!res.ok) throw new Error('Failed to fetch user badges');
                const data = await res.json();
                setUserBadges(data)
                setEarnedBadges(data)
            } catch (e) {
                console.error('Error fetching user badges:', e)
            }
        };
        loadUserBadges()
    }, [])

    // tip from w3schools to use check for checkbox input
    // save template if it is set to true
    const handleCheckBoxChange = (e) => {
        setIsChecked(e.target.checked);
    }

    // update the form state whenever an input changes
    const handleChange = (e) => {
        setHasData(true)
        // e.target refers to the input element that triggered the event (e.g. name="expenseName", value ="Buy Gift")
        const { name, value } = e.target;

        // [name] = use value that is currently stored inside the variable name as the property name.
        setExpense((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    async function insertUserBadges(apiUrl, payload) {
        return fetch(apiUrl, {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
    }

    // achievement collector badge
    const checkAchievementCollectorBadge = async (badges) => {
        // check if user badge has achieved "Achievement Collector, Unlocked 3 achievements"
        let foundAchievementCollectorBadge = userBadges.find(badge => badge.badgeId === 'sq06s6fEJPg');

        if (foundAchievementCollectorBadge || badges.length < 3) return;
        const timeStamp = new Date().toISOString()

        // Achievement Collector badge not unlocked yet
        if (!foundAchievementCollectorBadge && badges.length >= 3) {
            const payload = {
                badgeId: "sq06s6fEJPg",
                userId: userId,
                earnedAt: timeStamp,
            };

            try {
                const achievementCollectorBadgeRes = await insertUserBadges('http://localhost:5050/userBadges', payload)
                if (!achievementCollectorBadgeRes.ok) throw new Error('Failed to add badge!')
                const updatedAchievementCollectorBadge = await achievementCollectorBadgeRes.json();

                setUserBadges(currentBadges => [...currentBadges, updatedAchievementCollectorBadge]);
                BadgeUnlockedToast('Achievement Unlocked!', "Achievement Collector")
            } catch (e) {
                console.error("Badge creation error:", e);
                toast.error("Expense added, but achievement could not be unlocked.");
            }
        }
    };

    // save and add expense after pressing "Add Expense" button
    const handleFormSubmit = async (e) => {
        e.preventDefault();

        let { expenseName, categoryId, purchasedDate, paidAmount } = expense;
        let amountPaid = Number(paidAmount)

        if (!expenseName.trim() ||
            !categoryId ||
            !purchasedDate ||
            !paidAmount
        ) return toast.error('Please fill in all fields!')

        if (expenseName.length > 50) return alert("Too many characters for a template name. Please shorten it.")

        if (amountPaid < 1) return toast.error("Please enter an amount of at least $1!");
        if (amountPaid > 1000000) return toast.error("Please enter an amount below $1 million!");

        const timeStamp = new Date().toISOString()

        // convert to string
        let payload = {
            ...expense,
            paidAmount: String(amountPaid),
            createdAt: timeStamp,
            lastModified: timeStamp
        };

        const hostUrl = 'http://localhost:5050'
        const savedTemplatesUrl = `${hostUrl}/savedTemplates`;
        const userBadgesUrl = `${hostUrl}/userBadges`;

        // add expense
        try {
            const res = await insertUserBadges(`${hostUrl}/expenses`, payload)
            if (!res.ok) throw new Error("Failed to add an expense!");
            toast.success('Added expense successfully!')
        } catch (e) {
            console.error('Error adding an expense:', e);
            toast.error("Unable to add an expense");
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
                setEarnedBadges(prev => [...prev, updatedFirstRecorderBadge])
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
                    setEarnedBadges((prev) => [...prev, updatedLazyHumanBadge])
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

        // fetch latest badges
        const badgeRes = await fetch('http://localhost:5050/userBadges');
        if (!badgeRes.ok) throw new Error('Failed to fetch updated badges');

        const latestBadges = await badgeRes.json();
        await checkAchievementCollectorBadge(latestBadges);

        navigate("/expenses")
    }

    // populate data after clicking from saved template sidebar
    function populateDataFromSavedTemplate(template) {
        setExpense((prev) => ({
            ...prev,
            expenseName: template.templateName,
            categoryId: template.categoryId,
            paidAmount: template.defaultAmount
        }));
        setHasData(true)
    }
    const asterickElement = <span>*</span>

    return (
        <div className='page-content'>
            {/* sidebar */}
            <QuickAddSideBar
                quickAddTemplate={populateDataFromSavedTemplate}
                hasExpenseData={hasData}
                expenseList={expense}
                userBadges={userBadges}
                userId={userId}
                setEarnedBadges={setEarnedBadges}
                checkAchievementCollectorBadge={checkAchievementCollectorBadge} />
            {/* main content */}
            <main className='main-content-container'>
                {/* page heading + heading container */}
                <div className="main-content-header-container">
                    {/* back button + page heading */}
                    <div className='main-content-header-backbtn'>
                        <BackButton hasExpenseData={hasData} navPage={'/expenses'} />
                        <PageHeading heading='Add Expense' />
                    </div>
                    <div className="header-container">
                        <span>Little Angel</span>
                        <span>Sign Out</span>
                    </div>
                </div>

                {/* content */}
                <div>
                    <form>
                        {/* label and inputs */}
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
                                    <input id='purchasedDate' type="date" name='purchasedDate' max="2028-12-31" value={expense.purchasedDate} onChange={handleChange} required />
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
                                    <input type="number" id="paidAmount" name='paidAmount' value={expense.paidAmount} onChange={handleChange} step="0.01" placeholder="Enter in 2 decimal places (e.g. 1.00)" required />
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
                            <ResetButton expense={setExpense} isChecked={setIsChecked} hasData={setHasData} userId={userId} />
                            <button className='call-to-action-btn' onClick={(e) => handleFormSubmit(e)}>Add Expense</button>
                        </div>

                    </form>

                </div>

            </main>
        </div>
    );
};
export default AddExpense;