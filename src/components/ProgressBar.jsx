import './ProgressBar.css'

const ProgressBar = ({ amtSpent, budgetLimitAmt }) => {
    return (
        <progress className='progress-bar' value={amtSpent} max={budgetLimitAmt} />
    );
};
export default ProgressBar;