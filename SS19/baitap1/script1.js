let email = document.getElementsByClassName(".email");
let password = document.getElementsByClassName(".password");
let confirmForm = document.getElementsByClassName(".confirm");
let formregister = document.getElementById("form-register");

formregister.addEventListener("submit" , function(event){
     event.preventDefault();
     let emailValue = formregister.email.value ;
     let passwordValue = formregister.password.value;
     let confirmValue = formregister.confirm.value ;

   user = {
    email: emailValue,
    password: passwordValue,
    confirm : confirmValue,
   }


  localStorage.setItem("users", JSON.stringify(user));
  alert("Đã lưu thành công!");

});