// populate data after clicking add button from saved template sidebar
function PopulateDataFromSavedTemplate(template, setData, setHasData, name = 'expenseName', amount = 'paidAmount') {
    setData((prev) => ({
        ...prev,
        [name]: template.templateName,
        categoryId: template.categoryId,
        [amount]: template.defaultAmount
    }));
    setHasData(true)
}

export default PopulateDataFromSavedTemplate;