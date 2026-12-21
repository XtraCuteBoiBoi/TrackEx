import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import './QuickAddSideBar.css'
import toast from 'react-hot-toast';
import DialogPrompt from './DialogPrompt';
import checkAndUnlockedBadge from './checkAndUnlockedBadge';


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
    const navigate = useNavigate();
    const [templates, setTemplates] = useState([]);
    const [showDialog, setShowDialog] = useState(false);

    const hostUrl = 'http://localhost:5050'
    const savedTemplatesUrl = `${hostUrl}/savedTemplates?userId=${userId}`;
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
                toast.error('Error fetching saved templates')
            }
        }
        loadSavedTemplates();
    }, [userId])

    // load all expense categories
    useEffect(() => {
        const loadExpenseCategories = async () => {
            try {
                const res = await fetch(expenseCategoriesUrl);
                if (!res.ok) throw new Error('Failed to fetch expense categories');
                const data = await res.json();
                const filteredExpenseCategories = data.filter((category) => category.userId === null || category.userId === userId)
                setExpenseCategories(filteredExpenseCategories)
            } catch (e) {
                console.error('Error fetching expense categories:', e)
                toast.error('Error fetching expense categories')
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

        // Fast Hand (Quick Add an expense.)
        await checkAndUnlockedBadge({
            badgeId: '2sTL2IjQH3E',
            userBadges: userBadges,
            setUserBadges: setUserBadges,
            userId: userId,
            badgeTitle: 'Fast Hand'
        })
        await checkAchievementCollectorBadge(userId, setUserBadges);
    }

    // display confirmation prompt
    const displayDialog = () => {
        if (!hasExpenseData) return navigate(`/saved-templates?id=${userId}`)
        setShowDialog(true);
    }

    // cancel button in confirmation prompt
    const handleCancel = () => setShowDialog(false);

    // confirm button in confirmation prompt
    const handleConfirmGoBack = () => {
        navigate(`/saved-templates?id=${userId}`);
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