const priceInput = document.querySelector(".bill-input");
const peopleInput = document.querySelector(".people-input");
const customTipInput = document.querySelector(".custom-tip-input");
const tipButtons = document.querySelectorAll(".tip-button");
const errorMessage = document.querySelector(".error-message");
const resultFields = document.querySelectorAll(".amount-value");
const resetBtn = document.querySelector(".reset-button");


// When a tip percentage button is clicked
tipButtons.forEach(button => {
    button.addEventListener("click", function () {
        tipButtons.forEach(b => b.classList.remove("active"));
        this.classList.add("active");

        // Clear custom tip input when button is used
        customTipInput.value = '';

        calculateTip();
    });
});

// When typing a custom tip percentage
customTipInput.addEventListener("input", () => {
    tipButtons.forEach(b => b.classList.remove("active"));
    calculateTip();
});

// Calculate tip when bill or people input changes
priceInput.addEventListener("input", calculateTip);
peopleInput.addEventListener("input", calculateTip);

// Handle reset button click
resetBtn.addEventListener("click", resetForm); 

// Main function to calculate tip and total per person
function calculateTip() {
    const bill = parseFloat(priceInput.value);
    const people = parseFloat(peopleInput.value);
    let tipPercent;

    // Use custom tip if available
    if (customTipInput.value.trim() !== '') {
        tipPercent = parseFloat(customTipInput.value) / 100;
    } else {
        const activeBtn = [...tipButtons].find(b => b.classList.contains("active"));

        // Otherwise, use the selected button tip
        if (activeBtn) {
            tipPercent = parseFloat(activeBtn.textContent) / 100;
        }
    }

    // Only calculate if all inputs are valid
    if (isValid(bill, people, tipPercent)) {
        const tipAmount = bill * tipPercent;
        const totalPerPerson = (bill + tipAmount) / people;

        resultFields[0].textContent = `$${tipAmount.toFixed(2)}`;
        resultFields[1].textContent = `$${totalPerPerson.toFixed(2)}`;

        resetBtn.classList.add("active");
    } else {
        showDefaults();
    }

    // Show error message if people count is zero
    if (people === 0) {
        peopleInput.classList.add("active");
        errorMessage.style.display = "inline";
    } else {
        peopleInput.classList.remove("active");
        errorMessage.style.display = "none";
    }

}

// Validate bill, people, and tip inputs
function isValid(bill, people, tipPercent) {
    return !isNaN(bill) && !isNaN(people) && !isNaN(tipPercent) && bill > 0 && tipPercent >= 0 && people > 0;
}

// Reset result display to default values
function showDefaults() {
    resultFields[0].textContent = "$0.00";
    resultFields[1].textContent = "$0.00";
    resetBtn.classList.remove("active");
}

// Clear all inputs and reset the calculator
function resetForm() {
    priceInput.value = '';
    peopleInput.value = '';
    customTipInput.value = '';
    tipButtons.forEach(b => b.classList.remove("active"));
    showDefaults();
}

