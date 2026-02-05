document.querySelector('form').addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.querySelector('input[placeholder="Your Name"]').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.querySelector('input[placeholder="Your Phone Number"]').value.trim();
    const message = document.querySelector('textarea[placeholder="Enter Your Message"]').value.trim();

    if (!name || !email || !phone || !message) {
        alert("Please fill all the fields");
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }
    localStorage.setItem('contactName', name);
    localStorage.setItem('contactEmail', email);
    localStorage.setItem('contactPhone',phone);
    localStorage.setItem('contactMessage',message);
    alert("Your message has been sent successfully");
    document.querySelector('form').reset();

    window.addEventListener('DOMContentLoaded', (event) => {
        const savedName = localStorage.getItem('name');
        const savedEmail = localStorage.getItem('email');
        const savedPhone = localStorage.getItem('phone');
        const savedMessage=localStorage.getItem('message');
      
        if (savedName || savedEmail||savedMessage||savedPhone) {
            console.log(`User's Name: ${savedName}`);
            console.log(`User's Email: ${savedEmail}`);
            console.log(`User's Phone: ${savedPhone}`);
            console.log(`User's Message: ${savedMessage}`);
        }
    });

});
