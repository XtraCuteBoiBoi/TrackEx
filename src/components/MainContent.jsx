import PageHeading from "./PageHeading";
import './MainContent.css'
import DisplayContainer from "./DisplayContainer";

const MainContent = () => {
    return(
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
            

        </main>
    )
}
export default MainContent;