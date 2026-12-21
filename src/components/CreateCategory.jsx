import toast from "react-hot-toast";

async function CreateCategory({
    value,
    userId,
    expenseCategories,
    setExpenseCategories,
    setShowCreateDialog,
}) {
    console.log(value)
    if (!value || !value.trim() || value.length === 0 || value === '') return toast.error('Value cannot be in empty!')
    console.log('boi', !value.trim())

    let foundSameCategory = expenseCategories.find((category) => category.categoryName.trim().toLowerCase() === value.trim().toLowerCase())
    // if same category name found, send a notification
    if (foundSameCategory) return toast.error('Category already exists. Please choose another name.');

    const payload = {
        categoryName: value,
        isPredefined: false,
        userId: userId,
    }
    try {
        const expenseCategoriesUrl = `http://localhost:5050/expenseCategories`

        const res = await fetch(expenseCategoriesUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        if (!res.ok) throw new Error('Failed to add an expense category.');
        const data = await res.json();

        // update existing list and add on newly created category 
        setExpenseCategories((categories) => [...categories, data])

        toast.success('Created expense category successfully!')
        setShowCreateDialog(false)
    } catch (e) {
        console.error('Error deleting the expense:', e)
        toast.error("Unable to delete an expense.");
    }
};

export default CreateCategory;