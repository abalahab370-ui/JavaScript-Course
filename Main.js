/*<------------------ String methods ------------------>*/
let str = "Hello, World!";
console.log(str.length); // 13
console.log(str.toUpperCase()); // "HELLO, WORLD!"
console.log(str.toLowerCase()); // "hello, world!"
console.log(str.includes("World")); // true
console.log(str.indexOf("o")); // 4
console.log(str.slice(0, 5)); // "Hello" the logic is to start at index 0 and end before index 5
console.log(str.replace("World", "JavaScript")); // "Hello, JavaScript!"
console.log(str.split(", ")); // ["Hello", "World!"] 
console.log(str.split("")); // ["H", "e", "l", "l", "o", ",", " ", "W", "o", "r", "l", "d", "!"]
console.log(str.trim()); // "Hello, World!" (removes whitespace from both ends) but in this case there is no whitespace to remove
console.log(str.charAt(0)); // "H" 
console.log(str.charCodeAt(0)); // 72 (ASCII code for 'H')
console.log(str.startsWith("Hello")); // true
console.log(str.endsWith("!")); // true
console.log(str.repeat(2)); // "Hello, World!Hello, World!"
console.log(str.padStart(20, "*")); // "*******Hello, World!"
console.log(str.padEnd(15, "ola")); // "Hello, World!*******" why 15 ? because the total length of the resulting string will be 15 characters, including the original string and the padding.
//what is whitespace? whitespace is any character that is used to create space between words or other characters. 
// it can include spaces, tabs, and newlines. in the context of the trim() method, it removes any leading
//  or trailing whitespace from a string.
/* Numbers  */
let num = 3.14159;
console.log(num.toFixed(2)); // "3.14" - Converts number to string, rounding to 2 decimal places
console.log(num.toExponential(2)); // "3.14e+0" - Converts number to exponential notation with 2 digits after the decimal
console.log(num.toPrecision(4)); // "3.142" - Formats number to 4 significant digits as a string
console.log(num.toString()); // "3.14159" - Converts number to a string
console.log(num.valueOf()); // 3.14159 - Returns the primitive value of the number
console.log(Number.isInteger(num)); // false - Checks if num is an integer (returns false for decimals)
console.log(Number.isNaN(num)); // false - Checks if num is NaN (Not-a-Number)
console.log(Number.isFinite(num)); // true - Checks if num is a finite number
console.log(Number.parseFloat("3.14")); // 3.14 - Parses a string and returns a floating point number
console.log(Number.parseInt("3.14")); // 3 - Parses a string and returns an integer (stops at decimal)
/*<------------- Math methods --------------> */
console.log(Math.PI); // 3.14....
console.log(Math.floor(Math.random() * 10 )); // Random integer between 0 and 9
console.log(Math.ceil(3.14)); // 4
console.log(Math.round(3.14)); // 3
console.log(Math.max(1, 5, 3)); // 5
console.log(Math.min(1, 5, 3)); // 1
console.log(Math.pow(2, 3)); // 8 (2 raised to the power of 3)
console.log(Math.sqrt(16)); // 4 (square root of 16)
console.log(Math.abs(-5)); // 5

// Exerice One :
let name = "Mokhfi Mohammed";

const longeur = name.length - 1;
console.log(longeur); // 15

let random = Math.floor(Math.random() * 15 );

console.log(name.charAt(random)); // This will print a random character from the name variable. The random index is generated between 0 and 15 (inclusive) using Math.random() and Math.floor().

/*<----------------- iF statement -----------------> */

let nam = "Alice";
let age = 20;

if ((age >= 18 && nam === "Alice") || (nam === "Bob" && age >= 18)) {
      console.log("You are an adult.");
} else {
      console.log("You are a minor.");
}

/*<----------------- Switch Statement ---------------> */

name = "iyad";

switch (name) {

      case "Moh":
            console.log(" Hi Moh ");
            break;
      case "Mohammed", "akram": // it means Mohammed or akram
            console.log(`hi ${name}`);
            break;
      default:
            if (name === "iyad") {
                  console.log("Sorry you are not walcomed here iyad");
            } else {
                  console.log("Sorry We dont Know you ");
            }
}
/*<-------------------- Ternany operator ---------------> */

