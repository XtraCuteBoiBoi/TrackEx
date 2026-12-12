const BadgeContainer = ({ image, title, description, completedDate }) => {
    return (
        <div className='individual-badge-container'>
            {/* img */}
            <div>
                <img src={image} alt="badge image" />
            </div>
            {/* name + description */}
            <div className='name-description-container'>
                <span>{title}</span>
                <span>{description}</span>
            </div>
            {/* date */}
            <div>
                <span>{completedDate}</span>
            </div>
        </div>
    )
}
export default BadgeContainer;