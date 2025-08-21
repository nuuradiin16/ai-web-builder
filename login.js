function login(){
  const email=document.getElementById("email").value.trim();
  const password=document.getElementById("password").value.trim();
  const errorMsg=document.getElementById("errorMsg");

  if(!email||!password){
    errorMsg.style.display="block";
    errorMsg.innerText="Please enter email and password!";
    return;
  }

  // Dummy login (replace with backend)
  if(email==="admin@aiweb.com" && password==="123456"){
    alert("Login successful! 🚀");
    window.location.href="dashboard.html";
  }else{
    errorMsg.style.display="block";
    errorMsg.innerText="Invalid email or password!";
  }
}
