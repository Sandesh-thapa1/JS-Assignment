function sortArray(numbers, order) {
  const newNumbers = numbers.slice();

  if (order === 'asc') {
    newNumbers.sort(function (a, b) {
      return a - b;
    });
  } else if (order === 'desc') {
    newNumbers.sort(function (a, b) {
      return b - a;
    });
  }

  return newNumbers;
}

const numbers = [5, 2, 8, 1, 9];

console.log('Ascending:', sortArray(numbers, 'asc'));
console.log('Descending:', sortArray(numbers, 'desc'));
