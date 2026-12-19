import toast from "react-hot-toast";
import BadgeUnlockedToast from "./BadgeUnlockedToast";

async function firstRecorderBadge({
    userBadges,
    setUserBadges,
    userId
}) {
    const badgeId = 'DA4gEvdhS1g';

    // check if user's badges is matched with the pre-defined badge id (First Recorder, Record your first expense!)
    let foundFirstRecorderBadge = userBadges.find(badge => badge.badgeId === badgeId)

    // First Recorder badge not unlocked yet
    if (!foundFirstRecorderBadge) {
        const timeStamp = new Date().toISOString();
        const userBadgesUrl = `http://localhost:5050/userBadges`;

        payload = {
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
            if (!res.ok) throw new Error('Failed to add First Recorder Badge!')
            const data = await res.json();

            // get current badges and insert new data into the list
            setUserBadges((currentBadges) => [...currentBadges, data])
            BadgeUnlockedToast('Achievement Unlocked!', "First Recorder")
        } catch (e) {
            console.error("Error adding First Recorder Badge:", e);
            toast.error("Expense added, but badge could not be unlocked.");
        }
    }
};

export default firstRecorderBadge;