// Syntax : var = condition ? isTrue : isFalse ;
name = "boga woga"

const isbanned = name.includes("noga")
      ? false
      : name.includes("boga")
            ? true
            : false;
console.log(isbanned);

/* <--------------------- User input --------------------> */

// There Is 3 Methodes :
let Data;
//alert(" Hi User "); //its only print out with no abilty to reseve data .

//confirm("Choose Wisely : \ntrue === Ok\nfalse === Cancel"); //Without resiving Data

//Data = confirm("Choose Wisely : \ntrue === Ok\nfalse === Cancel");

Data = prompt(" Enter Your Name :");
if (Data) {
      if (Data.trim() !== "") {
            console.log(Data.trim());
      } else {
            console.log("nothing to show up");
      }
} else {
      console.log("nothing to show up");
}

// Exercise 2 :
// You can build a full game like the course did . ( not looking to do boring stuff *-*)

/*<------------------- Loops -------------------> */

//While Loop :
let i = 0 ;
while ( i <= 10 ) {
      console.log(i);
      i++;
}

//repeat Loop :

do {
      console.log("hilo");
      i++;
}     while ( i <= 20)

//For Loop : for ( var ; condition ; increament )

for (let k = 0;k < name.length;k++) {
console.log(name[k]);
}
//Quick note : we can use Break and Contiune over here because there is no simoh watching your programs .

/* <--------------- Functions -------------------> */

/*

Syntax : 
function name (paramater1 , p2 ) {
 return result ;       
}
Syntax : 
const funcion_Name = function (Paramateres) {
 return result;
}
Syntax :
const function_Name = (Paramaters) => {
 return result;      
}
Call Syntax :
function_Name (Var) ;

*/
//Exemple : Avocado 
function capital (p) {
      let a = p.charAt(0).toUpperCase() ;
      let b = p.slice(1).toLowerCase() ;
      let result = a + b ;
      // or just return p.charAt(0).toUpperCase() + p.slice(1).toLowerCase() ;
      return result ;
}
console.log (capital("allah"));


/* <----------------- Scopes ------------------> */

// We Gona Talk About let , var , const  and Local Vs Global variables :

// global :
var x = 1 ;
let y = 2 ;
const z = 3 ;

console.log (`${x} , ${y} , ${z}`) ;

{
 // local :
 var x = 2 ;
 let y = 3 ;
 const z = 4 ;

 console.log (`${x} , ${y} , ${z}`) ;
}

// var is universale So it change the global value of x 

console.log (`${x} , ${y} , ${z}`) ;

function Avocado () {

var x = 3;
let y = 4;
const z = 5;

console.log (`${x} , ${y} , ${z}`) ;

}

Avocado () ;


console.log (`${x} , ${y} , ${z}`) ;


/* <----------------------- Array -----------------------> */
 
//Array Methodes :

let myarray = ["A" , "B" ,"C" ,"D"] ;

myarray.push(1001) ;
console.log( myarray ) ;

myarray.pop() ;
console.log( myarray ) ;

myarray.unshift(0) ;
console.log( myarray ) ;

myarray.shift() ;
console.log( myarray ) ;

// delete myarray[index]

let newarray = myarray.splice(0,1) ; //supprime
console.log ( myarray ) ;
console.log( newarray ) ;

newarray = myarray.splice(0,1,"Remplace") ;
console.log ( myarray ) ;
console.log( newarray ) ;

newarray = myarray.splice(0,0,"Inserie") ;
console.log ( myarray ) ;
console.log( newarray ) ;

console.log("Slice")
newarray = myarray.slice(0,1) ; // 
console.log ( myarray ) ;

/* <----------------- Convert strings to numbers ------------------> */
const priceInput = document.getElementById("price");
const quantityInput = document.getElementById("quantity");
const taxInput = document.getElementById("tax");
const calcBtn = document.getElementById("calcBtn");
const totalResult = document.getElementById("totalResult");

function calculateTotal() {
      const price = Number(priceInput.value);
      const quantity = Number(quantityInput.value);
      const tax = Number(taxInput.value) / 100;

      const subtotal = price * quantity;
      const total = subtotal + (subtotal * tax);

      totalResult.textContent = total.toFixed(2);
}

