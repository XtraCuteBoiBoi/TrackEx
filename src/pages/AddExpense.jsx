import { useState, useEffect } from 'react';
import { useNavigate } from "react-router";
import PageHeading from '../components/PageHeading';
import QuickAddSideBar from '../components/QuickAddSideBar';
import BackButton from '../components/BackButton';

const AddExpense = () => {
    const navigate = useNavigate();
    const [isChecked, setIsChecked] = useState(false);
    const [hasData, setHasData] = useState(false)
    const [badges, setBadges] = useState([])
    const [expense, setExpense] = useState({
        expenseName: "",
        categoryId: "",
        paidAmount: 0,
        purchasedDate: "",
        userId: "1"
    });

    // get all user badges
    useEffect(() => {
        const loadUserBadges = async () => {
            try {
                const res = await fetch('http://localhost:5050/userBadges');
                if (!res.ok) throw new Error('Failed to retrieve all user badges');
                const badgesData = await res.json();
                setBadges(badgesData);

            } catch (e) {
                console.error('Error fetching user badges')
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
    };

    // save and add expense after pressing "Add Expense" button
    const handleFormSubmit = async (e) => {
        e.preventDefault();

        let { expenseName, categoryId, purchasedDate, paidAmount } = expense;

        if (!expenseName ||
            !categoryId ||
            !purchasedDate ||
            !paidAmount
        ) return alert("Please fill in all fields!");

        if (expenseName.length > 50) return alert("Too many characters for a template name. Please shorten it.")

        console.log(paidAmount)
        if (paidAmount < 1) return alert("Please enter paid amount at least $1 and above")
        if (paidAmount > 1000000) return alert("Please enter a value below 1M, unless you are very rich.")

        const timeStamp = new Date().toISOString()

        // convert to string
        const payload = {
            ...expense,
            paidAmount: String(paidAmount),
            createdAt: timeStamp,
            lastModified: timeStamp
        };

        console.log('payload;', payload)

        const res = await fetch('http://localhost:5050/expenses', {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        if (!res.ok) return alert("Submission Failed! Could not complete the submission.");

        let foundBadge = badges.find(badge => badge.badgeId === 'DA4gEvdhS1g')
        if (!foundBadge) {
            const badgeJSONData = {
                badgeId: "DA4gEvdhS1g",
                userId: expense.userId,
                earnedAt: timeStamp,
                id: "9lUqqujct2a"
            };

            const badgeRes = await fetch('http://localhost:5050/userBadges', {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(badgeJSONData)
            });
            if (!badgeRes.ok) {
                return alert("Failed to add badge!");
            };
            alert("You have achieved 'First Recorder'.")
        }

        alert('Submission Successful!')
        navigate("/expenses")
    }

    // reset all inputs after clicking reset button
    const handleReset = () => {
        const resetExpense = {
            expenseName: "",
            categoryId: "",
            paidAmount: 0,
            purchasedDate: "",
            userId: "1"
        }
        // update expense state variable with the resetExpense variable
        setExpense(resetExpense);
        // change checkbox to false = unticked
        setIsChecked(false);
        // reset hasData so that there is no prompt/alert prompting when there is no data in the inputs
        setHasData(false)
    }


    // populate data after clicking from saved template sidebar
    function populateDataFromSavedTemplate(template) {
        console.log('template', template)
        setExpense((prev) => ({
            ...prev,
            expenseName: template.templateName,
            categoryId: template.categoryId,
            paidAmount: template.defaultAmount
        }));

        setHasData(true)
    }

    const asterickElement = <span>*</span>
    console.log('hasdata', hasData)

    return (
        <div className='page-content'>
            {/* sidebar */}
            <QuickAddSideBar quickAddTemplate={populateDataFromSavedTemplate} hasExpenseData={hasData} />
            {/* main content */}
            <main className='main-content-container'>
                {/* page heading + heading container */}
                <div className="main-content-header-container">
                    {/* back button + page heading */}
                    <div className='main-content-header-backbtn'>
                        <BackButton hasExpenseData={hasData} navPage={'expenses'} />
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
                                        <option value="1">Food & Drinks</option>
                                        <option value="2">Transport</option>
                                        <option value="3">Education</option>
                                        <option value="4">Shopping</option>
                                        <option value="5">Entertainment</option>
                                        <option value="6">Groceries</option>
                                        <option value="7">Medical</option>
                                        <option value="8">Gifts</option>
                                        {/* <option onClick={createNewCategory}>Create New Category</option> */}
                                        {/* dynamically Add value and dropdown menu option */}
                                        <option value="9">Dating</option>
                                        <option value="10">Gaming</option>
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
                        <input type="text" value={expense.userId} hidden readOnly />
                        {/* reset + add expense button */}
                        <div className='call-to-action-button-container'>
                            <button className='reset-btn' onClick={() => handleReset()}>Reset</button>
                            <button className='call-to-action-btn' onClick={(e) => handleFormSubmit(e)}>Add Expense</button>
                        </div>

                    </form>

                </div>

            </main>
        </div>
    );
};
export default AddExpense;