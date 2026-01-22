function toggleSchedule(){
document.getElementById("scheduleList").classList.toggle("hidden");
}
function validateForm(){
let n=document.getElementById("name").value;
let e=document.getElementById("email").value;
if(n==""||e==""){alert("Fill all fields");return false;}
alert("Registration successful");return false;
}
