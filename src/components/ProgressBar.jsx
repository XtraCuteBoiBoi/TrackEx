import './ProgressBar.css'

const ProgressBar = ({ value, max }) => {
    return (
        <progress className='progress-bar' value={value} max={max} />
    );
};
export default ProgressBar;