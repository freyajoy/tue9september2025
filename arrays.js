// Opgave 1
// Create an empty array.
let myArray = [];

// Opgave 2
// Create an array with the names of your three favorite fruits.
let faveFruits = ['mango', 'lychee', 'banana'];

// Opgave 3
// Access the 2nd element in an array.
let mySecondFruit = faveFruits[1]; // For 'lychee' which is at index 1

// Opgave 4
// Change the value of the 3rd element in an array.
faveFruits[2] = 'strawberry'; // Changing 'banana' to 'strawberry', its index is 2

// Opgave 5
// Add a new element to the end of an array.
faveFruits.push('pineapple cherry'); // Adding 'blueberry' to the end of the array
console.log(faveFruits);

// Opgave 6
// Remove the first element from an array.
faveFruits.shift(); // Removes 'mango' from the start of the array
console.log(faveFruits);

// Opgave 7
// 7. Find the index of a specific element in an array.
let indexOfStrawberry = faveFruits.indexOf('strawberry'); // Finds the index of 'strawberry'
console.log(indexOfStrawberry);

// Opgave 8
// Create a new array by merging two existing arrays together.

// Mixing faveFruits with another array
let moreFruits = ['kiwi', 'peach'];
console.log(moreFruits);
console.log(faveFruits);
let allFruits = faveFruits.concat(moreFruits); // Merging both arrays
console.log(allFruits);

// Opgave 9
// Sort an array in ascending order.
allFruits.sort(); // Sorting the array in ascending order (alphabetically for strings)
console.log(allFruits);

// Opgave 10
// Create a new array by copying an existing array.
let copiedFruits = allFruits.slice(); // Copying the entire array
console.log(copiedFruits);

// forloop to go through all elements in the array and insert them into new array
let newArray = [];
for (let i = 0; i <= copiedFruits.length; i++) {
    newArray.push(copiedFruits[i]);
    // newArray[i] = copiedFruits[i];
}
console.log(newArray);

