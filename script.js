function estimateSteps() {
    const feetInput = document.getElementById('heightFeet');
    const inchesInput = document.getElementById('heightInches');
    const milesInput = document.getElementById('miles');
    const result = document.getElementById('result');

    const feet = parseInt(feetInput.value.trim(), 10);
    const inchesValue = inchesInput.value.trim();
    const inches = inchesValue === '' ? 0 : parseInt(inchesValue, 10);
    const miles = parseFloat(milesInput.value.trim());
    let message = '';

    // Input validation for feet/inches and miles
    if (!feetInput.value.trim()) {
        message = 'Height in feet is required.';
    } else if (isNaN(feet) || feet < 3 || feet > 7) {
        message = 'Height (feet) must be between 3 and 7.';
    } else if (isNaN(inches) || inches < 0 || inches > 11) {
        message = 'Height (inches) must be between 0 and 11.';
    } else if (!milesInput.value.trim()) {
        message = 'Distance is required.';
    } else if (isNaN(miles) || miles <= 0 || miles > 50) {
        message = 'Distance must be a number greater than 0, up to 50 miles.';
    }

    if (message) {
        result.textContent = message;
        result.classList.add('error');
        result.focus();
        return;
    }

    // Combine feet/inches, calculate steps
    const totalHeightInches = feet * 12 + inches;
    const stride = totalHeightInches * 0.43;
    const steps = Math.round(miles * 63360 / stride);
    result.textContent = 'Estimated steps: ' + steps;
    result.classList.remove('error');
}

document.getElementById('estimateBtn').addEventListener('click', estimateSteps);

document.getElementById('miles').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        estimateSteps();
    }
});

document.getElementById('toggleMode').addEventListener('click', function () {
    document.body.classList.toggle('dark-mode');
    const isPressed = this.getAttribute('aria-pressed') === 'true';
    this.setAttribute('aria-pressed', !isPressed);
});
