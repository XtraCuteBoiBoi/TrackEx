import { useEffect, useState } from 'react';
import { useNavigate, NavLink } from "react-router";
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
                const res = await fetch('http://localhost:5050/expenses');

                if (!res.ok) throw new Error('Failed to fetch expenses');
                const data = await res.json();
                setExpenses(data.reverse());

            } catch (e) {
                console.error('Error fetching expenses:', e);
            }
        };
        loadExpenses();
    }, []);

    // delete function
    const handleDelete = async (id) => {
        try {
            const res = await fetch(`http://localhost:5050/expenses/${id}`, {
                method: "DELETE"
            });
            if (!res.ok) throw new Error('Failed to delete expense');
            // keep expenses that does not meet the given ID using filter
            setExpenses((prev) => prev.filter((s) => s.id !== id));
        } catch (e) {
            console.error('Error deleting expenses:', e)
        }
    }

    // map category from id to value
    let categoryName = {
        'WdsZGXF95Ik': 'Food & Drinks',
        'qFj3F7Q9jZU': 'Transport',
        'Vv8g2kzJ2pE': 'Education',
        'oJzt0HCM-tc': 'Shopping',
        'qp1OqH79I58': 'Entertainment',
        'zovhu_x7Vmk': 'Groceries',
        'sAQ0SSbPhO0': 'Medical',
        'jjZ-7gl2QsE': 'Gifts',
        'MTW1u4nhgiw': 'Dating',
        'tlLG8-mNjKk': 'Gaming',
    };

    // store all tr elements in a list
    let trList = [];
    let formattedDate = '';
    let totalSpent = 0;

    for (let i = 0; i < expenses.length; i++) {
        formattedDate = < FormattedDate inputDate={expenses[i].purchasedDate} />;

        trList.push(
            <tr key={expenses[i].id}>
                <td>{formattedDate}</td>
                <td>{expenses[i].expenseName}</td>
                <td>{categoryName[expenses[i].categoryId]}</td>
                <td>{expenses[i].paidAmount}</td>
                <td>
                    <div className='actions-container'>
                        <EditButton onClick={() => navigate(`/edit-expense/${expenses[i].id}`)} />

                        <DeleteButton onClick={() => handleDelete(expenses[i].id)} />
                    </div>
                </td>
            </tr>)

        totalSpent += Number(expenses[i].paidAmount);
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

                {/* badge toast notification */}
                <div className='badge-toast-notification'>
                    hello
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
                            Transactions:
                        </span>
                        <span>
                            ({expenses.length})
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

            </main>
        </div>
    )
};
export default Expenses;