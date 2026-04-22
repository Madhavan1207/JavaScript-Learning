// let h2 = document.querySelector("h2");
// h2.innerText += " from Apna College";


let boxes = document.querySelectorAll(".box");
console.log(boxes[0]);
console.log(boxes[1]);
console.log(boxes[2]);

let idx = 1;
for(let i of boxes){
    i.innerText = `New Unique Value ${idx}`;
    idx ++;
}

// boxes[0].innerHTML = "New Unique Vale 1";
// boxes[1].innerHTML = "New Unique Vale 2";
// boxes[2].innerHTML = "New Unique Vale 3";

// let index = 1;
// for(let i = 0; i<boxes.length; i++){
//     boxes[i].innerText = `New Unique Value ${index}`;
//     index ++;
// }