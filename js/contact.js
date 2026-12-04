
// ========================================
// FOLDWELL LAUNDRY STUDIO
// CONTACT FORM VALIDATION
// ========================================

const contactForm = document.getElementById("contact-form");

const nameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");

const formFeedback = document.getElementById("form-feedback");


// Display an error message
function showError(input, errorId, message) {
    const errorElement = document.getElementById(errorId);

    errorElement.textContent = message;
    input.setAttribute("aria-invalid", "true");
}


// Clear an error message
function clearError(input, errorId) {
    const errorElement = document.getElementById(errorId);

    errorElement.textContent = "";
    input.removeAttribute("aria-invalid");
}


// Validate the contact form
function validateContactForm() {
    let isValid = true;

    // Clear previous errors
    clearError(nameInput, "name-error");
    clearError(emailInput, "email-error");
    clearError(subjectInput, "subject-error");
    clearError(messageInput, "message-error");

    formFeedback.textContent = "";

    // Validate name
    if (nameInput.value.trim().length < 2) {
        showError(
            nameInput,
            "name-error",
            "Please enter a name with at least 2 characters."
        );

        isValid = false;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailInput.value.trim())) {
        showError(
            emailInput,
            "email-error",
            "Please enter a valid email address."
        );

        isValid = false;
    }

    // Validate subject
    if (subjectInput.value === "") {
        showError(
            subjectInput,
            "subject-error",
            "Please select an enquiry topic."
        );

        isValid = false;
    }

    // Validate message
    if (messageInput.value.trim().length < 10) {
        showError(
            messageInput,
            "message-error",
            "Your message must contain at least 10 characters."
        );

        isValid = false;
    }

    return isValid;
}


// Handle form submission
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (validateContactForm()) {
        formFeedback.textContent =
            "Thank you! Your enquiry has been validated successfully. This is a demonstration form and your message has not been sent.";

        formFeedback.style.color = "#263D35";

        contactForm.reset();

        console.log("Contact form validation successful.");
    } else {
        formFeedback.textContent =
            "Please review the highlighted fields and try again.";

        formFeedback.style.color = "#A12D2D";

        // Focus the first invalid field
        const firstInvalidField = contactForm.querySelector(
            '[aria-invalid="true"]'
        );

        if (firstInvalidField) {
            firstInvalidField.focus();
        }
    }
});
