 document.getElementById("loginForm").addEventListener("submit", function (e) {

    e.preventDefault();
    
         let username = document.getElementById("username").value.trim();
         let password = document.getElementById("password").value;
         let confirmpass = document.getElementById("confirmpass").value;
         let error = document.getElementById("error");

         error.textContent="";
         error.style.color="black";
         error.style.textAlign="center";
         error.style.fontFamily="Arial, Helvetica, sans-serif"

         // username validation

         if(username.length < 6 ){
            error.textContent=" Username must be atleast 6 letters !";
            return;
         }

         // password validation

         if(password.length < 6){
            error.textContent = " Password must be atleast 6 characters !" 
            return;
         }

         if(!/[A-Z]/.test(password)){
            error.textContent = " Password must contain atleast one uppercase character !"
            return;
         }

         if(!/[a-z]/.test(password)){
            error.textContent = " Password must contain atleast one lowercase character !"
            return;
         }

         if(!/[0-9]/.test(password)) {
            error.textContent = " Password must contain atleast one number !"
            return;
         }

         // confirm password

         if(password !==confirmpass) {
            error.textContent = "Passwords does not match";
            return;
         }
          
         // save username to local storage

         localStorage.setItem("quizUsername", username);

         // All conditions are satisfied  show successful
            
         error.style.color="lightgreen";
         error.textContent = " registration Successful redirecting....";


         // Redirect to login or quiz page

         setTimeout(()=> {
         window.location.href="quiz.html";
        }, 800);
    });