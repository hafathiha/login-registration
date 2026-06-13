// Login Validation
const loginForm = document.getElementById("loginForm");

if(loginForm){
    loginForm.addEventListener("submit", function(e){
        e.preventDefault();

        let username = document.getElementById("loginUser").value.trim();
        let password = document.getElementById("loginPass").value.trim();

        if(username === "" || password === ""){
            alert("Please fill in all fields.");
            return;
        }

        alert("Login Successful! 🎉");
        loginForm.reset();
    });
}

// Sign Up Validation
const signupForm = document.getElementById("signupForm");

if(signupForm){
    signupForm.addEventListener("submit", function(e){
        e.preventDefault();

        let username = document.getElementById("signupUser").value.trim();
        let email = document.getElementById("signupEmail").value.trim();
        let password = document.getElementById("signupPass").value;
        let confirm = document.getElementById("confirmPass").value;

        if(username === "" || email === "" || password === "" || confirm === ""){
            alert("Please fill in all fields.");
            return;
        }

        if(password.length < 6){
            alert("Password should be at least 6 characters.");
            return;
        }

        if(password !== confirm){
            alert("Passwords do not match!");
            return;
        }

        alert("Registration Successful! 🎉");
        signupForm.reset();
    });
}