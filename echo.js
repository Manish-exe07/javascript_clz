const passwordInput = document.getElementById('passwordInput');
const strengthIndicator = document.getElementById('strengthIndicator');

passwordInput.addEventListener('input', () => {
    // 1. Instantly remove any spaces from the input field
    passwordInput.value = passwordInput.value.replace(/\s/g, '');
    
    // 2. Grab the updated, space-free password
    const password = passwordInput.value;

    // Define validation rules
    const isLongEnough = password.length >= 6;
    const hasNumber = /\d/.test(password);

    // Combine conditions
    if (isLongEnough && hasNumber) {
        strengthIndicator.textContent = 'Strong';
        strengthIndicator.style.color = 'green';
    } else {
        strengthIndicator.textContent = 'Weak';
        strengthIndicator.style.color = 'red';
    }
});

const toggleBtn = document.getElementById('toggleBtn');
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    display.style.color = 'white';
});