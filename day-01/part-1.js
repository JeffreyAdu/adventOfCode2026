//three most common ids in the example number array
//First populate the numbers into an array 
//Get the frequency of each unique item in the array

// const fs = require('fs');
// const filePath = '/Applications/advent_of_code/day-01/example_set.txt';
// const content = fs.readFileSync(filePath, 'utf-8');
// const example_numbers = content.split(/\n/).map(Number);
// console.log(example_numbers);
// let frequency = {};

// for (items of example_numbers) {
// 	frequency[items] = (frequency[items] || 0 ) + 1;
// }
// console.log(frequency);

/*
{ '43': 5, '45': 2, '55': 1, '57': 6, '76': 4, '78': 3 }
So the three most common ids here means the topmost numbers that appear in descending format 
Starting from the highest frequency to the lowest frequency 
, 57 appeared for 6 times 
43 appeared for 5 times and 
76 appeared for 4 times 
*/
   
//Convert the content of the file into an array for numbers
const fs = require('fs');
const filePath = '/Applications/advent_of_code/day-01/input.txt';
const content = fs.readFileSync(filePath, 'utf-8');
const numbers = content.split(/\n/).map(Number);
// console.log(numbers);

//Get their frenquncies
let frequency = {};

for (items of numbers) {
	frequency[items] = (frequency[items] || 0) + 1;
}
// console.log(frequency);

//To arrange  values in descending order , i have to first iterate over the object 
//Lets try with just one 
// console.log(frequency[items]); //This retrieved the first value of the first key value pair in the object 
//Lets try and loop through
//Googled this method( did not use the ai mode on gogole) , found out js has an object.values function out of the box already lol
// for (const [key,value] of Object.entries(frequency)){
// 	console.log(`${key}: ${value}`);
// }

//So lets make it a variable
const iterable_frequency = Object.entries(frequency);
// console.log(iterable_frequency);

//So .entries makes it an array 
//I read from the documentation 
//Now the descending key value pair
const denscending_ids = iterable_frequency.sort((([,a], [,b]) => b - a));
// console.log(denscending_ids);

//Output seems interesting the first 3 vlaues are 7 , 6, 6 
//Hmm but sincen its the first 3 most comon ids , the focus is still first 3 to be found appearing the most , by focusing on the value number count.
let final_answer = 1;
for (let i = 0; i < 3; i++) {
  final_answer *= Number(denscending_ids[i][0]);
}
console.log(final_answer)


