const SubmitFormButton = ({ onClick, btnTxt, disabled = false }) => {
    return (
        <button className='call-to-action-btn' onClick={onClick} disabled={disabled}>{btnTxt}</button>
    )
};
export default SubmitFormButton;