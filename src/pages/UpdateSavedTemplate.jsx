import { useState, useEffect } from 'react';
import { useNavigate, useParams } from "react-router";
import PageHeading from '../components/PageHeading';
import QuickAddSideBar from '../components/QuickAddSideBar';
import BackButton from '../components/BackButton';
import PopulateDataFromSavedTemplate from '../components/populateDataFromSavedTemplate';

const UpdateSavedTemplate = ({ userId }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [isChecked, setIsChecked] = useState(false);
    const [hasData, setHasData] = useState(true)
    const [savedTemplate, setSavedTemplate] = useState({
        templateName: "",
        categoryId: "",
        defaultAmount: 0,
        userId: userId
    })

    // load save template by id
    useEffect(() => {
        const loadSavedTemplateById = async () => {
            try {
                const res = await fetch(`http://localhost:5050/savedTemplates/${id}`);
                if (!res.ok) throw new Error('Failed to fetch savedTemplate');
                const data = await res.json();
                setSavedTemplate(data)
            } catch (e) {
                console.error("Error fetching savedTemplate:", e);
            }
        };
        loadSavedTemplateById();
    }, [id])

    // tip from w3schools to use check for checkbox input
    // save template if it is set to true
    const handleCheckBoxChange = (e) => {
        setIsChecked(e.target.checked);
    }

    // update the form state whenever an input changes
    const handleChange = (e) => {
        setHasData(true)
        // e.target refers to the input element that triggered the event (e.g. name="templateName", value ="Buy Gift")
        const { name, value } = e.target;

        // [name] = use value that is currently stored inside the variable name as the property name.
        setSavedTemplate((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // save and add savedTemplate after pressing "Add Expense" button
    const handleFormSubmit = async (e) => {
        e.preventDefault();

        let { templateName, categoryId, defaultAmount } = savedTemplate;

        if (!templateName ||
            !categoryId ||
            !defaultAmount
        ) return alert("Please fill in all fields!");

        if (templateName.length > 50) return alert("Too many characters for a template name. Please shorten it.")

        console.log(defaultAmount)
        if (defaultAmount < 1) return alert("Please enter paid amount at least $1 and above")
        if (defaultAmount > 1000000) return alert("Please enter a value below 1M, unless you are very rich.")

        const timeStamp = new Date().toISOString()

        // convert to string
        const payload = {
            ...savedTemplate,
            defaultAmount: String(defaultAmount),
            createdAt: timeStamp,
            lastModified: timeStamp
        };

        try {
            const res = await fetch(`http://localhost:5050/expenses/${id}`, {
                method: 'PUT',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (!res.ok) return alert("Submission Failed! Could not complete the submission.")
            alert('Submission Successful!')
            navigate("/saved-templates")
        } catch (e) {
            console.error('Error updating savedTemplate:', e)
        }

    }

    // reset all inputs after clicking reset button
    const handleReset = () => {
        const resetExpense = {
            templateName: "",
            categoryId: "",
            defaultAmount: 0,
            userId: userId
        }
        // update savedTemplate state variable with the resetExpense variable
        setSavedTemplate(resetExpense);
        // change checkbox to false = unticked
        setIsChecked(false);
        // reset hasData so that there is no prompt/alert prompting when there is no data in the inputs
        setHasData(false)
    }

    // populate data after clicking from saved template sidebar
    // function populateDataFromSavedTemplate(template) {
    //     setSavedTemplate((prev) => ({
    //         ...prev,
    //         templateName: template.templateName,
    //         categoryId: template.categoryId,
    //         defaultAmount: template.defaultAmount
    //     }));

    //     setHasData(true)
    // }
    // create variable to store asterick
    const asterickElement = <span>*</span>

    return (
        <div className='page-content'>
            {/* sidebar */}
            <QuickAddSideBar
                quickAddTemplate={(template => PopulateDataFromSavedTemplate(template, setSavedTemplate, setHasData, 'templateName', 'defaultAmount'))}
                hasExpenseData={hasData} />
            {/* main content */}
            <main className='main-content-container'>
                {/* page heading + heading container */}
                <div className="main-content-header-container">
                    {/* back button + page heading */}
                    <div className='main-content-header-backbtn'>
                        <BackButton navPage={'/saved-templates'} />
                        <PageHeading heading='Update Saved Template' />
                    </div>
                    <div className="header-container">
                        <span>Little Angel</span>
                        <span>Sign Out</span>
                    </div>
                </div>

                {/* content */}
                <div>
                    <form>
                        {/* labels and inputs */}
                        <div className='content-input-container'>
                            {/* name + date */}
                            <div className='row-container'>
                                <div className='individual-label-input-container'>
                                    <label htmlFor="templateName">
                                        <div className='input-label-container'>
                                            <span>
                                                Name
                                            </span>
                                            {asterickElement}
                                        </div>
                                    </label>
                                    <input id='templateName' name='templateName' value={savedTemplate.templateName} onChange={handleChange} placeholder='Expense Name' required />
                                </div>
                            </div>
                            {/* category + price */}
                            <div className='row-container'>
                                <div className='individual-label-input-container'>
                                    <label htmlFor="categoryId">
                                        <div className='input-label-container'>
                                            <span>
                                                Category
                                            </span>
                                            {asterickElement}
                                        </div>
                                    </label>
                                    <select name="categoryId" id="categoryId" value={savedTemplate.categoryId} onChange={handleChange} required>
                                        <option value="">Select Category</option>
                                        <option value="WdsZGXF95Ik">Food & Drinks</option>
                                        <option value="qFj3F7Q9jZU2">Transport</option>
                                        <option value="Vv8g2kzJ2pE">Education</option>
                                        <option value="oJzt0HCM">Shopping</option>
                                        <option value="qp1OqH79I58">Entertainment</option>
                                        <option value="zovhu_x7Vmk">Groceries</option>
                                        <option value="sAQ0SSbPhO0">Medical</option>
                                        <option value="jjZ-7gl2QsE">Gifts</option>
                                        {/* dynamically Add value and dropdown menu option */}
                                        <option value="MTW1u4nhgiw">Dating</option>
                                        <option value="tlLG8-mNjKk">Gaming</option>
                                    </select>
                                </div>
                                <div className='individual-label-input-container'>
                                    <label htmlFor="defaultAmount">
                                        <div className='input-label-container'>
                                            <span>
                                                Paid Amount ($)
                                            </span>
                                            {asterickElement}
                                        </div>
                                    </label>
                                    <input type="number" id="defaultAmount" name='defaultAmount' value={savedTemplate.defaultAmount} onChange={handleChange} step="0.01" placeholder="1.00" required />
                                </div>
                            </div>

                            {/* checkbox */}
                            <div className='checkbox-save-template'>
                                <input type="checkbox" id="saveTemplate" onChange={handleCheckBoxChange} checked={isChecked} />
                                <label htmlFor="saveTemplate">Save as Quick Add Template</label>
                            </div>
                        </div>
                        {/* userid */}
                        <input type="text" value={savedTemplate.userId} hidden readOnly />
                        {/* reset + add savedTemplate button */}
                        <div className='call-to-action-button-container'>
                            <button className='reset-btn' onClick={() => handleReset()}>Reset</button>
                            <button className='call-to-action-btn' onClick={(e) => handleFormSubmit(e)}>Add Expense</button>
                        </div>

                    </form>

                </div>

            </main>
        </div>
    );
};
export default UpdateSavedTemplate;