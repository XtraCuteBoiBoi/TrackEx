import toast from "react-hot-toast";
import BadgeUnlockedToast from "./BadgeUnlockedToast";

// badge collector badge
async function checkAchievementCollectorBadge(userId, setUserBadges) {
    const userBadgesUrl = `http://localhost:5050/userBadges`
    const userBadgesByUserIdUrl = `http://localhost:5050/userBadges?userId=${userId}`

    // fetch latest badges
    const badgeRes = await fetch(userBadgesByUserIdUrl);
    if (!badgeRes.ok) throw new Error('Failed to fetch updated badges');
    const latestBadges = await badgeRes.json();

    const currentUserBadges = latestBadges.filter(badge => badge.userId === userId);

    const achievmentCollectorBadgeId = 'sq06s6fEJPg';
    // check if user badge has achieved "Achievement Collector, Unlocked 3 badge"
    let foundAchievementCollectorBadge = latestBadges.find(badge => badge.badgeId === achievmentCollectorBadgeId);

    // if badge has achieved, exit the function 
    if (foundAchievementCollectorBadge || currentUserBadges.length < 3) return;

    // Badge Collector badge not unlocked yet
    if (!foundAchievementCollectorBadge && currentUserBadges.length >= 3) {
        const payload = {
            badgeId: achievmentCollectorBadgeId,
            userId: userId,
            earnedAt: new Date().toISOString(),
        };

        try {
            const res = await fetch(userBadgesUrl, {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            })
            if (!res.ok) throw new Error('Failed to add badge!')
            const updatedBadge = await res.json();

            // update latest badge into the list
            setUserBadges(currentBadges => [...currentBadges, updatedBadge]);
            // display toast notification
            BadgeUnlockedToast('Badge Unlocked!', "Badge Collector")
        } catch (e) {
            console.error("Badge creation error:", e);
            toast.error("Expense added, but badge could not be unlocked.");
        }
    }
};

export default checkAchievementCollectorBadge;
