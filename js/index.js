
// 1- Write a program that allow to user enter number then printit
/* 
var subjectNumber = +window.prompt ('write the number of your subjects');
 console.log (subjectNumber);   
 */

/*********************************************************************** */

// 2- Write a program that take number from user then print yes if that number can divide by 3
//and 4 otherwise print no

/*
var i = +window.prompt ('write the count of tvs');
if ( i % 3 == 0 && i % 4 == 0 ) {console.log('Yes');    
}
else { console.log('No') }  
*/
 

/************************************************************************** */
//3- Write a program that allows the user to insert 2 integers then print the max
/*
var x = +window.prompt ('choose first number')
var y = +window.prompt ('choose second number')

if (x > 3) {console.log(x)}
if (y > 3) {console.log(y)}
*/
//............................................//

/*
var x = +window.prompt ('choose first number')
var y = +window.prompt ('choose second number')

if (x > 7) {console.log(x)}
if (y > 7) {console.log(y)}
*/
/************************************************************************** */

// 4- Write a program that allows the user to insert an integer then print negative if it is
// negative number otherwise print positive.
/*
var i = +window.prompt('write the weather degree')

if ( i < 0) { console.log('Negative')}
else {console.log('positive')}
*/

//.............................................//
/*
var i = +window.prompt('write the weather degree')
 
if ( i > 0) { console.log('positive')}
else {console.log('Negative')}
*/

/************************************************************************** */

// 5- Write a program that take 3 integers from user then print the max element
// and the min element.
/*
var x = +window.prompt('Write first number:');
var y = +window.prompt('Write second number:');
var z = +window.prompt('Write third number:');

var max = x;
var min = x;

if (y > max) {
    max = y;
}
if (z > max) {
    max = z;
}

if (y < min) {
    min = y;
}
if (z < min) {
    min = z;
}

console.log('Max element', max);
console.log('Min element', min);
*/
//.............................................//
/*
var x = +window.prompt('Write first number:');
var y = +window.prompt('Write second number:');
var z = +window.prompt('Write third number:');

var max = x;
var min = x;

if (y > max) {
    max = y;
}
if (z > max) {
    max = z;
}

if (y < min) {
    min = y;
}
if (z < min) {
    min = z;
}

console.log('Max element', max);
console.log('Min element', min);
*/
/************************************************************************** */

// 6- Write a program that allows the user to insert integer number then
// check If a number is oven or odd
/*
var i = +window.prompt('write a number');

if (i % 2 == 0){ console.log('even')}
*/
//.............................................//
/*
var i = +window.prompt('write your graduation year');

if (i % 2 !== 0){ console.log('odd')}
*/

/************************************************************************** */

// 8- Write a program that take character from user then if it is vowel chars (a,e,I,o,u)
// then print vowel otherwise print consonant
/*
var x = window.prompt('write letter');

if (x == 'a' || x == 'e' || x == 'i' || x == 'o' || x == 'u' ){ console.log(x);
}
else {console.log('consonant');
}
 
var x = window.prompt('write letter');
*/
//.............................................//
/*
var x = window.prompt('write letter');

if (x !== 'a' || x !== 'e' || x !== 'i' || x !== 'o' || x !== 'u' ){ console.log('consonant');
}
*/
/************************************************************************** */

// 9- Write a program that allows user to insert integer then print all numbers between 1 to
// that’s number
/*
var x = +window.prompt('write a number');

for ( var x = 5 ; x <=5 && x >=1 ; x-=1) { console.log (x)}
*/

/************************************************************************** */

// 10- Write a program that allows userto insert integerthen print a multiplication table up to 12.
// Example

/*
var i = window.prompt('write a number');

for (var x = 1 ; x <= 12 ; x++) {
    console.log(i*x);
}

*/
/************************************************************************** */

// 11- Writeaprogramthatallowstousertoinsertnumberthenprintallevennumbers
// between 1 to this number

/*
var x = +window.prompt('write a number');

if (x==15){x-=1}

for ( x==1 ; x >= 1 && x <= 14 ; x -=2){ console.log(x);
}
*/

/************************************************************************** */

