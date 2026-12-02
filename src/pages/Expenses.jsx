import './Expenses.css'
import PageHeading from '../components/PageHeading';
import SideBar from '../components/SideBar';
import CreateButton from '../components/CreateButton';
import EditButton from '../components/EditButton';
import DeleteButton from '../components/DeleteButton';


const Expenses = () => {
    return(
        <div className='page-content'>
            {/* <SideBar /> */}
            <SideBar />
            <main className='main-content-container'>
                {/* heading container */}
                <div className="main-content-header-container">
                    {/* page heading */}
                    <PageHeading heading='My Expenses' />
                    <div className="side-header-container">
                        {/* username */}
                        <span style={{fontWeight: 600}}>Little Angel</span>
                        {/* sign out */}
                        <span>Sign Out</span>
                    </div>
                </div>
                {/* search bar */}
                <div>
                    <input style={{width: "80%", padding: "0.6rem", borderRadius: "10px"}} type="search" />
                </div>
                {/* total transactions and create expense */}
                <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
                    {/* total trans text */}
                    <div style={{display: "flex", gap: "5px"}}>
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
                    <thead>
                         <tr>
                            <th style={{width: "13%"}}>Date</th>
                            <th>Name</th>
                            <th style={{width: "18%"}}>Category</th>
                            <th style={{width: "13%"}}>Amount ($)</th>
                            <th style={{width: "15%", textAlign: "center"}}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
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
                            <td>5 Nov 2026</td>
                        </tr>
                        <tr>
                            <td>5 Nov 2026</td>
                        </tr>
                        <tr>
                            <td>5 Nov 2026</td>
                        </tr>
                        <tr>
                            <td>5 Nov 2026</td>
                        </tr>
                    </tbody>
                   
                    
                </table>

            </main>
        </div>
    )
};
export default Expenses;