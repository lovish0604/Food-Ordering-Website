document.getElementById('SignUp-form').addEventListener('submit', function(event) {
    event.preventDefault();
  
    const name = document.querySelector('input[placeholder="Enter Name"]').value.trim();
    const email = document.querySelector('input[placeholder="Enter Email"]').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();
  
    if (!name || !email || !password || !confirmPassword) {
        alert("All fields are required.Please fill in all the details.");
        return;
    } 
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        // alert("Please enter valid email address.");
        return;
    }
    if (password !== confirmPassword) {
        alert("Passwords does not match");
        return;
    }

    localStorage.setItem('name', name);
    localStorage.setItem('email', email);
    localStorage.setItem('password', password);

    setTimeout(() => {
        alert("Sign up successful");
        document.getElementById('SignUp-form').reset();
    }, 2000);
    

});
document.getElementById('login').addEventListener('click',function(event){
    event.preventDefault();;
    setTimeout(function(){
        window.location.href="Login-page.html";
    },1000);
});

