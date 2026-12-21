import SideBar from '../components/SideBar'
import './Dashboard.css'
import PageHeading from '../components/PageHeading';
import DisplayContainer from "../components/DisplayContainer"
import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import ProgressBar from '../components/ProgressBar';
import DonutChart from '../components/DonutChart';
import toast from 'react-hot-toast';
import EditButton from '../components/EditButton';
import DeleteButton from '../components/DeleteButton';
import FormattedDate from '../components/FormattedDate';
import DialogPrompt from '../components/DialogPrompt';
import SignOutButton from '../components/SignOutButton';
import UsernameButton from '../components/UsernameButton';


const Dashboard = () => {
    const [expenses, setExpenses] = useState([])
    const [expenseCategories, setExpenseCategories] = useState([])
    const [budgets, setBudgets] = useState([])
    const [selectedExpenseId, setSelectedExpenseId] = useState(null)
    const todayDate = String(new Date().getDate()).padStart(2, "0");
    const todayMonth = String(new Date().getMonth() + 1).padStart(2, "0");
    // const todayMonth = String(11);
    const todayYear = String(new Date().getFullYear());
    const [currentMonth, setCurrentMonth] = useState(todayMonth)
    const [currentYear, setCurrentYear] = useState(todayYear) // create dropdown menu for year if got time
    const [showDialog, setShowDialog] = useState(false);
    const [budgetLimitInput, setBudgetLimitInput] = useState('');
    const hostUrl = 'http://localhost:5050';
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const userId = searchParams.get('id');

    // load expenses
    useEffect(() => {
        const loadExpense = async () => {
            try {
                const res = await fetch(`${hostUrl}/expenses?userId=${userId}`);
                if (!res.ok) throw new Error('Failed to fetch expenses')
                const data = await res.json();
                setExpenses(data)
            } catch (e) {
                console.error('Error fetching expenses');
                toast.error('Error fetching expenses')
            };
        };
        loadExpense()
    }, [userId]);

    // load expense categories
    useEffect(() => {
        const loadCategories = async () => {
            try {
                const res = await fetch(`${hostUrl}/expenseCategories`);
                if (!res.ok) throw new Error('Failed to fetch expenses categories')
                const data = await res.json();
                const filteredExpenseCategories = data.filter((category) => category.userId === null || category.userId === userId)
                setExpenseCategories(filteredExpenseCategories)

            } catch (e) {
                console.error('Error fetching expense categories');
                toast.error('Error fetching expense categories')
            };
        };
        loadCategories()
    }, [userId]);

    // load budgets
    useEffect(() => {
        const loadBudgetLimit = async () => {
            try {
                const res = await fetch(`${hostUrl}/budgets?userId=${userId}`);
                if (!res.ok) throw new Error('Failed to fetch budget')
                const data = await res.json();
                setBudgets(data)
            } catch (e) {
                console.error('Error fetching budget');
                toast.error('Error fetching budget')
            };
        };
        loadBudgetLimit()
    }, [userId]);


    const months = {
        1: 'January',
        2: 'February',
        3: 'March',
        4: 'April',
        5: 'May',
        6: 'June',
        7: 'July',
        8: 'August',
        9: 'September',
        10: 'October',
        11: 'November',
        12: 'December'
    };

    // sort months in desc (nov, oct, sept)
    let sortedDescBudget = budgets.sort((a, b) => b.budgetMonth - a.budgetMonth)

    // create a dynamic dropdown menu and display months using sortedDescBudget
    let dropDownMenu = sortedDescBudget.map((budget) => {
        return (<option key={budget.id} value={budget.budgetMonth}>{months[budget.budgetMonth]}</option>)
    })

    // store as dictionary {id: category name}
    let categoryNames = {};
    expenseCategories.forEach((category) => categoryNames[category.id] = category.categoryName)

    // filter expenses based on current month and current year
    const filteredCurrentMonthExpense = expenses.filter((expense) => {
        let filteredDate = new Date(expense.purchasedDate).toLocaleDateString("en-SG", {
            month: "2-digit",
            year: "numeric"
        });

        let [month, year] = filteredDate.split('/')
        if (month === currentMonth.toString() && year === currentYear.toString()) {
            return true
        } else {
            return false
        }
    });

    // {category name : 1}
    let numOfCategoriesOccurance = {};
    let spendAmount = 0;

    // store num of category occurances
    filteredCurrentMonthExpense.forEach((expense) => {
        const categoryName = categoryNames[expense.categoryId]
        if (!(categoryName in numOfCategoriesOccurance)) {
            numOfCategoriesOccurance[categoryName] = 1
        } else {
            numOfCategoriesOccurance[categoryName]++
        }
        spendAmount += Number(expense.paidAmount)
    })

    let highestSpentCategoryName = 'No Category';
    let highestSpentCategoryValue = 0;

    // check for highest category count
    for (let [categoryName, count] of Object.entries(numOfCategoriesOccurance)) {
        // if found highest count, assign value and category name to variables
        if (highestSpentCategoryValue < count) {
            highestSpentCategoryValue = count;
            highestSpentCategoryName = categoryName
        }
    }


    let totalDailySpending = 0
    let numOfExpenses = 0;

    // find expenses that matches today date, and use month and year as additional enforcements
    filteredCurrentMonthExpense.forEach((expense) => {
        let formattedDate = expense.purchasedDate.split('T')[0].split('-')
        let [year, month, date] = formattedDate

        if (date === todayDate && month === todayMonth && year === todayYear) {
            totalDailySpending += Number(expense.paidAmount)
            numOfExpenses += 1
        }
    })

    let averageDailySpending = totalDailySpending / numOfExpenses || 0

    let expenseLabels = [] // used for display text as chart legends
    let hexColours = []; // used for displaying colours in the Donut chart
    let expenseCategoriesPercentage = []; // used for displaying percentage beside category name in chart legends

    // generate random hex colours to display categories in donut chart
    function getRandomHex() {
        const hex = Math.floor(Math.random() * 16777215).toString(16);
        return `#${hex.padStart(6, '0')}`;
    }

    Object.entries(numOfCategoriesOccurance).map(([key, value]) => {
        expenseCategoriesPercentage.push(value / filteredCurrentMonthExpense.length * 100)
        expenseLabels.push(`${key} (${(value / filteredCurrentMonthExpense.length * 100).toFixed(2)}%)`)
        hexColours.push(getRandomHex())
    });

    const data = {
        labels: expenseLabels,
        datasets: [
            {
                label: 'Category Percentage',
                data: expenseCategoriesPercentage,
                backgroundColor: hexColours,
                borderColor: hexColours,
                borderWidth: 1
            }
        ]
    }

    // find budgetLimit that has the same month and year
    let budgetLimit = Number(budgets.find((budget) => budget.budgetMonth == currentMonth && budget.budgetYear == currentYear)?.budgetLimit || 0);

    // display confirmation prompt
    const displayDialog = (expenseId) => {
        setShowDialog(true);
        setSelectedExpenseId(expenseId)
        if (expenseId === null) {
            setBudgetLimitInput(budgetLimit.toFixed(2));
        }
    }

    // cancel button in confirmation prompt
    const handleCancel = () => {
        setShowDialog(false)
        setBudgetLimitInput('');
        setSelectedExpenseId(null)
    };

    // delete button in confirmaiton prompt
    const handleConfirmSetBudgetLimit = () => {
        handleSetBudget()
    }

    const handleSetBudget = async () => {
        try {
            const foundBudget = budgets.find((budget) => budget.budgetMonth == currentMonth && budget.budgetYear == currentYear)

            const budgetLimitJSONData = {
                budgetLimit: String(budgetLimitInput === '' ? budgetLimit : budgetLimitInput),
                budgetMonth: currentMonth,
                budgetYear: currentYear,
                userId: userId,
            }
            if (foundBudget) {
                const res = await fetch(`${hostUrl}/budgets/${foundBudget.id}`, {
                    method: 'PUT',
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(budgetLimitJSONData)
                })
                if (!res.ok) throw new Error('Failed to update budget limit');

                const data = await res.json();

                // update budgets if found same budget ID, else keep the orignal budget
                setBudgets(budgets.map((budget) => budget.id === data.id ? data : budget));
                setShowDialog(false);

                toast.success('Updated budget limit successfully!')
            } else {
                const res = await fetch(`${hostUrl}/budgets`, {
                    method: 'POST',
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(budgetLimitJSONData)
                });

                if (!res.ok) throw new Error('Failed to create budget');

                const data = await res.json();

                setBudgets((prev) => [...prev, data]);
                setShowDialog(false)

                toast.success('Created budget successfully!');
            }


        } catch (e) {
            console.error('Error updating budget limit:', e);
            toast.error('Unable to update the budget limit');
        }

    }

    let remainingBudget = budgetLimit - spendAmount

    // display percentage text (e.g. 20% left)
    const amountCurrentSpendPercentage = spendAmount / budgetLimit * 100;
    const amountSpentLeftPercentage = 100 - amountCurrentSpendPercentage;

    // delete button in confirmaiton prompt
    const handleConfirmDelete = () => {
        handleDelete(selectedExpenseId)
    }

    // delete function
    const handleDelete = async (id) => {
        try {
            const res = await fetch(`http://localhost:5050/expenses/${id}`, {
                method: "DELETE"
            });
            if (!res.ok) throw new Error('Failed to delete expense');
            // keep expenses that does not meet the given ID using filter
            setExpenses((prev) => prev.filter((s) => s.id !== id));
            toast.success('Deleted expense successfully!')

            setShowDialog(false)
            setSelectedExpenseId(null)
        } catch (e) {
            console.error('Error deleting expense:', e)
            toast.error("Unable to delete an expense.");
        }
    }

    // store all tr elements in a list
    let trList = [];
    let formattedDate = '';

    let i = 0;
    // sort list from latest to oldest using purchased date
    let sortedExpenses = [...expenses].reverse().sort((a, b) => b.purchasedDate.localeCompare(a.purchasedDate))

    while (i < 5 && i < sortedExpenses.length) {
        let expense = sortedExpenses[i]
        formattedDate = < FormattedDate inputDate={expense.purchasedDate} />;

        trList.push(
            <tr key={expense.id}>
                <td>{formattedDate}</td>
                <td>{expense.expenseName}</td>
                <td>{categoryNames[expense.categoryId]}</td>
                <td>{expense.paidAmount}</td>
                <td>
                    <div className='actions-container'>
                        <EditButton onClick={() => navigate(`/edit-expense/${expense.id}?id=${userId}`)} />
                        <DeleteButton onClick={() => displayDialog(expense.id)} />
                    </div>
                </td>
            </tr>)
        i++;
    };

    const handleMonthChange = (e) => {
        setCurrentMonth(e.target.value);
        setBudgetLimitInput('');
        setSearchParams((searchParams) => {
            searchParams.set("month", months[e.target.value].toLowerCase())
            return searchParams;
        })
    }


    return (
        <div className='page-content'>
            {/* sidebar */}
            <SideBar />
            {/* main content */}
            <main className='main-content-container'>
                {/* page heading + heading container */}
                <div className="main-content-header-container">
                    <PageHeading heading='Dashboard' />
                    <div className="header-container">
                        <UsernameButton />
                        <SignOutButton />
                    </div>
                </div>

                {/* display values */}
                <div className="displayValueContainerWrapper">
                    <DisplayContainer title={'Highest Expense Category'} value={highestSpentCategoryName} />
                    <DisplayContainer title={'Average Daily Spending'} value={`$${(averageDailySpending).toFixed(2)}`} />
                    <DisplayContainer title={'Remaining Monthly Budget'} value={`$${(remainingBudget).toFixed(2)}`} />
                </div>

                {/* charts, set limit, budget progress */}
                <div className='chart-budget-progress-container'>
                    {/* donut chart */}
                    <div className="chart-container">
                        <div className="chart-heading">
                            <span>Spending Breakdown</span>
                            <select value={currentMonth} onChange={(e) => handleMonthChange(e)}>
                                {dropDownMenu}
                            </select>
                        </div>

                        <div className="chart-wrapper">
                            <DonutChart
                                data={data}
                                firstRowText={spendAmount.toFixed(2)}
                                secondRowText={'Total Spending'} />
                        </div>
                    </div>
                    {/* set budget + budget progress */}
                    <div className='set-budget-budget-progress-container'>
                        <form className='set-budget-container' onClick={() => displayDialog(null)}>
                            <span>
                                {budgets.length > 0
                                    ?
                                    'Update '
                                    :
                                    'Set '
                                }
                                Monthly Budget Limit

                            </span>
                            <span>
                                <svg viewBox="-19.04 0 75.804 75.804" xmlns="http://www.w3.org/2000/svg" fill="#000000"
                                    stroke="#000000" strokeWidth="1.51608">
                                    <g id="SVGRepo_bgCarrier" strokeWidth="0" />
                                    <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round" stroke="#CCCCCC"
                                        strokeWidth="0.454824" />
                                    <g id="SVGRepo_iconCarrier">
                                        <g id="Group_65" data-name="Group 65" transform="translate(-831.568 -384.448)">
                                            <path id="Path_57" data-name="Path 57"
                                                d="M833.068,460.252a1.5,1.5,0,0,1-1.061-2.561l33.557-33.56a2.53,2.53,0,0,0,0-3.564l-33.557-33.558a1.5,
                                            1.5,0,0,1,2.122-2.121l33.556,33.558a5.53,5.53,0,0,1,0,7.807l-33.557,33.56A1.5,1.5,0,0,1,833.068,460.252Z"
                                                fill="#000000" /> </g> </g>
                                </svg>
                            </span>
                        </form>
                        {/* budget progress */}
                        <div className='budget-progress-container'>
                            <div>
                                <span>
                                    Budget Progress
                                </span>
                            </div>
                            <div>
                                <span>
                                    ${(spendAmount).toFixed(2)}
                                </span>
                            </div>
                            <div className='progress-container'>
                                <div>
                                    <span>
                                        Spent out of ${budgetLimit}
                                    </span>
                                </div>
                                <div>
                                    <ProgressBar value={spendAmount} max={budgetLimit} />
                                </div>
                                <div className='progress-percentage'>
                                    <span>
                                        {amountCurrentSpendPercentage.toFixed(0)}% spent
                                    </span>
                                    <span>
                                        {amountSpentLeftPercentage.toFixed(0)}% left
                                    </span>
                                </div>

                            </div>
                        </div>
                    </div>

                </div>


                {/* recent transactions */}
                <div className="recent-transactions-wrapper">
                    <div className="recent-transactions-container">
                        <span>Recent Transactions</span>
                        <button onClick={() => navigate(`/expenses?id=${userId}`)}>View All</button>
                    </div>

                    {/* table content */}
                    <table border={1} className='expense-table' style={{ borderTopLeftRadius: "0px", borderTopRightRadius: "0px" }}>
                        {/* heading */}
                        <thead>
                            <tr>
                                <th style={{ width: "16%" }}>Purchased Date</th>
                                <th>Name</th>
                                <th style={{ width: "18%" }}>Category</th>
                                <th style={{ width: "13%" }}>Amount ($)</th>
                                <th style={{ width: "12%", textAlign: "center" }}>Actions</th>
                            </tr>
                        </thead>

                        {/* body content */}
                        <tbody>
                            {trList}
                            <tr className="add-space-row"><td colSpan={5}></td></tr>
                        </tbody>

                    </table>
                </div>
                {/* update budget limit */}
                {showDialog && !selectedExpenseId && (
                    <DialogPrompt
                        hasCancelled={handleCancel}
                        hasConfirmed={handleConfirmSetBudgetLimit}
                        title={budgets.length > 0
                            ? 'Update Budget Limit'
                            : 'Set Budget Limit'
                        }
                        content={
                            <>
                                <input
                                    className='confirmation-prompt-input'
                                    type="number"
                                    value={budgetLimitInput}
                                    onChange={(e) => setBudgetLimitInput(e.target.value)}
                                    placeholder='$1200'
                                    required />
                            </>
                        }
                        confirmedText={'Set Budget Limit'} />
                )}
                {/* delete expense */}
                {showDialog && selectedExpenseId && (
                    <DialogPrompt
                        hasCancelled={handleCancel}
                        hasConfirmed={handleConfirmDelete}
                        title={'Delete Record'}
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
                )}




            </main>
        </div>
    )

};
export default Dashboard;