import './Badges.css';
import SideBar from "../components/SideBar";
import PageHeading from "../components/PageHeading"
import BadgeImage from "../assets/logo.png"

const Badges = () => {
    return (
        <div className='page-content'>
            {/* sidebar */}
            <SideBar />
            {/* main content */}
            <main className='main-content-container'>
                {/* page heading + heading container */}
                <div className="main-content-header-container">
                    <PageHeading heading='Badges' />
                    <div className="header-container">
                        <span>Little Angel</span>
                        <span>Sign Out</span>
                    </div>
                </div>

                <div className='badges-counter-container'>
                    <span>
                        4
                    </span>
                    <span style={{ marginLeft: "3px" }}>
                        / 6 Unlocked
                    </span>
                </div>

                <div>
                    <div>
                        <div className='individual-badge-container'>
                            {/* img */}
                            <div>
                                <img src={BadgeImage} alt="badge image" />
                            </div>
                            {/* name + description */}
                            <div>
                                <span>First Recorder</span>
                                <span>Record your first expense!</span>
                            </div>
                            {/* date */}
                            <div>
                                <span>05-12-2026</span>
                            </div>
                        </div>
                    </div>
                </div>



            </main>
        </div>
    )
};

export default Badges;