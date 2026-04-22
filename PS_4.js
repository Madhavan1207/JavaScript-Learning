/*let marks = [85,97,44,37,76,60];
sum = 0;
for(let i of marks){
    sum+=i;
}
console.log(sum);
let avg = sum/marks.length;
console.log("Average marks of the entire class ", avg );

let price = [250,645,300,900,50];
for(let i = 0; i<price.length; i++){
    let off = price[i] - (price[i]/10);
    price[i] = off;
}
console.log("Final Price after applying array is", price);*/

let companies = ["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"]
companies.shift();
console.log(companies);
companies.splice(1,1,"Ola");
console.log(companies);
companies.push("Amazon");
console.log(companies);