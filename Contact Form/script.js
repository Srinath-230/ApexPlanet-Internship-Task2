document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const company = document.getElementById('company');
    const projectType = document.getElementById('projectType');
    const budget = document.getElementById('budget');
    const details = document.getElementById('details');

    form.addEventListener('submit', function(event) {
        let isValid = true;
        document.querySelectorAll('.error-message').forEach(e => e.remove());

        if (name.value.trim() === '') {
            showError(name, 'Name is required.');
            isValid = false;
        }

        if (email.value.trim() === '') {
            showError(email, 'Email is required.');
            isValid = false;
        } else if (!isValidEmail(email.value.trim())) {
            showError(email, 'Please enter a valid email address.');
            isValid = false;
        }

        if (projectType.value === '') {
            showError(projectType, 'Please select a project type.');
            isValid = false;
        }

        if (budget.value === '') {
            showError(budget, 'Please select an estimated budget.');
            isValid = false;
        }

        if (details.value.trim() === '') {
            showError(details, 'Project details are required.');
            isValid = false;
        }

        if (!isValid) {
            event.preventDefault(); 
        } else {
            alert('Inquiry sent successfully! I will get back to you shortly.');
        }
    });

    function showError(input, message) {
        const formGroup = input.parentElement;
        const error = document.createElement('div');
        error.className = 'error-message';
        error.style.color = 'red';
        error.style.fontSize = '12px';
        error.style.marginTop = '5px';
        error.textContent = message;
        formGroup.appendChild(error);
    }

    function isValidEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
});