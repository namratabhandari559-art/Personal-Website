
const menu = document.getElementById("menu")
const navbar = document.getElementById("navbar") 

menu.addEventListener("click", ()=>{
    navbar.classList.toggle("active");
});
   
function validate(){
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let contact = document.getElementById("phone").value.trim();
   
   if (name === ""){
       alert("Please enter your name");
       return false;
   }

   if (!email.includes("@") || !email.includes(".")){
       alert("Invalid Email");
       return false;
   }
   if(phone !== "" && phone.length<10)
   {
    alert("Phone number should at least 10 digits");
   }

   alert("Form Submitted successfully.");
   return true;
}