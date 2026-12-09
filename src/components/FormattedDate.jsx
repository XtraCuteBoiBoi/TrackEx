function FormattedDate({ inputDate }) {
    let formattedDate = new Date(inputDate).toLocaleDateString("en-SG", {
        day: "numeric",
        month: "short",

    })


    console.log('wow', formattedDate)
    return formattedDate;
};

export default FormattedDate;