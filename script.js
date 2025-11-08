const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if (bar) {
    bar.addEventListener('click',() =>{
        nav.classList.add('active');
    });
}

if (close) {
    close.addEventListener('click',() =>{
        nav.classList.remove('active');
    });
}

function validateForm() {
    // Get form elements
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const dob = document.getElementById('dob').value;
    const gender = document.getElementById('gender').value;
    const status = document.querySelector('input[name="status"]:checked');
    const terms = document.getElementById('terms').checked;

    // Validation checks
    if (name.length <= 5) {
        alert('Name must be longer than 5 characters.');
        return false;
    }

    if (!email.endsWith('@gmail.com')) {
        alert('Email must be a @gmail.com address.');
        return false;
    }

    if (!dob) {
        alert('Date of birth must be filled.');
        return false;
    }

    if (!gender) {
        alert('Gender must be selected.');
        return false;
    }

    if (!status) {
        alert('Status must be selected.');
        return false;
    }

    if (!terms) {
        alert('You must agree to the terms and conditions.');
        return false;
    }

    alert('Form submitted successfully!');
}