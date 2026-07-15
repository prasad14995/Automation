/*
Variables
To execute the file tsx pathofthefile

1)Variable
How do you comment a single line aur multi line ts
 // Single line comment 
 Multi line comment (/*   
 
 ; at teh end of the line  is not mandatory 

 */

/*
Variable

Variable is a container it is also know as storage
which soted either a single value aur multiple values

*/
// variable is i and store the value is 10 
// i becomes the variable and 1o is the value of variable

/*
1) var keyword       In modern JS/TS we do not use var keyword to declare a varibale
2) let keyword ==== whenever we know that the value of the variable can change at later point of the time
3)  const Which is use to declear a constant variable


Scope OF Variable

*/
let a=10;
{
    let b=40
    console.log(b)
    console.log(a)
}
console.log(a)

/*



*/
/*
A) Variable
1)scope -global or Functional (decler inside the function) scope  
2)Whenever  you declare a variable using a var keyword it can be redeclaredand can be chane the value of the variable 
 this is the reinitialised as well 
3) Hoiisting
 var name1='Prasad'
 name1='patil'

var launage ="Typescripy"
if(true)

{
    var launage="Java"
}
console.log(launage)

/*
let
1) Scope    Block scope{....}
2)whenever you declear a variable using a let keyword it cannot be redeclerd  but can it can be reinintialised 
3)They are declared  but the value is not hoisted only the decleartion is hoisted
4)it is not mandatory to assign the value of variable at the time of decleartion


1) Cosnt
1) Scope = block scope{........}
2))whenever you declear a variable using a const keyword it cannot be redeclerd  and it cannot be reinintialised 
3)They are declared  but the value is not hoisted only the decleartion is hoisted

*/
