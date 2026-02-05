document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); 
    const Username = document.querySelector('input[placeholder="Username"]').value.trim();
    const Password = document.getElementById('Password').value.trim();
    if(!Username||!Password ){
        alert("Plese fill the details");
        return;

    }
    localStorage.setItem('Username', Username);
    localStorage.setItem('Password', Password);

    setTimeout(() => {
        alert("Login is successful");
        window.location.href='HomePage.html';
    }, 1000);

});

document.getElementById('signUpButton').addEventListener('click',function(event){
    event.preventDefault();
    setTimeout(function(){
        window.location.href='login-sign.html';
    },500);
});
window.addEventListener('DOMContentLoaded', (event) => {
    const savedUsername = localStorage.getItem('Username');
    if(savedUsername){
        console.log(`Saved Username:$(savedUsername)`);
    }
});