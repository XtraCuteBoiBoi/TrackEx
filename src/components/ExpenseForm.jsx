import InputLabel from "./InputLabel";
import CategoryDropDownMenu from "./CategoryDropdownMenu";
import SubmitFormButton from "./SubmitFormButton";


const ExpenseForm = ({
    expense,
    expenseCategories,
    handleChange,
    handleCheckBoxChange,
    isChecked,
    userId,
    handleFormSubmit,
    resetBtn,
    submitBtnTxt,
    formattedDate = false
}) => {
    const formattedPurchasedDate = () => expense.purchasedDate.split('T')[0]

    return (
        <form>
            {/* labels and inputs */}
            <div className='content-input-container'>
                {/* name + date */}
                <div className='row-container'>
                    <div className='individual-label-input-container'>
                        <InputLabel labelName={'expenseName'} title={'Name'} />
                        <input id='expenseName' name='expenseName' value={expense.expenseName} onChange={handleChange} placeholder='Expense Name' required />
                    </div>
                </div>
                {/* category + purchased date */}
                <div className='row-container'>
                    <div className='individual-label-input-container'>
                        <InputLabel labelName={'categoryId'} title={'Category'} />
                        <CategoryDropDownMenu
                            expenseCategories={expenseCategories}
                            selectEleValue={expense.categoryId}
                            selectEleOnChange={handleChange}
                        />
                    </div>
                    <div className='individual-label-input-container'>
                        <InputLabel labelName={'purchasedDate'} title={'Purchased Date'} />
                        <input id='purchasedDate' type="date" name='purchasedDate' max="2028-12-31" value={formattedDate ? formattedPurchasedDate() : expense.purchasedDate} onChange={handleChange} required />
                    </div>
                </div>
                {/* price */}
                <div className='row-container'>
                    <div className='individual-label-input-container'>
                        <InputLabel labelName={'paidAmount'} title={'Paid Amount ($)'} />
                        <input type="number" id="paidAmount" name='paidAmount' value={expense.paidAmount} onChange={handleChange} step="0.01" placeholder="Enter in 2 decimal places (e.g. 1.00)" required />
                    </div>
                </div>
                {/* checkbox */}
                <div className='checkbox-save-template'>
                    <input type="checkbox" id="saveTemplate" onChange={handleCheckBoxChange} checked={isChecked} />
                    <label htmlFor="saveTemplate">Save as Quick Add Template</label>
                </div>
            </div>
            {/* userid */}
            <input type="text" value={userId} hidden readOnly />
            {/* reset + add expense button */}
            <div className='call-to-action-button-container'>
                {resetBtn}
                <SubmitFormButton onClick={(e) => handleFormSubmit(e)} btnTxt={submitBtnTxt} />
            </div>

        </form>

    )
};
export default ExpenseForm;