let button = document.createElement("button");
button.innerText = "click me";

button.style.backgroundColor = "red";
button.style.color = "white";

let body = document.querySelector("body").prepend(button);

let p = document.querySelector("p");
p.getAttribute("class")     // color : green
// p.setAttribute("class","newClass");   
//  background-color change to orange but text color is removed from green 
// initial style is completely removed when u change the class name so to prevent this we use classList

p.classList.add("newClass");

console.log(p.classList);
