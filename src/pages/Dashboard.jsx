import SideBar from '../components/SideBar'
import './Dashboard.css'
import PageHeading from '../components/PageHeading';
import DisplayContainer from "../components/DisplayContainer"


const Dashboard = () => {
    return(
        <div className='page-content'>
            {/* <SideBar /> */}
            <SideBar />
            {/* main content */}
            <main className='main-content-container'>
                {/* heading container */}
                <div className="main-content-header-container">
                    {/* page heading */}
                    <PageHeading heading='Dashboard' />
                    <div className="side-header-container">
                        {/* username */}
                        <span style={{fontWeight: 600}}>Little Angel</span>
                        {/* sign out */}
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
                <div>

                </div>

                {/* recent transactions */}
                <div>

                </div>

            </main>
        </div>
    )
    
};
export default Dashboard;