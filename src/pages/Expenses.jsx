import { useEffect, useState } from 'react';
import { useNavigate } from "react-router";
import './Expenses.css'
import PageHeading from '../components/PageHeading';
import SideBar from '../components/SideBar';
import CreateButton from '../components/CreateButton';
import EditButton from '../components/EditButton';
import DeleteButton from '../components/DeleteButton';
import FormattedDate from '../components/FormattedDate';


const Expenses = () => {
    const [expenses, setExpenses] = useState([]);
    const navigate = useNavigate();


    // fetch data
    useEffect(() => {
        const loadExpenses = async () => {
            try {
                const res = await fetch('/db.json');

                if (!res.ok) throw new Error('Failed to fetch expenses');
                const data = await res.json();
                setExpenses(data.expenses.reverse());

            } catch (e) {
                console.error('Error fetching expenses:', e);
            }
        };
        loadExpenses();
    }, []);

    // delete function
    const handleDelete = async (id) => {
        try {
            const res = await fetch('../db.json');
            if (!res.ok) throw new Error('Failed to delete expense');
            // keep expenses that does not meet the given ID using filter
            setExpenses((prev) => prev.filter((s) => s.id !== id));
        } catch (e) {
            console.error('Error deleting expenses:', e)
        }
    }

    // map category from number to text
    let categoryName = {
        '1': 'Food & Drinks',
        '2': 'Transport',
        '3': 'Education',
        '4': 'Shopping',
        '5': 'Entertainment',
        '6': 'Groceries',
        '7': 'Medical',
        '8': 'Gifts',
        '9': 'Dating',
        '10': 'Gaming',
    };

    // store all tr elements in a list
    let trList = [];
    let formattedDate = '';
    let totalSpent = 0;

    for (let i = 0; i < expenses.length; i++) {
        // console.log(expenses[i])
        formattedDate = < FormattedDate inputDate={expenses[i].purchasedDate} />;

        trList.push(
            <tr key={expenses[i].expenseId}>
                <td>{formattedDate}</td>
                <td>{expenses[i].expenseName}</td>
                <td>{categoryName[expenses[i].categoryId]}</td>
                <td>{expenses[i].paidAmount}</td>
                <td>
                    <div className='actions-container'>
                        <EditButton />
                        <DeleteButton />
                    </div>
                </td>
            </tr>)

        totalSpent += Number(expenses[i].paidAmount);
    }

    // console.log('list', trList)



    return (
        <div className='page-content'>
            {/* <SideBar /> */}
            <SideBar />
            {/* main content */}
            <main className='main-content-container'>
                {/* heading container */}
                <div className="main-content-header-container">
                    {/* page heading */}
                    <PageHeading heading='My Expenses' />
                    <div className="side-header-container">
                        {/* username */}
                        <span style={{ fontWeight: 600 }}>Little Angel</span>
                        {/* sign out */}
                        <span>Sign Out</span>
                    </div>
                </div>
                {/* search bar */}
                <div>
                    <input style={{ width: "80%", padding: "0.6rem", borderRadius: "10px" }} type="search" placeholder='Search expense name' />
                </div>
                {/* total transactions and create expense */}
                <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
                    {/* total trans text */}
                    <div style={{ display: "flex", gap: "5px" }}>
                        <span>
                            Transaction(s):
                        </span>
                        <span>
                            ({expenses.length})
                        </span>
                    </div>
                    {/* create expense button */}
                    <div>
                        <CreateButton />
                    </div>
                </div>

                {/* table content */}
                <table border={1} className='expense-table'>
                    {/* heading */}
                    <thead>
                        <tr>
                            <th style={{ width: "10%" }}>Date</th>
                            <th>Name</th>
                            <th style={{ width: "18%" }}>Category</th>
                            <th style={{ width: "13%" }}>Amount ($)</th>
                            <th style={{ width: "12%", textAlign: "center" }}>Actions</th>
                        </tr>
                    </thead>

                    {/* body content */}
                    <tbody>
                        {trList}
                        {/* row record container
                        <tr>
                            <td>30 Nov 2026</td>
                            <td>Tori Q</td>
                            <td>Food & Drinks</td>
                            <td>8.90</td>
                            <td>
                                <div className='actions-container'>
                                    <EditButton />
                                    <DeleteButton />
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>30 Nov 2026</td>
                            <td>Tori Q</td>
                            <td>Food & Drinks</td>
                            <td>8.90</td>
                            <td>
                                <div className='actions-container'>
                                    <EditButton />
                                    <DeleteButton />
                                </div>
                            </td>
                        </tr>

                        <tr>
                            <td>30 Nov 2026</td>
                            <td>Tori Q</td>
                            <td>Food & Drinks</td>
                            <td>8.90</td>
                            <td>
                                <div className='actions-container'>
                                    <EditButton />
                                    <DeleteButton />
                                </div>
                            </td>
                        </tr> */}
                    </tbody>
                    {/* total amt spent */}
                    <tfoot>
                        <tr>
                            <td colSpan={3} style={{ textAlign: "right" }}>Total Amount Spent ($)</td>
                            <td colSpan={2} style={{ fontSize: "26px", fontWeight: "700" }}>{totalSpent.toFixed(2)}</td>
                        </tr>
                    </tfoot>


                </table>

            </main>
        </div>
    )
};
export default Expenses;