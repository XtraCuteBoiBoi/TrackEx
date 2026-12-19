const InputLabel = ({ labelName, title, }) => {
    return (
        <label htmlFor={labelName}>
            <div className='input-label-container'>
                <span>
                    {title}
                </span>
                <span>
                    *
                </span>
            </div>
        </label>
    )
};

export default InputLabel;