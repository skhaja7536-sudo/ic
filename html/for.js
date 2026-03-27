for(let i=0; i<5; i++) {
    let message = "arigatho";
    console.log(message);
}
// console.log(message);


let sport = "kabbadi"
let rider = "pardeep nerwal"
if(sport !=="kabbadi") {
    console.log("the captain of patna pirates is:", rider);  
} else {
    console.log("won three cups in pro kabbadi");
}

// ternary operator 
console.log(10 +20 == 30 ? "true":"false");
console.log(10+20 == 40 ? "true" : "false");
// the below line can be executed on html file  
// alert("hello mosh mosh");
console.log("========================================")

// type casting of data types 

let a ="43"
let n = 84;

let x = parseInt(a);
let y = String(n);
console.log(typeof(x))
console.log(typeof(y));
n = true;
console.log(typeof(n));

console.log("================================")

// Switch statement
//  let name = prompt("enter your name:");

//  let marks = prompt("enter your marks");
 let marks = 89;
 switch(marks) {
     case (marks > 90 && marks <= 100): 
     console.log("you rocked");
     break;
     case (marks > 70 && marks <= 90):
        console.log("you nailed it buddy")
        break;
     case marks >= 50 && marks < 70 : 
     console.log("u passed try better");
     break;
     default :
     console.log("failed try again");
     break;
 }

console.log("================================")
 //  functions 

// function expression

// function expression means assigining a function to a variable check it down to know
let b = function apple() {
    console.log("apple is from kashmir");
    console.log("this is expression funnction");
}

// u ccannot call function with function name use variabe name to ccall and wwith paranthesis

b();


// anonymous function

// this fumction is written without the function name so we call this function as anonymous function check it out below

let c = function() {
console.log("arigatho")
console.log("this is anonymous function")
}

// you can call this function just by paranthesis even it is assigned to any variable or anything and u can even call with variable with ()
c();

// function with parameters and return value 

function add(x,y){
    return x+y;
}

console.log(add(10,30));
console.log(add("nami","zoro"));
console.log("================================")

// array methods 
// / push() , pop(), join(), shift(),unshift(), concat(), forEach(),slice(),splice(),indexOf();

let arra = ["mahito", "gojo", 1 ,45, true , false, {name:"satoru"}, {age:30}];
arra.push("naruto", "kenchin")  // push adds the elements in the last of the array
console.log(arra);
arra.pop();                    // pop deletes from the last see kenchin element is removed
console.log(arra);
arra.shift();                     // shift removes the first elements from the array
arra.unshift("sasuke", "kakashi");          // unshift add the elements from beginning in array push adds elemts in last  
console.log(arra)

let marr = ["gun","bunn"];
console.log(arra.concat(marr));
console.log(marr.join(""));
console.log(marr.join("."));
console.log("===================")

// splice and slice 

// slice gets the range of array u asked like ( 0, 5) get u four indices 0,1,2,3,4 

let arr = [1,2,3,4,5,6,7,8,9];
 let sliced = arr.slice(0,5);  // slice jst gets acts as subbstring but in array it bring u thee elements in range and it doesnot change the array
console.log(arr);
let spliced = arr.splice(5,);  // splice changes the array it removes the elements in range given and u can even add by using splice see below example
arr.splice(5,0, "added");   // adds a value to the array
console.log(sliced);

console.log(spliced);
console.log(arr);
console.log("===================")

// IndexOf method 

let z = [1,2,3,5,6,7,19,30];
let number = z.indexOf(40);   // there is no value in z that is 40 
if(number ===-1){    //if number is strictly equal to -1 means if there is no number that is 40 in z then its true and enter in to the if statement   
    z.unshift(40);
}
console.log(z);

console.log(z.indexOf(5));

console.log("===================")
// forEach method 

let num = [10,20,30,40,50,60,70];
let names = ["luffy", "nami","asta","yami","zoro","sanji","yuno"];
num.forEach(function(a){
    console.log(a * 2);
})

console.log("======")
names.forEach(function(v){
    console.log(v)
})

console.log("==============================")

// single dimension arrays and multi dimension arrays 

let arrs = [10,20,30,40,50,60];
console.log(arrs[1])
console.log(arrs[2])
console.log(arrs[4])

console.log("------------------------")

let ma = [
    [10,20,30,40,50],
    [60,70,80,90],
    [110,120,130]
]

console.log(ma[0])
console.log(ma[1])
console.log(ma[2])
console.log(ma[1][2])
console.log(ma[0][4])
console.log(ma[2][2])

console.log("------------------")
// three dimensional array 

let td = [
    [
        [10,20,30,40,50],
        [30,40,50,60,70]
    ],
    [
        [100,120,130,140],
        [150,160,170,180]
    ]
]

console.log(td[0][0][3])
console.log(td[0][1][2])
console.log(td[1][0][0])
console.log(td[1][1][3])

// String methods 
// split() method -

let string = "this string is used to shoe the split method"

let ar = string.split(" ");
console.log(ar); 
console.log(string.split(""));
console.log(string.split(" "));

// trim method 

let student = "  arigthooo   "
console.log(student)            //trimminng the leading and trailing spaces
console.log(student.trim());

//  charAt() method 

let stu = "zoro ronoroa"
console.log(stu.charAt(0))
console.log(stu.charAt(1))
console.log(stu.charAt(2))
console.log(stu.charAt(3))
console.log(stu.charAt(100)) // if you provide index out of bounds then it does not show any error it just shows an empty space for the index


// object creation 

class employee {
   constructor(ename, eid, esalary, erole) {
    this.ename = ename;
    this.eid =eid
    this.esalary = esalary
    this.erole = erole  
   }

   work() {
    console.log("working here, mind your business");
   }

   project() {
    console.log("our project is going on right now");
   }

   display() {
    console.log(this.eid)
    console.log(this.ename)
    console.log(this.esalary)
    console.log(this.erole)
   }
}
   const e1 = new employee("abhi",1,10000,"sde");
   e1.display();
   e1.work();
   e1.project();

console.log("---------------------------------");
// repetation and automation

let amount = 5000; 
let days = 300 ;
let interest = amount * 0.10;

for(let i =1; i<= days; i++) {
    if(i % 30 == 0) {
        amount += interest;
       
        console.log("The total amount with interest for every month ",amount);
    }
}
 console.log("The interest for every 30 days : ", interest);

//  removing duplicates using loop in a list 

 let nums = [1,1,8,3,3,4,4,5,2,2,6,7,5,6,7] 
 let copy = [];
 for(let i =0; i<nums.length; i++) {
    
 }


console.log("---------------------------------");

// high order function

function openbms(callsearch, callseats, callbookticket) {
    console.log("open book my show")
    callsearch();
    callseats();
    callbookticket();
}

function search(){
    console.log("searched a movie");
}

function seats() {
    console.log("selecting seats");
}

function bookticket() {
    console.log("booked ticket");
}

openbms(search, seats, bookticket);


// function returning another function

function xys() {
    let a = 30;

    return function y(){
        console.log(a);
    }
}
let res = xys();
console.log(res);

console.log(xys());
