import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import './QuickAddSideBar.css'
import toast from 'react-hot-toast';
import BadgeUnlockedToast from '../components/BadgeUnlockedToast';
import DialogPrompt from './DialogPrompt';


const QuickAddSideBar = ({
    quickAddTemplate,
    hasExpenseData,
    expenseCategories,
    setExpenseCategories,
    userBadges = [],
    userId,
    setUserBadges = null,
    checkAchievementCollectorBadge = null,
    enableAchievements = true,
    isSavedTemplate = false,
    template = null
}) => {
    const [templates, setTemplates] = useState([]);
    const [hasAchievedBadge, setHasAchievedBadge] = useState(userBadges.filter((badge) => badge.badgeId === '2sTL2IjQH3E').length > 0);
    const [showDialog, setShowDialog] = useState(false);
    const navigate = useNavigate();

    const hostUrl = 'http://localhost:5050'
    const savedTemplatesUrl = `${hostUrl}/savedTemplates`;
    const expenseCategoriesUrl = `${hostUrl}/expenseCategories`;

    // load all save templates
    useEffect(() => {
        const loadSavedTemplates = async () => {
            try {
                const res = await fetch(savedTemplatesUrl);
                if (!res.ok) throw new Error('Failed to fetch saved templates');
                const data = await res.json();
                setTemplates(data)
            } catch (e) {
                console.error('Error fetching saved templates')
            }
        }
        loadSavedTemplates();
    }, [])

    // load all expense categories
    useEffect(() => {
        const loadExpenseCategories = async () => {
            try {
                const res = await fetch(expenseCategoriesUrl);
                if (!res.ok) throw new Error('Failed to fetch expense categories');
                const data = await res.json();
                setExpenseCategories(data)
            } catch (e) {
                console.error('Error fetching expense categories:', e)
            }
        };
        loadExpenseCategories()
    }, []);

    const displayedTemplates = isSavedTemplate
        ? templates.filter((t) => t.id !== template.id)
        : templates;


    // map category from id to value
    let categoryNames = {}
    expenseCategories.forEach((category) => categoryNames[category.id] = category.categoryName);

    // E.g. child (QuickAddSideBar) to parent (AddExpense)
    const handleQuickAdd = async (id) => {

        // find if the id is 
        const selectedTemplate = displayedTemplates.find((template) => (template.id === id));

        if (!selectedTemplate) return toast.error('Invalid template ID')
        // child to parent component
        quickAddTemplate(selectedTemplate)

        if (!enableAchievements) return;

        const res = await fetch('http://localhost:5050/userBadges');
        if (!res.ok) throw new Error('Failed to fetch user badges.')
        const badges = await res.json();

        const fastHandBadgeId = '2sTL2IjQH3E'

        if (badges.some(badge => badge.badgeId === fastHandBadgeId && badge.userId === userId)) {
            setHasAchievedBadge(true);
            return;
        }

        // check if the user has achieved the badge using badge ID
        let foundBadge = badges.find((badge) => badge.badgeId === fastHandBadgeId)
        if (foundBadge) return;

        const timeStamp = new Date().toISOString()

        if (!foundBadge && !hasAchievedBadge) {
            const badgeJSONData = {
                badgeId: fastHandBadgeId,
                userId: userId,
                earnedAt: timeStamp,
            };
            // retrieve latest data in userBadges
            try {
                const badgeRes = await fetch('http://localhost:5050/userBadges', {
                    method: 'POST',
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(badgeJSONData)
                });
                if (!badgeRes.ok) throw new Error('Failed to add badge!')

                BadgeUnlockedToast('Achievement Unlocked!', "Fast Hand")
                setHasAchievedBadge(true)

                const data = await badgeRes.json();
                const updatedBadges = [...userBadges, data];

                setUserBadges(updatedBadges);
                await checkAchievementCollectorBadge(userId, setUserBadges);
            } catch (e) {
                console.error("Quick Add Template error:", e);
                toast.error("Quick Add error");
            }
        }
    }

    // display confirmation prompt
    const displayDialog = () => {
        if (!hasExpenseData) return navigate('/saved-templates')
        setShowDialog(true);
    }

    // cancel button in confirmation prompt
    const handleCancel = () => setShowDialog(false);

    // confirm button in confirmation prompt
    const handleConfirmGoBack = () => {
        navigate('/saved-templates');
        toast.success('There was no changes being made.')
    }

    return (
        <>
            {/* sidebar */}
            <aside className='quick-add-sidebar-container'>
                {/* heading + manage button */}
                <div className='quick-add-heading-container'>
                    <div>
                        <span>
                            Quick Add
                        </span>
                    </div>
                    <div>
                        <button onClick={displayDialog}>
                            Manage
                        </button>
                    </div>
                </div>

                {/* quick add templates content */}
                <div className='quick-add-content-container'>

                    {displayedTemplates.map((template) => (
                        <div className='quick-add-individual-container' key={template.id}>
                            {/* template name */}
                            <div className='quick-add-template-name-container'>
                                <span>
                                    {template.templateName}
                                </span>
                            </div>
                            {/* category */}
                            <div>
                                <span className='quick-add-category-container'>
                                    {categoryNames[template.categoryId]}
                                </span>
                            </div>
                            {/* price + quick add button */}
                            <div className='price-quick-add-button-container'>
                                <span>
                                    ${template.defaultAmount}
                                </span>
                                <button onClick={() => handleQuickAdd(template.id)}>
                                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <g id="Complete"><g data-name="add" id="add-2"><g>
                                            <line fill="none" stroke="#000000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="12" x2="12" y1="19" y2="5" />
                                            <line fill="none" stroke="#000000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="5" x2="19" y1="12" y2="12" />
                                        </g></g></g>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))};

                </div>
            </aside>

            {/* leave without saving dialog */}
            {showDialog &&
                <DialogPrompt
                    hasCancelled={handleCancel}
                    hasConfirmed={handleConfirmGoBack}
                    title={'Leave Without Saving?'}
                    content={
                        <>
                            <span>
                                Changes you made will not be saved.
                            </span>
                            <span>
                                Are you sure you want to leave?
                            </span>
                        </>
                    }
                    confirmedText={'Leave'} />
            }
        </>

    );
};

export default QuickAddSideBar;