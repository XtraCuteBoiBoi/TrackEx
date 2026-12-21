import toast from "react-hot-toast";


async function DeleteCategory({
    value,
    userId,
    expenseCategories,
    retrievedData,
    setExpenseCategories,
    setShowDeleteDialog,
    setShowWarningDialog,
    confirmedDelete = false
}) {
    console.log(value)
    if (!value || !value.trim() || value.length === 0 || value === '') return toast.error('Value cannot be in empty!')
    console.log(value.length === 0)
    console.log(!value)

    const hostUrl = 'http://localhost:5050';
    const expensesUrl = `${hostUrl}/expenses?userId=${userId}`;
    const savedTemplatesUrl = `${hostUrl}/savedTemplates?userId=${userId}`;

    const category = expenseCategories.find((category) => category.categoryName.trim().toLowerCase() === value.trim().toLowerCase())
    if (!category) return toast.error('Category not found. Please enter exact name.');


    const categoryId = category.id;
    const isCategoryPredefined = category.isPredefined;

    // predefined categories must not be deleted
    if (isCategoryPredefined) return toast.error('Predefined categories cannot be deleted.');

    // check if user tries to delete current category that is being used by this current template
    if (retrievedData.categoryId === categoryId) return toast.error('Category is being used by this expense/template.')

    if (!confirmedDelete) {

        let expenses = []
        let savedTemplates = []

        // get all expenses
        try {
            const res = await fetch(expensesUrl);
            if (!res.ok) throw new Error('Failed to fetch expense categories');
            const data = await res.json();
            expenses = data
        } catch (e) {
            console.error('Error retrieving expenses:', e);
            toast.error('Unable to retrieve expenses.')
            return;
        }
        // get all saved templates
        try {
            const res = await fetch(savedTemplatesUrl);
            if (!res.ok) throw new Error('Failed to fetch saved templates');
            const data = await res.json();
            savedTemplates = data
        } catch (e) {
            console.error('Error retrieving saved templates:', e);
            toast.error('Unable to retrieve saved templates.')
            return;
        }

        let filteredExpenseMatchedID = expenses.filter((expense) => expense.categoryId === categoryId);
        let filteredSavedTemplatesMatchedID = savedTemplates.filter((template) => template.categoryId === categoryId);

        const expensesCount = filteredExpenseMatchedID.length;
        const savedTemplatesCount = filteredSavedTemplatesMatchedID.length;

        if (expensesCount > 0 || savedTemplatesCount > 0) {
            toast.error(
                `Found ${expensesCount > 0 ? `${expensesCount} expense(s)` : ''}${expensesCount > 0 && savedTemplatesCount > 0 ? ' and ' : ''}${savedTemplatesCount > 0 ? `${savedTemplatesCount} saved template(s)` : ''} with this category.`,
                {
                    duration: 10000
                }

            );
            setShowWarningDialog(true);
            setShowDeleteDialog(false);
            return;
        }
    }

    // confirmed to delete the category
    const expenseCategoriesByIdUrl = `${hostUrl}/expenseCategories/${categoryId}`;
    try {
        const res = await fetch(expenseCategoriesByIdUrl, {
            method: 'DELETE'
        });
        if (!res.ok) throw new Error('Failed to delete the expense category.');

        toast.success('Deleted expense category successfully!')

        setExpenseCategories((categories) => categories.filter((category) => category.id !== categoryId))
        setShowDeleteDialog(false)
        setShowWarningDialog(false)
    } catch (e) {
        console.error('Error deleting the category:', e);
        toast.error('Unable to delete the category.')
    }
};

export default DeleteCategory;