calcBtn.addEventListener("click", calculateTotal);
console.log ( newarray ) ;

 

myarray.reverse() ;
console.log ( myarray ) ;

let string = myarray.join() ;
console.log ( string ) ;
myarray = string.split(",") ;
console.log ( myarray ) ;

let arrayA= myarray ;
let arrayB= ["F" ,"E" ,"U"] ;

console.log(arrayA.concat(arrayB)) ;

newarray = [arrayA , arrayB] ;
console.log(newarray) ;
newarray = [...arrayA ,...arrayB] ;
console.log(newarray) ; 

//array accses : 
newarray = [ arrayA ,arrayB ] ;

console.log( newarray[1][0]) ;

/* <-------------- Objects -----------------> */
// We call what between braces a Key and every key has a value or it can be a methode .

const car = {

      windows : 6 ,
      wheels : 4 ,
      engine : function () {
            return "vroooom vroooom"  ;
      } 
} ;
//Modifing and working in objects :
delete car.windows ;
car.doors = 4 ;

console.log(Object.keys(car)) ;
console.log(Object.values(car)) ;

// accses :
console.log(car.doors) ;
console.log(car["doors"]) ;
console.log(car.engine()) ;

//anther methode :
const tesla = Object.create(car) ; //Now Tesla has The Same keys and Values Of Car Object.
tesla.engine = function () {
return `vrooom vrooom it has ${this.doors} doors ` ;
} ;
console.log(tesla) ;
console.log(tesla.engine()) ;

//Object Loop :
for (let job in car ) {
      console.log (`It has ${car[job]} ${job} `) ;
}

//destructring Objects :
//Syntax :

const gun = { prenome : "iyad" ,
            aage : 13 ,
            pop : "always" ,
} ;
let { prenome : var1 , aage : var2 , pop : var3 } = gun ;
console.log(gun.aage );
console.log(var2 );

//when variables have the same prenome as keys :

let { prenome , aage , pop } = gun ;
console.log(gun.pop );
console.log(pop );

function sings ({ pop }) {
      return ` hi user i expect a object with a specifiq key name ! look : ${pop}`
}
console.log(sings(gun)) ;


/* <---------------- Classes -----------------> */
// its same as objects but its the blueprint not the real object : 

class Enemy {
  // The constructor runs automatically the exact moment "new Enemy()" is called
  constructor(name, health) {
    this.name = name;     // "this" points to the specific object being built right now
    this.health = health;
    this.speed = 10;      // You can set hardcoded default values too
  }

  // A method (a function that belongs to this class blueprint)
  takeDamage(amount) {
    this.health -= amount;
    return `${this.name} now has ${this.health} HP left.`;
  }
}

// Stamping out real objects from the blueprint:
const monster1 = new Enemy("Goblin", 100);
const monster2 = new Enemy("Orc", 250);

console.log(monster1.name); // "Goblin"
console.log(monster2.takeDamage(50)); // "Orc now has 200 HP left."


// -------------------------------------------------------------------------
// 2. CHILD CLASSES & INHERITANCE (Extending Blueprints)
// -------------------------------------------------------------------------
// Used to copy a parent blueprint and add specialized features without rewriting code.

class BossEnemy extends Enemy { // "extends" copies everything from Enemy
  constructor(name, health, ultimateMove) {
    // 💡 CRITICAL RULE: super() must be called BEFORE you touch the "this" keyword.
    // It tells JavaScript to run the parent's constructor first to set up name & health.
    super(name, health); 
    
    this.ultimateMove = ultimateMove; // Adds its own unique property
  }

  // You can override parent methods or add completely new ones
  rageQuit() {
    return `${this.name} casts ${this.ultimateMove}!`;
  }
}

const finalBoss = new BossEnemy("Dragon", 1000, "Fire Breath");
console.log(finalBoss.speed);    // 10 (Inherited automatically from Enemy)
console.log(finalBoss.rageQuit()); // "Dragon casts Fire Breath!"


// -------------------------------------------------------------------------
// 3. PRIVATE FIELDS (#)
// -------------------------------------------------------------------------
// Solves accidental tampering. Any variable starting with a # is locked 
// inside the class and cannot be seen or edited by the outside world.

