import InputLabel from "./InputLabel";
import CategoryDropDownMenu from "./CategoryDropdownMenu";
import SubmitFormButton from "./SubmitFormButton";

const SavedTemplateForm = ({
    savedTemplate,
    handleChange,
    expenseCategories,
    resetBtn,
    submitBtnTxt,
    handleFormSubmit
}) => {
    return (
        <form>
            {/* labels and inputs */}
            <div className='content-input-container'>
                {/* name + date */}
                <div className='row-container'>
                    <div className='individual-label-input-container'>
                        <InputLabel labelName={'templateName'} title={'Name'} />
                        <input
                            id='templateName'
                            name='templateName'
                            value={savedTemplate.templateName}
                            onChange={handleChange}
                            placeholder='Template Name'
                            maxLength={50}
                            required />
                    </div>
                </div>
                {/* category + price */}
                <div className='row-container'>
                    <div className='individual-label-input-container'>
                        <InputLabel labelName={'categoryId'} title={'Category'} />
                        <CategoryDropDownMenu
                            expenseCategories={expenseCategories}
                            selectEleValue={savedTemplate.categoryId}
                            selectEleOnChange={handleChange}
                        />
                    </div>
                    <div className='individual-label-input-container'>
                        <InputLabel labelName={'defaultAmount'} title={'Paid Amount ($)'} />
                        <input type="number" id="defaultAmount" name='defaultAmount' value={savedTemplate.defaultAmount} onChange={handleChange} step="0.01" placeholder="1.00" required />
                    </div>
                </div>
                <div></div>
            </div>
            {/* userid */}
            <input type="text" value={savedTemplate.userId} hidden readOnly />
            {/* reset + add savedTemplate button */}
            <div className='call-to-action-button-container'>
                {resetBtn}
                {/* <ResetButton
                    expense={setSavedTemplate}
                    hasData={setHasData}
                    userId={userId}
                    isSavedTemplate={true}
                    originalData={originalTemplate} /> */}
                {/* <SubmitFormButton onClick={(e) => handleFormSubmit(e)} btnTxt={'Update Saved Template'} /> */}
                <SubmitFormButton onClick={(e) => handleFormSubmit(e)} btnTxt={submitBtnTxt} />
            </div>

        </form>
    )
};
export default SavedTemplateForm;