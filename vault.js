const dashboardBtn=document.getElementById("dashboardBtn");

const logoutBtn=document.getElementById("logoutBtn");

const addPasswordBtn=document.getElementById("addPasswordBtn");

const modal=document.getElementById("passwordModal");

const cancelBtn=document.getElementById("cancelBtn");

const saveBtn=document.getElementById("saveBtn");

dashboardBtn.onclick=function(){

window.location.href="dashboard.html";

};

logoutBtn.onclick=function(){

localStorage.removeItem("loggedIn");

window.location.href="login.html";

};

addPasswordBtn.onclick=function(){

modal.style.display="flex";

};

cancelBtn.onclick=function(){

modal.style.display="none";

};

window.onclick=function(e){

if(e.target===modal){

modal.style.display="none";

}

};

saveBtn.onclick=function(){

const website=document.getElementById("website").value;

const username=document.getElementById("username").value;

const password=document.getElementById("password").value;

const category=document.getElementById("category").value;

if(

website===""||

username===""||

password===""

){

alert("Please fill all fields");

return;

}

let passwords=

JSON.parse(localStorage.getItem("passwords"))||[];

passwords.push({

website,

username,

password,

category

});

localStorage.setItem(

"passwords",

JSON.stringify(passwords)

);

modal.style.display="none";

document.getElementById("website").value="";

document.getElementById("username").value="";

document.getElementById("password").value="";

alert("Password Saved Successfully ✅");

};