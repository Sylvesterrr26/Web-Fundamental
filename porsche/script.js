document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const formData = {
        firstName: document.getElementById('first-name').value,
        lastName: document.getElementById('last-name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value,
    };

    
    if (!formData.firstName || !formData.email) {
        alert('Please fill out the required fields.');
        return;
    }

    // Here you can handle the form submission, e.g., send it to a server
    console.log('Form submitted:', formData);


    document.getElementById('contact-form').reset();

    
    alert('Thank you for contacting us. We will get back to you soon.');
});
