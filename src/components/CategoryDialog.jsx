import DialogPrompt from "./DialogPrompt";

const CategoryDialog = ({
    showCreateDialog,
    showDeleteDialog,
    showWarningDialog,
    handleCancel,
    handleConfirm,
    setNewCategory,
    setSelectedCategory,
    selectedCategory
}) => {
    return (
        <>
            {/* show create dialog */}
            {showCreateDialog && (
                <DialogPrompt
                    hasCancelled={handleCancel}
                    hasConfirmed={handleConfirm}
                    title={'Create New Category'}
                    content={
                        <>
                            <input
                                className='confirmation-prompt-input'
                                type="text"
                                onChange={(e) => setNewCategory(e.target.value.trim())}
                                placeholder='(e.g. Gaming, Shopping)' />
                        </>
                    }
                    confirmedText={'Create Category'} />
            )}
            {/* show delete dialog */}
            {showDeleteDialog && (
                <DialogPrompt
                    hasCancelled={handleCancel}
                    hasConfirmed={handleConfirm}
                    title={'Delete Category'}
                    content={
                        <>
                            <input
                                className='confirmation-prompt-input'
                                type="text"
                                onChange={(e) => setSelectedCategory(e.target.value.trim())}
                                placeholder='Enter exact name (e.g. Gaming, Shopping)' />
                        </>
                    }
                    confirmedText={'Delete Category'} />
            )}
            {/* show warning dialog before deleting */}
            {showWarningDialog && (
                <DialogPrompt
                    hasCancelled={handleCancel}
                    hasConfirmed={handleConfirm}
                    title={'Confirm Deletion'}
                    content={
                        <>
                            <span>
                                Are you sure you want to delete <span></span>
                                <b><u>{selectedCategory}</u></b>
                                ?
                            </span>
                            <span>
                                This action cannot be undone.
                            </span>
                        </>
                    }
                    confirmedText={'Confirm'} />
            )}
        </>
    )
};

export default CategoryDialog;