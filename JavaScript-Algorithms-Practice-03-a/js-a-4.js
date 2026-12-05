// *First problem
mindGame


// This code defines the mindGame function with a default value of 5 for the input num. 

let num = 5;
function mindGame(num = 5) {
    return (num * 3 + 10) / 2 - 5;
}

let result = mindGame(num);
console.log(result);

7.5

 

// This code defines the mindGame function with a default value of 50 for the input num. 

let num = 50;
function mindGame(num = 50) {
    return (num * 3 + 10) / 2 - 5;
}

let result = mindGame(num);
console.log(result);

75



// This code defines the mindGame function with a default value of 33 for the input num. 

let num = 33;
function mindGame(num = 33) {
    return (num * 3 + 10) / 2 - 5;
}

let result = mindGame(num);
console.log(result);

49.5



// Second problem
evenOdd().

// evenOdd which takes a single parameter str which is a string. The function calculates the length of the string str using the length property of the string.

let str = "Phero";
function evenOdd(str) {
    let length = str.length;
    return length % 2 === 0 ? "Even" : "Odd";
  }
console.log(evenOdd(str)); 

odd




let str = "Batch7";
  function evenOdd(str) {
    let length = str.length;
    return length % 2 === 0 ? "Even" : "Odd";
  }
  console.log(evenOdd(str));  

Even



let str = "chatgpt";
function evenOdd(str) {
    let length = str.length;
    return length % 2 === 0 ? "Even" : "Odd";
  }
  console.log(evenOdd(str)); 

Odd




// Problem 3: Is Less or Greater than seven
isLGSeven

// Function named isLGSeven that takes in a parameter num. The function calculates the difference between num and 7 and if the difference is less than 7, it returns the difference.

let num = 6;
function isLGSeven(num) {
  let difference = (num - 7);
  if (difference < 7) {
    return difference;
  }
}
console.log(isLGSeven(num));

-1


let num = -15;
function isLGSeven(num) {
  let difference = (num - 7);
  if (difference < 7) {
    return difference;
  }
}
console.log(isLGSeven(num));

-22


let num = 15;
function isLGSeven(num) {
  let difference = (num - 7);
  if (difference < 7) {
    return difference;
  } else {
    return 2 * num;
  }
}
console.log(isLGSeven(num));

30



// Problem 4: Finding Bad data

function findingBadData(arr) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] < 0) {
        count++;
      }
    }
    return count;
  }
  
  let data = [1, 2, 5];
  let result = findingBadData(data);
  console.log(result); 

0


function findingBadData(arr) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] < 0) {
        count++;
      }
    }
    return count;
  }
  
  let data = [ 2, -5, -7, -13 ];
  let result = findingBadData(data);
  console.log(result);

3


function findingBadData(arr) {
        let count = 0;
        for (let i = 0; i < arr.length; i++) {
          if (arr[i] < 0) {
            count++;
          }
        }
        return count;
      }
      
      let data = [ -4, -9, -5, -33, -55 ];
      let result = findingBadData(data);
      console.log(result); 

5


// Problem 5: Convert your gems into diamond
gemsToDiamond().

// gemsToDiamond which takes three parameters: g1, g2, and g3. The function calculates the total value of three gems by multiplying each gem's value with the corresponding amount (g1, g2, g3) and adds them together.

let diamonds = gemsToDiamond(1, 1, 1);
function gemsToDiamond(g1, g2, g3) {
    let total = g1 * 21 + g2 * 32 + g3 * 43;
    return total > 1000 ? total - 2000 : total;
  }
  console.log(diamonds);

96



let diamonds = gemsToDiamond(20, 200, 50);
function gemsToDiamond(g1, g2, g3) {
    let total = g1 * 21 + g2 * 32 + g3 * 43;
    return total > 1000 ? total - 2000 : total;
  }
  console.log(diamonds); 

6970



let diamonds = gemsToDiamond(100, 5, 1);
function gemsToDiamond(g1, g2, g3) {
    let total = g1 * 21 + g2 * 32 + g3 * 43;
    return total > 1000 ? total - 2000 : total;
  }
  console.log(diamonds); 

303










  
