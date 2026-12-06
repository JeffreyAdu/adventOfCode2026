// Convert the content of the file into an array for numbers
const fs = require('fs');
const filePath = '/Applications/advent_of_code/day-01/input.txt';
const content = fs.readFileSync(filePath, 'utf-8');
const numbers = content.trim().split(/\n/).map(Number);



//Get their frenquncies
let frequency = {};

for (items of numbers) {
	frequency[items] = (frequency[items] || 0) + 1;
}
// console.log(frequency);

const iterable_frequency = Object.entries(frequency);

const ascending_ids = iterable_frequency.sort((([,a], [,b]) => a - b));
// console.log(ascending_ids);

let final_answer = 1;
for (let i = 0; i < 3; i++) {
  final_answer *= Number(ascending_ids[i][0]);
}
console.log(final_answer)
//Lol thought the answer was straightforward cause 0 was what the same logic produced. 
//But thats not the case 
//Hmm lets checkout the example function again with part 2

/*

{ '43': 5, '45': 2, '55': 1, '57': 6, '76': 4, '78': 3 }
According to the author , 45, 78 and 55 are least common ids 
45 appeared 2 times
78 appeared 3 times 
55 appeared 1 time

But by this logic , the preview of the input file in array formate says then its 0 , 369 and 399
So im i the porblem or its the author who made a mistake , cause the answer then is 0 if you multiply 
but it seems the checker said its wrong. Because with the presence of 0 especialluy appering only once 
the answer no matter what if multipled will be 0 , unless i shouldnt inlcude 0 as an id? 
[
  [ '0', 1 ],   [ '369', 1 ], [ '399', 1 ], [ '214', 2 ], [ '117', 3 ],
  [ '120', 3 ], [ '122', 3 ], [ '126', 3 ], [ '129', 3 ], [ '131', 3 ],
  [ '157', 3 ], [ '160', 3 ], [ '164', 3 ], [ '166', 3 ], [ '167', 3 ],
  [ '170', 3 ], [ '178', 3 ], [ '179', 3 ], [ '181', 3 ], [ '188', 3 ],
  [ '191', 3 ], [ '195', 3 ], [ '196', 3 ], [ '202', 3 ], [ '203', 3 ],
  [ '204', 3 ], [ '212', 3 ], [ '220', 3 ], [ '221', 3 ], [ '223', 3 ],
  [ '228', 3 ], [ '252', 3 ], [ '256', 3 ], [ '257', 3 ], [ '262', 3 ],
  [ '270', 3 ], [ '279', 3 ], [ '283', 3 ], [ '286', 3 ], [ '298', 3 ],
  [ '303', 3 ], [ '304', 3 ], [ '305', 3 ], [ '308', 3 ], [ '311', 3 ],
  [ '314', 3 ], [ '321', 3 ], [ '324', 3 ], [ '325', 3 ], [ '327', 3 ],
  [ '330', 3 ], [ '343', 3 ], [ '354', 3 ], [ '364', 3 ], [ '370', 3 ],
  [ '372', 3 ], [ '376', 3 ], [ '385', 3 ], [ '392', 3 ], [ '402', 3 ],
  [ '404', 3 ], [ '412', 3 ], [ '416', 3 ], [ '417', 3 ], [ '418', 3 ],
  [ '421', 3 ], [ '422', 3 ], [ '441', 3 ], [ '442', 3 ], [ '446', 3 ],
  [ '447', 3 ], [ '449', 3 ], [ '450', 3 ], [ '451', 3 ], [ '455', 3 ],
  [ '473', 3 ], [ '478', 3 ], [ '480', 3 ], [ '484', 3 ], [ '487', 3 ],
  [ '491', 3 ], [ '496', 3 ], [ '498', 3 ], [ '507', 3 ], [ '508', 3 ],
  [ '509', 3 ], [ '512', 3 ], [ '517', 3 ], [ '528', 3 ], [ '535', 3 ],
  [ '540', 3 ], [ '580', 3 ], [ '587', 3 ], [ '597', 3 ], [ '600', 3 ],
  [ '606', 3 ], [ '613', 3 ], [ '623', 3 ], [ '631', 3 ], [ '632', 3 ],
  ... 401 more items
]

*/

//Got a hint from chatgpt to run this lol
// console.log("4200\n".split(/\n/));
// console.log(Number(""));

//So it seems the gotacha was a trailing whitespace character , and because its trailing , how would i have knows ! i guess why using 
//.trim on these kind of funtions is a wise approach lmao 
