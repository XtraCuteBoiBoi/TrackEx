const CategoryDropDownMenu = ({ expenseCategories, selectEleValue, selectEleOnChange }) => {
    return (
        <select name="categoryId" id="categoryId" value={selectEleValue} onChange={selectEleOnChange} required>
            <option value="">Select Category</option>
            {expenseCategories.map((category) =>
                <option key={category.id} value={category.id}>{category.categoryName}</option>)
            }
            <option value="create-category" className="create-category-option">Create Category</option>
            <option value="delete-category" className="delete-category-option">Delete Category</option>
        </select >
    )
};

export default CategoryDropDownMenu;