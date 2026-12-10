import { useEffect, useState } from 'react';
import { useNavigate } from "react-router";
import PageHeading from '../components/PageHeading';
import QuickAddSideBar from '../components/QuickAddSideBar';
import BackButton from '../components/BackButton';

const AddExpense = () => {


    return (
        <div className='page-content'>
            {/* sidebar */}
            <QuickAddSideBar />
            {/* main content */}
            <main className='main-content-container'>
                {/* heading container */}
                <div className="main-content-header-container">
                    <div className='main-content-header-backbtn'>
                        <BackButton />
                        {/* page heading */}
                        <PageHeading heading='Add Expense' />
                    </div>
                    <div className="header-container">
                        {/* username */}
                        <span style={{ fontWeight: 600 }}>Little Angel</span>
                        {/* sign out */}
                        <span>Sign Out</span>
                    </div>
                </div>

            </main>
        </div>
    );
};
export default AddExpense;