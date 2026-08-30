const numbers = [];

let input = prompt('Enter a number or type done to finish');

while (input !== 'done') {
  numbers.push(Number(input));
  input = prompt('Enter a number or type done to finish');
}

let evenNumbers = '';

for (const number of numbers) {
  if (number % 2 === 0) {
    evenNumbers = evenNumbers + number + ' ';
  }
}

if (evenNumbers === '') {
  evenNumbers = 'None';
}

document.getElementById('result').innerHTML =
  'Even numbers: ' + evenNumbers + '<br>Program finished';
