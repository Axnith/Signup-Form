const pass = document.getElementById("password");
const cpass = document.getElementById("confirm-password");
const display = document.querySelector('.js-display');

cpass.addEventListener("input",()=>{
  if(cpass.value === ""){
    display.innerHTML = "";
    return;}
  if(cpass.value!==pass.value){
    display.innerHTML = "password does not match";
  }else{
    display.innerHTML = ""
  }
});

function displaySubmission(){
  const displaysignup = document.querySelector('.js-display-submission');
  const fname = document.getElementById("first-name");
  const firstname = fname.value;
  const lname = document.getElementById("last-name");
  const lastname = lname.value;
  let html = '';
  html = `<p>Welcome ${firstname} ${lastname}!</p>`;
  if(display.innerHTML===""){
  document.querySelector('.js-display-submission').innerHTML = html;
  document.getElementById("signup-form").reset();
  }
}