// 12- Writeaprogramthattaketwointegersthenprintthepower
/*
var i = +window.prompt('write first number');
var x = +window.prompt('write the power number');

console.log (i**x)
*/

/************************************************************************** */

// 12- Write a program to enter marks of five subjects and calculate total, average and
// percentage.
/*
var a = +window.prompt("write 1st subject's mark")
var b = +window.prompt("write 2nd subject's mark")
var c = +window.prompt("write 3rd subject's mark")
var d = +window.prompt("write 4th subject's mark")
var e = +window.prompt("write 5th subject's mark")

var total = a + b + c + d + e;
console.log('Total Marks =', total);
console.log('Average =', total/5 );

var average = total/5;

console.log('percentage =', (average/100)*100 );

*/

/************************************************************************** */

// 13-Write a program to input month number and print number of days in that
// month.
/*
var x = +window.prompt('choose a month');

if (x==1) {console.log('Days in months =', 31);
}
*/

/************************************************************************** */

// 14- Write a program to input marks of five subjects
// Physics, Chemistry, Biology, Mathematics and Computer
// , Find percentage and grade
// Percentage >= 90%: Grad A
// Percentage >= 80%: Grad B
// Percentage >= 70%: Grad C
// Percentage >= 60%: Grad D
// Percentage >= 40%: Grad E
// Percentage < 40%: Grad F 


/*
var a = +window.prompt("write physics's mark")
var b = +window.prompt("write Chemistry's mark")
var c = +window.prompt("write Biology's mark")
var d = +window.prompt("write Mathematics's mark")
var e = +window.prompt("write Computer's mark")

var total = ((a + b + c + d + e)/500)*100  ;
console.log('percentage =' , total);


if (total >= 90){console.log('Grad A');
}
else if (total >= 80){console.log('Grad B');
}
else if (total >= 70){console.log('Grad C');
}
else if (total >= 60){console.log('Grad D');
}
 else if (total >= 40){console.log('Grad E');
}
else if (total < 40){console.log('Grad F');
}
*/

//******************************** Using switch case*******************************

// 15- Write a program to print total number of days in month
/*
var month = window.prompt('write a month')

switch (month) {
    case 'month':
        console.log('total number', 31);   
        break;

}
*/
/************************************************************************** */

// 16- Write a program to check whether an alphabet is vowel or consonant
/*
var alphapet = window.prompt('choose alphapet')

switch (alphapet){ 
    case 'a' : 
console.log('vowel');
break;

    case 'e' : 
console.log('vowel');
break;

    case 'o' : 
console.log('vowel');
break;

    case 'u' : 
console.log('vowel');
break;

    case 'i' : 
console.log('vowel');
break;

default : console.log('consonant');

}
*/    
/************************************************************************** */

// 17- Write a program to find maximum between two numbers

/*
var num1 = +window.prompt('choose 1st numbers');
var num2 = +window.prompt('choose 2nd numbers');

switch (true) {
case (num1 > num2) : 
console.log(num1);
break;
case (num2 > num1) : 
console.log(num2);

break;

}
*/
/************************************************************************** */

// 18- Write a program to check whether a number is even or odd
/*
var i = +window.prompt('write a number');

switch (true) {
    case (i % 2 == 0):
         console.log('Even');
    break;


    case ( i % 2 !==0) :
        console.log('Odd');
        
}
*/

/************************************************************************** */

// 19- Write a program to check whether a number is positive or negative or zero
/*
var x = +window.prompt('write a number');

switch (true ) {
case ( x == 0) : 
console.log(x);
break;

case ( x > 0) :
    console.log('positive');
    break;

 case (x < 0) :
    console.log('negative');
     break;

}
*/

/************************************************************************** */


// 20- Write a program to create Simple Calculator

/*
var num1 = +window.prompt('choose 1st number');
var opearator = window.prompt('choose operator')
var num2 =  +window.prompt('choose 2nd number');


switch (opearator) {
    case  '+' :
        console.log(num1 + num2);
        break;

         case  '-' :
        console.log(num1 - num2);
        break;

         case '*'  :
        console.log(num1 * num2);
        break;

         case  '/' :
        console.log(num1 / num2);
        break;

        
}
*/
/************************************************************************** */