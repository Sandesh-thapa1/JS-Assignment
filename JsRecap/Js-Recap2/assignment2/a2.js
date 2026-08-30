const numbers = [];

const number1 = Number(prompt('Enter first number'));
const number2 = Number(prompt('Enter second number'));
const number3 = Number(prompt('Enter third number'));
const number4 = Number(prompt('Enter fourth number'));
const number5 = Number(prompt('Enter fifth number'));

numbers.push(number1);
numbers.push(number2);
numbers.push(number3);
numbers.push(number4);
numbers.push(number5);

console.log('Numbers:', numbers);

const searchNumber = Number(prompt('Enter a number to search'));

if (numbers.includes(searchNumber)) {
  console.log(searchNumber + ' was found');
} else {
  console.log(searchNumber + ' was not found');
}

numbers.pop();

console.log('After removing last number:', numbers);

numbers.sort(function (a, b) {
  return a - b;
});

console.log('Sorted numbers:', numbers);
