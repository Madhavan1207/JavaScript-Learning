let button = document.querySelector("#mode");
let body = document.querySelector("body");

// let currmode = "light";
// button.addEventListener("click",() => {
//     if(currmode === "light"){
//         currmode = "dark";
//         console.log(currmode);
//         body.style.backgroundColor = "black";    
//     }else{
//         currmode = "light";
//         console.log(currmode);
//         body.style.backgroundColor = "white";
//     }
// })

let currmode = "light";
button.addEventListener("click",() => {
    if(currmode === "light"){
        currmode = "dark";
        console.log(currmode);
        body.classList.remove("light");
        body.classList.add("dark");   
    }else{
        currmode = "light";
        console.log(currmode);
        body.classList.remove("dark");
        body.classList.add("light");
    }
})