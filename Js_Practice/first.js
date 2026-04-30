FirstName = "AhmadRaza";
console.log(FirstName)

console.log("Well Come to Ahmad");

document.getElementById("demo");

console.log(demo);

FirstName = "Hamza"
console.log(FirstName);

let age = 21;
console.log(age);

isFollow = false;
console.log(isFollow);

var a = 10;
a = 20;
console.log(a);

let b = 5;
b = 15;
console.log(b);

const c = 30;
console.log(c);

let d = 2;

let FullName = "Jawad";
console.log(FullName);

isFollow = false;
console.log(isFollow);

let x = null;
console.log(x);

let y = BigInt (123);
console.log(y);

let z = Symbol("Hello!");
console.log(z);

// Object
const Student = {
    name : ("Ali"),
    roll : 123,
    C : 2.3,
    age : 21,
    isPass : true, 
};
// Change Value
Student["age"] = Student["age"] + 1;  

console.log(Student.roll);
console.log(Student["name"]);
console.log(Student["age"]);
console.log(Student);

let val_1 = 5;
let val_2 = 10;
console.log("val_1 + val_2 =", val_1+val_2)
console.log("val_1 - val_2 =", val_1-val_2)
console.log("val_1 * val_2 =", val_1*val_2)
console.log("val_1 / val_2 =", val_1/val_2)

console.log("val_1 % val_2 =", val_1%val_2)
console.log("val_1 ** val_2 =", val_1**val_2)

// val_3++;
// val_3--;
// console.log(val_3)

let val_3 = 6;
let val_4 = 4;
console.log(val_3)

// val_3 += 4;
// val_3 -= 4;
// val_3 *= 4;
// val_3 /= 4;
// val_3 %= 4;

console.log(val_3);

let e = 10;
let f = 10;

console.log(e==f);
console.log(e!=f);

console.log(e>=f);
console.log(e<=f);

let g = 5;
let h = 5;

let cond_1 = g >= h;
let cond_2 = g == h;

// console.log(cond_1 && cond_2)
// console.log(cond_1 || cond_2)
console.log(!cond_2)

let Age = 15;
if (Age >= 18){
    console.log("You Can vote");
}
else{
    console.log("You cannot vote");
}

let num = 10;

if(num%2 == 0){
    console.log(num +" is Even")
}
else{
    console.log(num +" is Odd")
}

let mode = "dark";
let color;

if (mode == "dark")
{
    color = "black";
    console.log("Ali");
}
else if(mode == "blue")
{
    color = "blue";
}
else{
    color = "white";
}
// console.log(color);

let day = "Holiday";
    switch (day) {
    case 'Monday':
        console.log("7am")
        break;
    case 'Tuesday':
        console.log("8am")
        break;
    case 'Wednesday':
        console.log("9am")   
        break;
    case 'Thursday':
        console.log("10:00am")
        break;    

    default:
        console.log("11:00am")
        break;
}

for (let z=1; z<=5; z++){
    console.log("Ahmad")
}
console.log("Ali_6")

let i=1;
while(i<=5){
    console.log("Hello");
    i++;
}
console.log("Hamza_6")

let number = 1;
do{
    console.log("Ahmad_1");
    number++;
} while(number <= 5);

let str = "This is a boy \uD800";
console.log(str);
console.log(str.length);
console.log(str[8]);
console.log(str.toLowerCase());
console.log(str.toWellFormed());

let marks = [100, 200, 300, 400];
console.log(marks);
console.log(marks.length);
console.log(marks[2]);
marks[2] = 20;
console.log(marks[2]);

for(let i = 0; i < marks.length; i++){
    console.log(marks[i]);
}

let Fruits = ["Apple", "Banana", "Orange", "Mango"];
Fruits.push("Any Other");
console.log(Fruits);
Fruits.pop();
console.log(Fruits);


function myFunction(p1, p2){
    return p1*p2;
}
console.log(myFunction(3,4));


const mFunction = (p3, p4) => p3 * p4;
console.log(mFunction(3, 4));
