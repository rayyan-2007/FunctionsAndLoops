//1) Even or Odd?
//Requirement
//Write an arrow function that takes a number and returns "Even" if the number is even, otherwise "Odd".
//Use the modulo operator.
// use return -> Sends a value back to where the function was called , Sends a value back to where the function was c/alled
//Function is called
//Function runs
//return sends result back to caller
const num = (a) => {
   const ans =  a % 2===0 ? "Even" : "Odd";
    return ans;
}

const ans = num(0);
console.log(ans);

//check(4) → "Even"
//check(7) → "Odd"
//check(0) → "Even"

//2) Result Evaluator — Pass or Fail?

function Student(marks){

    const check = marks;

    if(marks<0 || marks>100){
    console.log("You entered a invalid number!")
    return null;
    }

   else if(check>=50 && check<=100){
         return "pass";
    }

    else{
         return "fail";
    }

}


const result = Student(111);
console.log(result);

//Requirement
//Write a function that takes student marks (0–100).
// Return:
//"Pass" if marks ≥ 50
//"Fail" if marks < 50
//If marks are outside 0–100, log "Invalid marks" and return null.

//3) Maximum Finder — Largest of Three Numbers?

const findmax = (x,y,z) => {
    let find1 = x;
    let find2 = y;
    let find3 = z;
    if(find1>=find2 && find1>=find3){
        return find1;
    }
    else if(find2>=find1 && find2>=find3){
        return find2;
    }
    else{
        return find3;
    }
}
const r = findmax(10,11,40);
console.log(r);

//Requirement
//Write an arrow function that takes three numbers and returns the largest value.
//Do not use built-in math helpers.
//Sample test data
//findMax(10, 25, 15) → 25
//findMax(5, 3, 8) → 8
//findMax(9, 9, 2) → 9

//4) Accumulator — Sum from 1 to N
//Requirement
//Write a function that takes a positive number n and returns the total sum from 1 to n using a loop.
//Sample test data
//sumToN(5) → 15
//sumToN(10) → 55

let n ;
const SumTN = (n) =>{ 
    if(n<=0){
        console.log("invalid input!");
    }
    let sum = 0;
    for(let i=1; i<=n; i++){
        sum = sum + i;
    }
    return sum;
}

let results = SumTN(11);
console.log("Total sum:", results);


//5) Multiplication Table Generator ?


//Requirement
//Write a function that prints the multiplication table of a given number from 1 to 10 using a loop.
//Sample test data


const table = (o) =>{
    for(let i=1; i<=o; i++){
        console.log(i ,"*",i,"=",i*i);

    }

}
const final = table(10);
console.log(final);

//6) Digit Counter — Number Length Finder
//Requirement
//Write a function that counts how many digits exist in a number using a loop (no string conversion).
//Sample test data
//countDigits(1234) → 4
//countDigits(9) → 1
//countDigits(10000) → 5
//% 10 → gives last digit
// / 10 + Math.floor → removes last digit
 
//Both are always used together in problems like:


function number(n){
    let count = 0;
      while(n>0){
            n = Math.floor(n/10);
            count = count + 1;
    }   
    return count;
   
}
n = number(12345);
console.log("total count :", n);


//7) Number Reverser
//Requirement
//Write a function that reverses the digits of a number using mathematical operations.
//Sample test data
//reverseNumber(1234) → 4321
//reverseNumber(500) → 5
//reverseNumber(91) → 19

function reverseNumber(num) {
    let reversed = 0;
    while(num>0){
        let reminingDigit = num % 10; //4,3,2,1
        reversed = reversed * 10 + reminingDigit; //-> 0*10+4 = 4;, 4*10+3 = 43; 43*10+2=432; 432*10+1=4321;
        num = Math.floor(num / 10);   //                         
    }                                                                   
    return reversed;                                                      
}                                                                         
                                                            
 let answer = reverseNumber(1234);
    console.log("reverse count : ", answer);

    //8) Factorial Engine


 const factorial = (n) => {
    if(n<0){
        console.log("invalid input!")
    }
    let fact = 1;
    for(let i=1; i<=n; i++){
        fact = fact * i;
    }
    return fact;
}
Factans = factorial(5);
console.log(Factans);
//Requirement
//Write a function that calculates the factorial of a number using a loop.
//Factorial rule:
//n! = n × (n-1) × ... × 1

//Sample test data
//factorial(5) → 120
//factorial(3) → 6
//factorial(1) → 1


//9) Prime Validator
//Requirement
//Write a function that checks whether a number is prime.
//Return:
//true → prime
//false → not prime

const Prime = (n) =>{  
     if(n<=1){
        return false;
     }
     for(let i=2; i<=Math.sqrt(n); i++){  
        if(n % i === 0){
            return false
        }
    }
     return true;
}   
let Validator = Prime(15)
console.log(Validator)
//Use a loop to test divisibility.
//Sample test data
//isPrime(7) → true
//isPrime(10) → false
//isPrime(2) → true


//10) Pattern Builder — Star Triangle
//Requirement
//Write a function that prints a star pattern based on a number input using nested loops.
//Pattern format:
//*
//**
//***
//****

//Sample test data
//printPattern(4)

const pattern = (n) => 
{
    for(let  i=1; i<=n; i++){// outer loop , row
        let string ="";
        for(let j=1; j<=i; j++){ //inner loop , column
            string += "*"; //-> space + "*"  
        }                          
        string +="\n"; //->next line goes
        console.log(string);
    } 
}
 pattern(4)
   
    













