
// ========================================
// FOLDWELL LAUNDRY STUDIO
// PRICE ESTIMATOR
// ========================================

// Get the estimator form
const estimatorForm = document.getElementById("price-estimator");

// Get the form inputs
const serviceType = document.getElementById("service-type");
const quantityInput = document.getElementById("quantity");

// Get the result elements
const estimateTotal = document.getElementById("estimate-total");
const estimateMessage = document.getElementById("estimate-message");


// Listen for form submission
estimatorForm.addEventListener("submit", function (event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get the selected service price
    const price = Number(serviceType.value);

    // Get the quantity entered by the customer
    const quantity = Number(quantityInput.value);


    // Validate the selected service
    if (!serviceType.value) {

        estimateTotal.textContent = "R0.00";
        estimateMessage.textContent = "Please select a laundry service.";

        serviceType.focus();
        return;
    }


    // Validate the quantity
    if (
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 100
    ) {

        estimateTotal.textContent = "R0.00";
        estimateMessage.textContent =
            "Please enter a whole number between 1 and 100.";

        quantityInput.focus();
        return;
    }


    // Calculate the estimated cost
    const total = price * quantity;


    // Format the amount as South African currency
    const formattedTotal = new Intl.NumberFormat("en-ZA", {
        style: "currency",
        currency: "ZAR"
    }).format(total);


    // Display the estimated result
    estimateTotal.textContent = formattedTotal;

    estimateMessage.textContent =
        `Your estimated cost for ${quantity} unit(s) is ${formattedTotal}.`;


    // Log the calculation for development testing
    console.log("Price estimate:", {
        service: serviceType.options[serviceType.selectedIndex].text,
        quantity: quantity,
        total: total
    });

});
