import toast from 'react-hot-toast';

function BadgeUnlockedToast(title, description) {
    return (
        toast.custom(
            <div className='toast-badge-unlocked-container'>
                {/* icon */}
                <div className='toast-badge-icon-container'>🎉</div>
                {/* text */}
                <div className='toast-badge-title-description-container'>
                    {/* title */}
                    <div>{title}</div>
                    {/* description */}
                    <div>{description}</div>
                </div>
            </div>
        )
    )
}
export default BadgeUnlockedToast;