class BankAccount {
  #pinCode; // 🔐 1. You must declare private fields at the very top of the class

  constructor(owner, pin) {
    this.owner = owner;
    this.#pinCode = pin; // 🔐 2. Assigned inside the constructor using the #
  }

  // You can read or write it inside the class, but nobody else can
  checkPin(inputPin) {
    return this.#pinCode === inputPin;
  }
}

const account = new BankAccount("Sarah", 4321);
console.log(account.owner);    // "Sarah" (Public property)
// console.log(account.#pinCode); // ❌ INSTANT CRASH! JavaScript blocks you completely.


// -------------------------------------------------------------------------
// 4. GETTERS & SETTERS (The Underscore "_" Secret)
// -------------------------------------------------------------------------
// Acts as security guards to validate incoming data or format outgoing data.

class User {
  constructor(age) {
    this._age = age; 
    // 💡 THE UNDERSCORE SECRET EXPLAINED:
    // It's a placeholder name for the raw, hidden data. 
    // If you wrote "this.age = age" here, it would accidentally trigger the "set age()" 
    // method below. The setter would then call itself over and over in an infinite loop, 
    // causing a "Maximum call stack size exceeded" crash.
  }

  // The SET Security Guard: Validates data before modifying the hidden variable
  setage(value) {
    if (value < 0) {
      console.log("Error: Age cannot be a negative number!");
    } else {
      this._age = value; // Saves data safely to the hidden variable
    }
  }

  // The GET Security Guard: Automatically formats data when requested
  getage() {
    return `${this._age} years old`;
  }
}

const player = new User(20);

// Notice you DO NOT type the underscore when using the class! You use the public "age" property:
player.setage(-5);        // 🛑 Triggers 'set age()'. Blocks the bad data, prints error.
player.setage(21);        // 🔐 Triggers 'set age()'. Overwrites internal _age safely.
console.log(player.getage()); // 🔐 Triggers 'get age()'. Automatically prints: "21 years old"


/* <--------------------- JSON  ----------------------> */

/*
Meaning JSON is used to send & receive data in many languages
...not just in JavaScript.
*/

const myObj = {
  name: "Dave",
  hobbies: ["eat", "sleep", "code"],
  hello: function () {
    console.log("Hello!");
  }
};

console.log(myObj);
console.log(myObj.name);
myObj.hello();
console.log(typeof myObj);

const sendJSON = JSON.stringify(myObj); // the Methode Will Disappear Totaly 
console.log(sendJSON);
console.log(typeof sendJSON);
console.log(sendJSON.name);

const receiveJSON = JSON.parse(sendJSON);
console.log(receiveJSON);
console.log(typeof receiveJSON);

/* <------------------ DOM -------------------> */


const data = document.getElementById("data") ;
console.log(data) ;

const input = document.getElementById("ageInput") ;
console.log(input.value) ;

let view1 = document.getElementById("view") ; //id
console.log(view1) ;

view1 = document.querySelector("#view") ; //id ,
console.log(view1) ;

view1.style.display = "none" ; // hide the view1 element
view1.style.display = "flex" ; // show the view1 element

view1 = document.getElementsByClassName("view") ; //class , html collection
console.log(view1) ;

view1 = document.querySelectorAll(".view") ; //class , nodelist
console.log(view1) ;

view1 = document.getElementsByTagName("div") ; //tag , html collection
console.log(view1) ;

let navtext = document.querySelector("nav h3") ; //tag 
console.log(navtext) ;
navtext.textContent = "Its Just DOM Manipulation Here" ;

let navbar = document.querySelector("nav") ;
navbar.innerHTML ="<h3>Its Just DOM Manipulation Here</h3><p>And You Can Add HTML Tags Inside The InnerHTML." ;
// the style will be by default space between the h3 and P  , u can change it using js with :
navbar.style.justifyContent = "flex-start" ; // or flex-end or center or space-around or space-evenly


