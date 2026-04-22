
/* function vowel(Name){
    let count = 0;
    for(let i = 0; i<Name.length; i++){
        let lc = Name[i].toLowerCase();
        if(lc == 'a'||lc == 'e'||lc == 'i'||lc== 'o'||lc == 'u' ){
            count++;
        }
    }
    console.log(count);
}   */

/*const vowel= (Name) => {
    let count = 0;
    for(let i = 0; i<Name.length; i++){
        let lc = Name[i].toLowerCase();
        if(lc == 'a'||lc == 'e'||lc == 'i'||lc== 'o'||lc == 'u' ){
            count++;
        }
    }
    console.log(count);
}

vowel("madhav");  */

/* arr = [2,5,7,8,6];
const Csar = (val) => {
    console.log(val*val);
}
arr.forEach(Csar);  */

/* let marks = [88, 90, 56, 92, 67, 95];
let high = marks.filter((val) => {
    return val>90;
})

console.log(high);  */

let user = prompt("Enter a number");
let arr = [];
for(let i = 1; i<=user; i++){
    n = parseInt(prompt("Enter element one by one"));
    arr[i] = n;
}
console.log(arr);

let sum = arr.reduce((prev,curr) => {
    return prev+curr;
})

console.log(sum);

let product = arr.reduce((prev,curr) => {
    return prev*curr;
})

console.log(product);