// Live Clock
function updateClock(){

const now=new Date();

document.getElementById("clock").innerHTML=
now.toLocaleTimeString();

}

setInterval(updateClock,1000);

updateClock();


// Dark Mode

const btn=document.getElementById("themeBtn");

btn.onclick=function(){

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark"))

btn.innerHTML="☀ Light Mode";

else

btn.innerHTML="🌙 Dark Mode";

}


// Random Background

const colors=["#f5f5f5","#FFF8DC","#E6F7FF","#FFE4E1","#F0FFF0"];

document.getElementById("colorBtn").onclick=function(){

let random=colors[Math.floor(Math.random()*colors.length)];

document.body.style.background=random;

}


// Contact Form

document.getElementById("form").addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value;

let email=document.getElementById("email").value;

if(name==""||email==""){

document.getElementById("result").innerHTML="Please fill all fields";

document.getElementById("result").style.color="red";

}

else{

document.getElementById("result").innerHTML="Message Sent Successfully!";

document.getElementById("result").style.color="green";

this.reset();

}

});
