import { useEffect, useState } from 'react';
import './Expenses.css'
import PageHeading from '../components/PageHeading';
import SideBar from '../components/SideBar';
import CreateButton from '../components/CreateButton';
import EditButton from '../components/EditButton';
import DeleteButton from '../components/DeleteButton';


const Expenses = () => {
    const [expenses, setExpenses] = useState([])

    useEffect(() => {
        const loadExpenses = async () => {
            try {
                const res = await fetch('../db.json');

                if (!res.ok) throw new Error('Failed to fetch expenses');
                const data = await res.json();
                console.log('res', data.expenses)
                setExpenses(data);
            } catch (e) {
                console.error('Error fetching expenses:', e);
            }
        };
        loadExpenses();
    }, [])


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
                            (5)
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
                            <th style={{ width: "13%" }}>Date</th>
                            <th>Name</th>
                            <th style={{ width: "18%" }}>Category</th>
                            <th style={{ width: "13%" }}>Amount ($)</th>
                            <th style={{ width: "12%", textAlign: "center" }}>Actions</th>
                        </tr>
                    </thead>
                    {/* body content */}
                    <tbody>
                        {/* row record container */}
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
                        </tr>
                    </tbody>
                    {/* total amt spent */}
                    <tfoot>
                        <tr>
                            <td colSpan={3} style={{ textAlign: "right" }}>Total Amount Spent ($)</td>
                            <td colSpan={2} style={{ fontSize: "26px", fontWeight: "700" }}>200.00</td>
                        </tr>
                    </tfoot>


                </table>

            </main>
        </div>
    )
};
export default Expenses;