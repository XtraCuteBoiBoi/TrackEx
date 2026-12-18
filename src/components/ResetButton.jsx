import toast from "react-hot-toast";

const ResetButton = ({ expense, isChecked = null, hasData, userId, isSavedTemplate = false, originalData = null }) => {
    // reset all inputs after clicking reset button
    const handleReset = () => {
        let resetList = {};
        if (!originalData) {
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
        } else {
            resetList = { ...originalData }
        }

        // update state variable
        expense(resetList);
        // if isChecked is provided with function and not null, change checkbox to false = unticked
        if (isChecked) {
            isChecked(false);
        }
        // reset hasData so that there is no prompt/alert prompting when there is no data in the inputs
        hasData(false);
        toast('Expense reset successfully.', { icon: '🔄' })
    }

    return (
        <button className='reset-btn' onClick={handleReset} type="button">Reset</button>
    )
}
export default ResetButton;