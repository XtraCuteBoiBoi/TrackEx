import toast from "react-hot-toast";
import BadgeUnlockedToast from "./BadgeUnlockedToast";

async function checkAndUnlockedBadge({
    badgeId,
    userBadges,
    setUserBadges,
    userId,
    badgeTitle
}) {
    // check if user's badge is matched with the pre-defined badge id
    let foundBadge = userBadges.find(badge => badge.badgeId === badgeId)

    // badge not unlocked yet
    if (!foundBadge) {
        const userBadgesUrl = `http://localhost:5050/userBadges`;
        const timeStamp = new Date().toISOString()
        const payload = {
            badgeId: badgeId,
            userId: userId,
            earnedAt: timeStamp,
        };
        try {
            const res = await fetch(userBadgesUrl, {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });
            if (!res.ok) throw new Error('Failed to add badge!')
            const newlyAddedBadgeData = await res.json();

            // get current badges and insert new data into the list
            setUserBadges(badges => [...badges, newlyAddedBadgeData])
            BadgeUnlockedToast('Badge Unlocked!', badgeTitle)
        } catch (e) {
            console.error("Error adding the badge:", e);
            toast.error("Expense added, but badge could not be unlocked.");
        }
    }
};
export default checkAndUnlockedBadge;