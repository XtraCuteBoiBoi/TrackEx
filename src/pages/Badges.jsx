import './Badges.css';
import SideBar from "../components/SideBar";
import PageHeading from "../components/PageHeading"
import BadgeImage from "../assets/logo.png"
import BadgeContainer from '../components/BadgeContainer';
import { useState, useEffect } from 'react';

const Badges = () => {
    const [badges, setBadges] = useState([]);
    const [userBadges, setUserBadges] = useState([])

    // get all pre-defined badges
    useEffect(() => {
        const loadBadges = async () => {
            try {
                const res = await fetch('http://localhost:5050/badges');
                if (!res.ok) throw new Error('Failed to fetch badges');
                const data = await res.json();
                setBadges(data)
            } catch (e) {
                console.error('Error fetching badges');
            }
        };
        loadBadges();
    }, [])
    console.log('abdges', badges)

    // get all user's owned badges
    useEffect(() => {
        const loadUserBadge = async () => {
            try {
                const res = await fetch('http://localhost:5050/userBadges');
                if (!res.ok) throw new Error('Failed to fetch user badges');
                const data = await res.json();
                setUserBadges(data)
            } catch (e) {
                console.error('Error fetching user badges');
            }
        };
        loadUserBadge();
    }, []);

    console.log('user', userBadges)

    let ownedBadges = [];




    const completedDate = '05-11-2026'

    let divContainer = [];
    let rowContainer = [];
    let badge = '';

    for (let i = 0; i < badges.length; i++) {
        badge = badges[i]

        // add individual container to the list
        divContainer.push(
            <div className='individual-badge-container' key={badge.id}>
                {/* img */}
                <div>
                    <img src={BadgeImage} alt="badge image" />
                </div>
                {/* name + description */}
                <div className='name-description-container'>
                    <span>{badge.title}</span>
                    <span>{badge.description}</span>
                </div>
                {/* date */}
                <div>
                    <span>05-12-2026</span>
                </div>
            </div>
        )

        // once it has 3 containers, create a row div container and add divcontainer inside rowContainer
        if (divContainer.length === 3) {
            rowContainer.push(
                <div className='row-badge-container' key={i}>
                    {divContainer}
                </div>
            );
            // reset so that next row container can add another 3 containers again
            divContainer = []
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

                {/* badge content */}
                <div className='badges-container'>
                    {rowContainer}
                </div>



            </main>
        </div>
    )
};

export default Badges;