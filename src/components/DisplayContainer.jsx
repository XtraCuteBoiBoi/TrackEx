import './DisplayContainer.css'

const DisplayContainer = ({title, value}) => {
    return(
        <div className="displayValueContainer">
            <div>
                <span style={{fontSize: "18px", fontWeight: 500}}>
                    {title}
                </span>
            </div>
            <div> 
                <span style={{fontSize: "30px", fontWeight: 700}}>
                    {value}
                </span>
            </div>
        </div>
    )
};
export default DisplayContainer;