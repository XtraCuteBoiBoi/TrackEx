import './BackButton.css'
import { useState } from 'react';
import { useNavigate } from 'react-router';
import DialogPrompt from './DialogPrompt';
import toast from 'react-hot-toast';

const BackButton = ({ hasData = null, navPage }) => {
    const navigate = useNavigate();
    const [showDialog, setShowDialog] = useState(false);

    // display confirmation prompt
    const displayDialog = () => {
        if (!hasData) return navigate(navPage)
        setShowDialog(true);
    }

    // cancel button in confirmation prompt
    const handleCancel = () => setShowDialog(false);

    // confirm button in confirmation prompt
    const handleConfirmGoBack = () => {
        navigate(navPage);
        toast.success('There was no changes being made.')
    }

    return (
        <>
            <button onClick={displayDialog} className="back-button">
                <svg viewBox="0 0 24 24" fill="none" width={20} height={30} xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M11.7071 4.29289C12.0976 4.68342 12.0976 5.31658 11.7071 
                        5.70711L6.41421 11H20C20.5523 11 21 11.4477 21 12C21 12.5523 20.5523 13 20 13H6.41421L11.7071 18.2929C12.0976 
                        18.6834 12.0976 19.3166 11.7071 19.7071C11.3166 20.0976 10.6834 20.0976 10.2929 19.7071L3.29289 12.7071C3.10536 
                        12.5196 3 12.2652 3 12C3 11.7348 3.10536 11.4804 3.29289 11.2929L10.2929 4.29289C10.6834 3.90237 11.3166 3.90237 
                        11.7071 4.29289Z" fill="#000000" />
                </svg>
            </button>

            {showDialog &&
                <DialogPrompt
                    hasCancelled={handleCancel}
                    hasConfirmed={handleConfirmGoBack}
                    title={'Leave Without Saving?'}
                    content={
                        <>
                            <span>
                                Changes you made will not be saved.
                            </span>
                            <span>
                                Are you sure you want to leave?
                            </span>
                        </>
                    }
                    confirmedText={'Leave'} />
            }

        </>
    )
};

export default BackButton;