//Tries Manipulating : 
const view2 = document.querySelector("#view") ;
const divs = view2.querySelectorAll("div") ;
console.log(divs) ;
console.log(divs[0].parentElement) ;
console.log(divs[0].parentElement.children) ;
console.log(divs[0].parentElement.childNodes) ; // all Nodes (including text nodes)
console.log(divs[0].parentElement.hasChildNodes()) ;
console.log(divs[0].parentElement.lastChild) ; // all Nodes (including text nodes)
console.log(divs[0].parentElement.firstChild) ; // all Nodes (including text nodes)
console.log(divs[0].parentElement.lastElementChild) ; 
console.log(divs[0].parentElement.firstElementChild) ;
console.log(divs[0].nextSibling) ; // all Nodes (including text nodes)
console.log(divs[0].nextElementSibling) ; //
console.log(divs[0].previousSibling) ;
console.log(divs[0].previousElementSibling) ;
console.log(divs[0].nextElementSibling.nextElementSibling) ;

//Deleting and Adding Elements :

while (view2.lastChild ) {
      view2.lastChild.remove() ;
} 

function addDiv ( parent , text) {
      const newdiv = document.createElement("div") ;
      newdiv.textContent = text ;
      parent.appendChild(newdiv) ;
} 

let b = 1 ;

while ( b <=12 ) {
      addDiv (view2 , b) ;
      b++ ;
}

/* <------------------ JavaScript Events Listeners -------------------> */
//Syntax : element.addEventListeners("event" , function ) 

document.addEventListener("readystatechange" , (event) =>{
      if (event.target.readyState === "complete") {
            console.log("Document is ready!");
         initapp() ;
      }
});

function initapp () {
      const view3 = document.querySelector("#Main") ;
      const myform = view3.querySelector("form") ;
      myform.addEventListener("submit" , (event) => {
            console.log("Form submitted!");
            event.preventDefault() ; // Prevents the default form submission behavior
      const button = myform.querySelector("button") ;
      button.addEventListener("mouseover" , () => {
            button.classList.add("high100") ;
      button.addEventListener("mouseout" , () => {
            button.classList.remove("high100") ;
      
      })
      })
      }) ;
};

// All the Possible and Usefull Events with short explanations :
// click , mouseover , mouseout , mousedown , mouseup , mousemove it's for mouse events 
// keydown , keyup , keypress it's for keyboard events 
// submit , change , input it's for form events
// focus , blur it's for focus events
// load , unload it's for window events
// scroll , resize it's for window events
// contextmenu (right-click) 
// dblclick (double-click)
// dragstart , drag , dragend (drag and drop events)
// touchstart , touchmove , touchend (for mobile devices) 
// wheel (mouse wheel scroll)
// error (when an error occurs in loading an element) 
// animationstart , animationend , animationiteration (for CSS animations)
// transitionstart , transitionend , transitionrun (for CSS transitions)


/* <------------------ Web Storage API -------------------> */

const myData = { name : "iyad" , age : 10 , voice : () => { console.log("hilo")}} ;


// localStorage : data is stored with no expiration date and will not be deleted when the browser is closed
localStorage.setItem("user" , JSON.stringify(myData)) ;
console.log(JSON.parse(localStorage.getItem("user")) ) ; 

console.log(localStorage.key(0) ) ;
console.log(localStorage.length) ;
localStorage.removeItem("user") ;
localStorage.clear() ;
console.log(localStorage.getItem("user")) ; // null

// sessionStorage : data is stored for the duration of the page session and will be deleted when the browser is closed
sessionStorage.setItem("user" , JSON.stringify(myData)) ;
console.log(JSON.parse(sessionStorage.getItem("user")) );

console.log(sessionStorage.key(0) ) ;
console.log(sessionStorage.length) ;
sessionStorage.removeItem("user") ;
sessionStorage.clear() ;
console.log(sessionStorage.getItem("user")) ; // null

/* <------------------ Modules -------------------> */
// Syntax : export { var1 , var2 , function1 , function2 } ;
// Syntax : import { var1 , var2 , function1 , function2 } from "./file.js" ;
// Syntax : import * as name from "./file.js" ; // import all the exported variables and functions from the file.js file and give them a name to use them later
 
import { User as UserClass , data as wololo } from "./User.js" ;
const user = new UserClass("iyad" , "1234") ;
wololo() ;

/* <------------------ Higher Order Functions -------------------> */

