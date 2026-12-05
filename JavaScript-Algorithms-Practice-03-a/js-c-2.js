// Loops- 
// are used in JavaScript to perform repeated tasks based on a condition.

// JavaScript supports different kinds of loops:
// for - 
// loops through a block of code a number of times.
// for/in - 
// loops through the properties of an object.
// for/of - 
// loops through the values of an iterable object.
// while - 
// loops through a block of code while a specified condition is true.


// *for loop ------

// for (var i = 0; i < 10; i++){
//     console.log('welcome');
// }


// output-
// welcome
// welcome
// welcome
// welcome
// welcome
// welcome
// welcome
// welcome
// welcome
// welcome


// *loop array --------

// var friends = ['min', 'robin', 'jabbar', 'borkot'];

// for (var i = 0; i < friends.length; i++){
//     var element = friends[i];
//     console.log(i);
// } 

// output-
// 0
// 1
// 2
// 3


// * Array Symbol= [] = square bracket
// Object Symbol = {} = curly bracket
// to contain the list = () = parentheses 


// *Object ---------
// var human = {
//     name: 'rahim',
//     age: 25,
//     friends: ['hero', 'alom', 'robin', 'manna'],
//     country: 'bangladesh',
// }

// console.log(human.name);

// output-
// rahim


// var human = {
//     name: 'rahim',
//     age: 25,
//     friends: ['hero', 'alom', 'robin', 'manna'],
//     country: 'bangladesh',
// }

// console.log(human.friends);

// output-
// [ 'hero', 'alom', 'robin', 'manna' ]


// var human = {
//     name: 'rahim',
//     age: 25,
//     friends: ['hero', 'alom', 'robin', 'manna'],
//     country: 'bangladesh',
// };

// for(var i =0; i < human.friends.length; i++){
//     var element = human.friends[i];
//     console.log(element);
// }

// output-
// hero
// alom
// robin
// manna


// var human = {
//     name: 'rahim',
//     age: 25,
//     friends: ['hero', 'alom', 'robin', 'manna'],
//     country: 'bangladesh',
// };
// console.log(human.friends[2]);


// output-
// robin



// var human = {
//     name: 'rahim',
//     age: 25,
//     friends: ['hero', 'alom', 'robin', 'manna'],
//     country: 'bangladesh',
//     married: true,
// };
// console.log(human.married);


// output-
// true


// var human = {
//     name: 'rahim',
//     age: 25,
//     friends: ['hero', 'alom', 'robin', 'manna'],
//     country: 'bangladesh',
//     married: true,
//     father: {
//         name: 'kuddus',
//         age: 65,
//         occupation: 'job',
//     }
// };


// console.log(human.father.occupation);

// output-
// job


// *function -------------------

// A JavaScript function is a block of code designed to perform a particular task.

// A JavaScript function is executed when "something" invokes it (calls it).