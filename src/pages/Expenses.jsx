import toast from "react-hot-toast";
import { useEffect, useState } from 'react';
import { useNavigate } from "react-router";
import './Expenses.css'
import PageHeading from '../components/PageHeading';
import SideBar from '../components/SideBar';
import CreateButton from '../components/CreateButton';
import EditButton from '../components/EditButton';
import DeleteButton from '../components/DeleteButton';
import FormattedDate from '../components/FormattedDate';
import DialogPrompt from '../components/DialogPrompt';


const Expenses = () => {
    const [expenses, setExpenses] = useState([]);
    const [showDialog, setShowDialog] = useState(false)
    const [selectedExpenseId, setSelectedExpenseId] = useState(null)
    const [searchExpense, setSearchExpense] = useState('')
    const [expenseCategories, setExpenseCategories] = useState([])
    const navigate = useNavigate();

    const hostUrl = 'http://localhost:5050'
    const expensesUrl = `${hostUrl}/expenses`;
    const expenseCategoriesUrl = `${hostUrl}/expenseCategories`;

    // fetch data
    useEffect(() => {
        const loadExpenses = async () => {
            try {
                const res = await fetch(expensesUrl);
                if (!res.ok) throw new Error('Failed to fetch expenses');
                const data = await res.json();
                setExpenses(data.reverse());
            } catch (e) {
                console.error('Error fetching expenses:', e);
            }
        };
        loadExpenses();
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

    // display confirmation prompt
    const displayDialog = (expenseId) => {
        setShowDialog(true);
        setSelectedExpenseId(expenseId)
    }

    // cancel button in confirmation prompt
    const handleCancel = () => {
        setShowDialog(false)
        setSelectedExpenseId(null)
    };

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
            navigate('/expenses')

            setShowDialog(false)
            setSelectedExpenseId(null)
        } catch (e) {
            console.error('Error deleting expense:', e)
            toast.error("Unable to delete an expense.");
        }
    }

    let categoryNames = {};

    expenseCategories.forEach((category) => {
        return categoryNames[category.id] = category.categoryName
    })

    // map category from id to value
    // let categoryName = {
    //     'WdsZGXF95Ik': 'Food & Drinks',
    //     'qFj3F7Q9jZU': 'Transport',
    //     'Vv8g2kzJ2pE': 'Education',
    //     'oJzt0HCM-tc': 'Shopping',
    //     'qp1OqH79I58': 'Entertainment',
    //     'zovhu_x7Vmk': 'Groceries',
    //     'sAQ0SSbPhO0': 'Medical',
    //     'jjZ-7gl2QsE': 'Gifts',
    //     'MTW1u4nhgiw': 'Dating',
    //     'tlLG8-mNjKk': 'Gaming',
    // };

    let filteredExpenses = expenses.filter((expense) => {
        return expense.expenseName.toLowerCase().includes(searchExpense.toLowerCase());
    });

    filteredExpenses = [...filteredExpenses].sort((a, b) => b.purchasedDate.localeCompare(a.purchasedDate))

    // store all tr elements in a list
    let trList = [];
    let formattedDate = '';
    let totalSpent = 0;

    if (filteredExpenses.length === 0) {
        trList.push(
            <tr key="no-expense">
                <td colSpan={5} style={{ textAlign: "center" }}>No expense found</td>
            </tr>
        )
    } else {
        for (let i = 0; i < filteredExpenses.length; i++) {
            let expense = filteredExpenses[i]
            formattedDate = < FormattedDate inputDate={expense.purchasedDate} />;


            trList.push(

                filteredExpenses.length > 0 ?
                    <tr key={expense.id}>
                        <td>{formattedDate}</td>
                        <td>{expense.expenseName}</td>
                        <td>{categoryNames[expense.categoryId]}</td>
                        <td>{expense.paidAmount}</td>
                        <td>
                            <div className='actions-container'>
                                <EditButton onClick={() => navigate(`/edit-expense/${expense.id}`)} />
                                {/* <DeleteButton onClick={displayDialog} setExpenses={setExpenses} expenseId={expense.id} hasConfirmedDelete={confirmedDelete} /> */}
                                <DeleteButton onClick={() => displayDialog(expense.id)} />
                            </div>
                        </td>
                    </tr>
                    : noExpenseSearched
            )

            totalSpent += Number(expense.paidAmount);
        }
    }



    return (
        <div className='page-content'>
            {/* sidebar */}
            <SideBar />
            {/* main content */}
            <main className='main-content-container'>
                {/* page heading + heading container */}
                <div className="main-content-header-container">
                    <PageHeading heading='My Expenses' />
                    <div className="header-container">
                        <span>Little Angel</span>
                        <span>Sign Out</span>
                    </div>
                </div>

                {/* search bar */}
                <div className="search-expense-container">
                    <input type="search" onChange={(e) => setSearchExpense(e.target.value)} placeholder='Search expense name' />
                </div>
                {/* total transactions and create expense */}
                <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
                    {/* total trans text */}
                    <div style={{ display: "flex", gap: "5px" }}>
                        <span>
                            Transactions:
                        </span>
                        <span>
                            ({filteredExpenses.length})
                        </span>
                    </div>
                    {/* create expense button */}
                    <div>
                        <CreateButton onClick={() => navigate('/add-expense')} />
                    </div>
                </div>

                {/* table content */}
                <table border={1} className='expense-table'>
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
                    {/* total amt spent */}
                    <tfoot>
                        <tr>
                            <td colSpan={3} style={{ textAlign: "right" }}>Total Spent ($)</td>
                            <td colSpan={2} style={{ fontSize: "26px", fontWeight: "700" }}>{totalSpent.toFixed(2)}</td>
                        </tr>
                    </tfoot>

                </table>

                {showDialog && (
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
export default Expenses;