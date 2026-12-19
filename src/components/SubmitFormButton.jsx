const SubmitFormButton = ({ onClick, btnTxt }) => {
    return (
        <button className='call-to-action-btn' onClick={onClick}>{btnTxt}</button>
    )
};
export default SubmitFormButton;