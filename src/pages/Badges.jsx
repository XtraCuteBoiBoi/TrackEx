import './Badges.css';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import SideBar from "../components/SideBar";
import PageHeading from "../components/PageHeading"
import BadgeImage from "../assets/logo.png"
import SignOutButton from '../components/SignOutButton'
import UsernameButton from '../components/UsernameButton';

const Badges = () => {
    const [badges, setBadges] = useState([]);
    const [userBadges, setUserBadges] = useState([])
    const [searchParams] = useSearchParams();
    const userId = searchParams.get('id')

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
                toast.error('Unable to load predefined badges.')
            }
        };
        loadBadges();
    }, [])

    // get all user's owned badges
    useEffect(() => {
        const loadUserBadge = async () => {
            try {
                const res = await fetch(`http://localhost:5050/userBadges?userId=${userId}`);
                if (!res.ok) throw new Error('Failed to fetch user badges');
                const data = await res.json();
                setUserBadges(data)
            } catch (e) {
                console.error('Error fetching user badges');
                toast.error('Unable to load your badges.')
            }
        };
        loadUserBadge();
    }, [userBadges]);


    let divContainer = [];
    let rowContainer = [];
    let badge = '';
    let isUnlocked = false;
    let formattedDate = '';

    for (let i = 0; i < badges.length; i++) {
        badge = badges[i]

        // check user's badge match with badge id
        for (let j = 0; j < userBadges.length; j++) {
            if (userBadges[j].badgeId === badge.id) {
                isUnlocked = true;
                formattedDate = userBadges[j].earnedAt.split('T')[0].split('-').reverse()
                formattedDate = `${formattedDate[0]}-${formattedDate[1]}-${formattedDate[2]}`;
                break
            }
            isUnlocked = false;
        }


        // add individual container to the list
        divContainer.push(
            <div className='individual-badge-container' key={badge.id}>
                {/* img */}
                <div className='badge-image-container'>
                    {isUnlocked ? <img src={BadgeImage} alt="badge image" /> : <span>Complete to unlock the badge</span>}
                </div>
                {/* name + description */}
                <div className='name-description-container'>
                    <span>{badge.title}</span>
                    <span>{badge.description}</span>
                </div>
                {/* date */}
                <div style={{ backgroundColor: isUnlocked ? '#3643f5' : '#1b2452' }}>
                    <span>{isUnlocked ? formattedDate : 'Locked'}</span>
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
                        <UsernameButton />
                        <SignOutButton />
                    </div>
                </div>

                <div className='badges-counter-container'>
                    <span>
                        {userBadges.length}
                    </span>
                    <span style={{ marginLeft: "3px" }}>
                        / {badges.length} Unlocked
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