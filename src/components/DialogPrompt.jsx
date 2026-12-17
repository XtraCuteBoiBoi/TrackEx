import './DialogPrompt.css'

const DialogPrompt = ({ hasCancelled, hasConfirmed, title, content, confirmedDeleteText }) => {
    return (
        <div className="dialog-prompt-overlay-container">
            <div className="dialog-prompt-container">
                <div className="dialog-prompt-heading-container">
                    <span>
                        {title}
                    </span>
                </div>
                <div className="dialog-prompt-description-container">
                    {content}
                </div>
                {/* cancel + delete btn */}
                <div className="dialog-prompt-action-btns">
                    <button onClick={hasCancelled}>Cancel</button>
                    <button onClick={hasConfirmed}>{confirmedDeleteText}</button>
                </div>
            </div>
        </div>
    )
};
export default DialogPrompt