// A higher-order function is a function that takes another function as an argument or returns a function as its result. 
// It allows you to create more flexible and reusable code by abstracting away common patterns of behavior.

import { posts } from "./User.js" ;

posts.forEach((post) =>{
      console.log(`Title: ${post.title}\nContent: ${post.content}\n`);
}) ;

const postTitles = posts.filter((post) => {
      return post.title === "post 1" } );
console.log(postTitles) ;

const postContents = posts.map((post) => { 
      return post.value * 10 }) ;
console.log(postContents) ;

const totalValue = postContents.reduce((sum , post) => {
      return sum + post } 
) ;
console.log(totalValue) ;

/* <------------------Featch Api -------------------> */


const myPromise = new Promise ( (resolve , reject) => {
      setTimeout(function () {
            resolve("HI it to late") ;
      } , 3000 )
 });



fetch("https://jsonplaceholder.typicode.com/users")
.then((response) => {
 return response.json() ;
})
.then((data) => {
      data.forEach( (user) => {
            console.log(user) ;
      });
}) ;


const myFunction = async function () {
      const response = await fetch("https://jsonplaceholder.typicode.com/users") ;
      const data = await response.json() ;
      console.log(data) ; 
      return data ;
};
myFunction() ;

// Our Program Do not Stop But Our functions does so the next lines in the function not gonna be excuted while it will be in the program 
// to prove that we will add another function : it will log a empty array (line 699) first then the full one .

const usersIDs = {
      id :[] 

} ;
const callFunction = async () => {
      const finalresponse = await myFunction () ;
      usersIDs.id = finalresponse ;
      console.log(usersIDs.id); 
};
callFunction() ;
console.log (usersIDs.id) ;

//another exemple :

const getAllusersEmails = async () => {
      const response = await fetch ("https://jsonplaceholder.typicode.com/users") ;
      const jsonresponse = await response.json() ;
      const usersEmails = jsonresponse.map(
            (user) => {
                  return user.email ;
            }
      ) ;
      return usersEmails ;

      }
getAllusersEmails() ;
// second parametre of fetch is a an object :

const getDadjoke = async () => {
      const response = await fetch ("https://icanhazdadjoke.com/" ,
            {
            method  : "GET" ,
            headers :{
                  accept : "application/json"
                  // or accept : "text/plain"
            }
            }) ;
      const jsonJokeDad = await response.json() ; // response.text() ;
      console.log (jsonJokeDad) ;
}
getDadjoke() ;


//POSING :

/*const postObjec = {
id: "KmbMJtrjbxc" ,
joke: "I've started telling everyone about the benefits of eating dried grapes. It's all about raisin awareness."
}

const postDadJoke = async (postObjec) => {
      const response = await fetch ("https://httpbin.org/post" ,
            {
            method  : "POST" ,
            headers :{
                  "Content-Type" : "application/json"
            } ,
            body : JSON.stringify(postObjec) 
            }) ;
      const jsonJokeDad = await response.json() ;
      console.log (jsonJokeDad) ;
};
postDadJoke(postObjec) ; 
*/
//workflow functions :

const getFormData = {
      //we will do it next using eventlistners 
      firstName : "mohammed" ,
      lastName : 19
} 

const requesturl = (Userdata) => {
      const url = `http://api.icndb.com/jokes/random?firstName=${Userdata.firstName}&lastName=${Userdata.lastName}`;
      return url ;
}

const requestdata = async (url) => {
      const response = await fetch(url) ;
      const jsonresponse = await response.json() ;
      const joke = jsonresponse.value.joke ;
      postdadjokeTopage(joke) ;
}

const postdadjokeTopage = (joke) => {
      console.log(joke);
}
const workflow = async () => {
      const urll = requesturl(getFormData) ;
      await requestdata (urll) ;
      console.log("finished");
}

workflow () ;

// using Event Listenrs for Inputs :

const Input = document.getElementById("phoneNum");
Input.addEventListener("input" , () => {
      const block = document.querySelector(".phoneFormat");
      const phone = Input.value ;
      if (phone === "1234") {
            Input.classList.add("invalid");
            block.classList.add("block");
      } else {
            Input.classList.remove("invalid");
            block.classList.remove("block");
      }

})
