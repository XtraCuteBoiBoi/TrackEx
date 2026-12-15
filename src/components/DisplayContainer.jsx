import './DisplayContainer.css'

const DisplayContainer = ({ title, value }) => {
    return (
        <div className="displayValueContainer">
            <div>
                <span>
                    {title}
                </span>
            </div>
            <div>
                <span>
                    {value}
                </span>
            </div>
        </div>
    )
};
export default DisplayContainer;