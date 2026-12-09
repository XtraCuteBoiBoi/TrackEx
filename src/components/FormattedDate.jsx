function FormattedDate({ inputDate }) {
    return new Date(inputDate).toLocaleDateString("en-SG", {
        day: "numeric",
        month: "short",

    })
};

export default FormattedDate;