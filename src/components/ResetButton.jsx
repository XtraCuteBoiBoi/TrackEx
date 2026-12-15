import toast from "react-hot-toast";

const ResetButton = ({ expense, isChecked, hasData, userId, isSavedTemplate }) => {
    // reset all inputs after clicking reset button
    const handleReset = () => {
        let resetList = {};
        isSavedTemplate ?
            resetList = {
                templateName: "",
                categoryId: "",
                defaultAmount: 0,
                userId: userId
            }
            :
            resetList = {
                expenseName: "",
                categoryId: "",
                paidAmount: 0,
                purchasedDate: "",
                userId: userId
            }


        // update expense state variable with the resetExpense variable
        expense(resetExpense);
        // change checkbox to false = unticked
        isChecked(false);
        // reset hasData so that there is no prompt/alert prompting when there is no data in the inputs
        hasData(false);
        toast('Expense reset successfully.', { icon: '🔄' })
    }

    return (
        <button className='reset-btn' onClick={() => handleReset()}>Reset</button>
    )
}
export default ResetButton;