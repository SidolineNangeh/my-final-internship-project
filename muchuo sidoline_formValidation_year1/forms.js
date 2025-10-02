 // Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const countryCodeSelect = document.getElementById('countryCode');
    const telephoneInput = document.getElementById('telephone');
    const locationInput = document.getElementById('location');
    const passwordInput = document.getElementById('password');
    const generatePasswordBtn = document.getElementById('generatePassword');

    // Validation functions
    const setError = (element, message) => {
        const errorDisplay = element.nextElementSibling;
        errorDisplay.textContent = message;
        element.classList.add('invalid');
    };

    const clearError = (element) => {
        const errorDisplay = element.nextElementSibling;
        errorDisplay.textContent = '';
        element.classList.remove('invalid');
    };

    const validateName = () => {
        const value = nameInput.value.trim();
        if (value === '') {
            setError(nameInput, 'Name cannot be empty');
            return false;
        }
        clearError(nameInput);
        return true;
    };

    const validateEmail = () => {
        const value = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            setError(emailInput, 'Enter a valid email (e.g., user@domain.com)');
            return false;
        }
        clearError(emailInput);
        return true;
    };

    const validateTelephone = () => {
        const countryCode = countryCodeSelect.value;
        const phoneNumber = telephoneInput.value.trim();
        const fullNumber = countryCode + phoneNumber;
        // Ensure phone number is digits only and total length (with country code) is 10-14
        const phoneRegex = /^\+\d{9,13}$/;
        if (!/^\d+$/.test(phoneNumber)) {
            setError(telephoneInput, 'Phone number must contain only numbers');
            return false;
        }
        if (!phoneRegex.test(fullNumber)) {
            setError(telephoneInput, 'Phone number with country code must be 10-14 digits');
            return false;
        }
        clearError(telephoneInput);
        return true;
    };

    const validateLocation = () => {
        const value = locationInput.value.trim();
        // Check for format: street, city, state, country
        const locationRegex = /^[^,]+,\s*[^,]+,\s*[^,]+,\s*[^,]+$/;
        if (!locationRegex.test(value)) {
            setError(locationInput, 'Enter location as: street, city, state, country');
            return false;
        }
        clearError(locationInput);
        return true;
    };

    const validatePassword = () => {
        const value = passwordInput.value;
        // Check for: 8+ chars, uppercase, lowercase, number, special char
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passwordRegex.test(value)) {
            setError(passwordInput, 'Password must be 8+ characters with uppercase, lowercase, number, and special character');
            return false;
        }
        clearError(passwordInput);
        return true;
    };

    // Password generator
    generatePasswordBtn.addEventListener('click', () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@$!%*?&';
        let password = '';
        for (let i = 0; i < 12; i++) {
            password += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        passwordInput.value = password;
        validatePassword();
    });

    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const isValid = validateName() && validateEmail() && validateTelephone() && validateLocation() && validatePassword();
        if (isValid) {
            alert('Form submitted successfully!');
            form.reset();
        }
    });

    // Real-time validation
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    telephoneInput.addEventListener('input', validateTelephone);
    countryCodeSelect.addEventListener('change', validateTelephone);
    locationInput.addEventListener('input', validateLocation);
    passwordInput.addEventListener('input', validatePassword);
});