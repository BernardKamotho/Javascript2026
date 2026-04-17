// Functions with parameters.
// Parameters are values that get passed as arguments when we invoke a function.
// They help us to create functions that can be reusable through out a program.


function greeting(name){
    console.log("Hello", name, " How have you been?")
}

greeting("Bernard Kim")
greeting("John James")
greeting("Kiarie Lewis")

console.log("========================")
// Below is a function with parameters to calculte the sum of two numbers
function addition(number1, number2){
    sum = number1 + number2
    console.log("The sum of the numbers is: ", sum)
}


addition(45, 60)
addition(90, 50)
console.log("========================")
// by use of a function that accepts parameters, calculate the area of tringle whose base is 20cm and height is 12cm.


function area(base , height){
    area = 0.5 * base * height
    console.log ("The area of the triangle is ", area, "cm\u00B2" )
}
area(20, 12)

console.log("========================")
// Find the simple interest given the principle as 50000, rate as 5% and time as 8 years.