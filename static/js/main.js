// Disable submit button and show "Processing..." when form is submitted
const form = document.querySelector('form');
const submitButton = document.querySelector('button');

form.addEventListener('submit', () => {
    submitButton.disabled = true;
    submitButton.textContent = "Processing...";
});
