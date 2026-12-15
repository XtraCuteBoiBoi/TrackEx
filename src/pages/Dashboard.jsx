import SideBar from '../components/SideBar'
import './Dashboard.css'
import PageHeading from '../components/PageHeading';
import DisplayContainer from "../components/DisplayContainer"
import { useState, useEffect } from 'react';
import ProgressBar from '../components/ProgressBar';
import DonutChart from '../components/DonutChart';
import toast from 'react-hot-toast';


const Dashboard = ({ userId }) => {
    const [expenses, setExpenses] = useState([])
    const [expenseCategories, setExpenseCategories] = useState([])
    const [budgets, setBudgets] = useState([])
    const hostUrl = 'http://localhost:5050';

    // load expenses
    useEffect(() => {
        const loadExpense = async () => {
            try {
                const res = await fetch(`${hostUrl}/expenses`);
                if (!res.ok) throw new Error('Failed to fetch expenses')
                const data = await res.json();
                setExpenses(data)
            } catch (e) {
                console.error('Error fetching expenses');
                toast.error('Error fetching expenses')
            };
        };
        loadExpense()
    }, []);

    // load expense categories
    useEffect(() => {
        const loadCategories = async () => {
            try {
                const res = await fetch(`${hostUrl}/expenseCategories`);
                if (!res.ok) throw new Error('Failed to fetch expenses categories')
                const data = await res.json();
                setExpenseCategories(data)
            } catch (e) {
                console.error('Error fetching expense categories');
                toast.error('Error fetching expense categories')
            };
        };
        loadCategories()
    }, []);

    // load budget
    useEffect(() => {
        const loadBudgetLimit = async () => {
            try {
                const res = await fetch(`${hostUrl}/budget`);
                if (!res.ok) throw new Error('Failed to fetch budget')
                const data = await res.json();
                setBudgets(data)
            } catch (e) {
                console.error('Error fetching budget');
                toast.error('Error fetching budget')
            };
        };
        loadBudgetLimit()
    }, []);

    console.log('budget', budgets)

    let budgetLimit = 0;
    let budgetMonths = []
    let dropDownMenuElement = '';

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

    budgets.map((budget) => {
        budgetLimit = budget.budgetLimit
        budgetMonths.push(budget.budgetMonth)
        dropDownMenuElement = <option value={budget.budgetMonth}>{months[budget.budgetMonth]}</option>
    })


    let categoryNames = {};

    expenseCategories.map((category) => {
        categoryNames[category.id] = category.categoryName
    })
    console.log('list', categoryNames)

    let numOfCategoriesOccurance = {};
    let spendAmount = 0;

    expenses.map((expense) => {
        const categoryName = categoryNames[expense.categoryId]
        if (!(categoryName in numOfCategoriesOccurance)) {
            numOfCategoriesOccurance[categoryName] = 1
        } else {
            numOfCategoriesOccurance[categoryName]++
        }
        spendAmount += Number(expense.paidAmount)
    })

    const amountCurrentSpendPercentage = spendAmount / budgetLimit * 100 || 0;
    const amountSpentLeftPercentage = 100 - amountCurrentSpendPercentage || 0;

    console.log('num', numOfCategoriesOccurance)


    // https://www.paulirish.com/2009/random-hex-color-code-snippets/
    function getRandomHex() {
        const hex = Math.floor(Math.random() * 16777215).toString(16);
        return `#${hex.padStart(6, '0')}`;
    }


    let expenseLabels = []
    let hexColours = [];
    let expenseCategoriesPercentage = [];

    Object.entries(numOfCategoriesOccurance).map(([key, value]) => {
        expenseCategoriesPercentage.push(value / expenses.length * 100)
        expenseLabels.push(`${key} (${(value / expenses.length * 100).toFixed(2)}%)`)
        numOfCategoriesOccurance[key]
        hexColours.push(getRandomHex())
    });



    const data = {
        labels: expenseLabels,
        datasets: [
            {
                label: 'No.of expense',
                data: expenseCategoriesPercentage,
                backgroundColor: hexColours,
                borderColor: hexColours,
                borderWidth: 1
            }
        ]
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
                        <span>Little Angel</span>
                        <span>Sign Out</span>
                    </div>
                </div>

                {/* display values */}
                <div className="displayValueContainerWrapper">
                    <DisplayContainer title={'Highest Spent Category'} value={'Food & Drinks'} />
                    <DisplayContainer title={'Average Daily Spending'} value={'$100'} />
                    <DisplayContainer title={'Remaining Budget'} value={'1003.70'} />
                </div>

                {/* charts, set limit, budget progress */}
                <div className='chart-budget-progress-container'>
                    {/* donut chart */}
                    <div className="chart-container">
                        <div className="chart-heading">
                            <span>Spending Breakdown</span>
                            <select>
                                <option value="month">This Month</option>
                                {/* <option value="november">November</option> */}
                                {dropDownMenuElement}
                            </select>
                        </div>

                        <div className="chart-wrapper">
                            <DonutChart data={data} firstRowText={'1920.20'} secondRowText={'Total Spending'} />
                        </div>
                    </div>
                    {/* set budget + budget progress */}
                    <div className='set-budget-budget-progress-container'>
                        <div className='set-budget-container'>
                            <span>
                                Set Budget Limit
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
                        </div>
                        {/* budget progress */}
                        <div className='budget-progress-container'>
                            <div>
                                <span>
                                    Budget Progress
                                </span>
                            </div>
                            <div>
                                <span>
                                    $196.30
                                </span>
                            </div>
                            <div className='progress-container'>
                                <div>
                                    <span>
                                        Spent out of ${budgetLimit}
                                    </span>
                                </div>
                                <div>
                                    {/* <progress value={amountCurrentSpendPercentage} max={amountSpentLeftPercentage} /> */}
                                    <ProgressBar amtSpent={amountCurrentSpendPercentage} budgetLimitAmt={amountSpentLeftPercentage} />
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
                <div>

                </div>

            </main>
        </div>
    )

};
export default Dashboard;