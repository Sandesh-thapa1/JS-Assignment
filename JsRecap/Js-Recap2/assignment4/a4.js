function sortArray(numbers) {
  const sortedNumbers = numbers.slice();

  sortedNumbers.sort(function (a, b) {
    return a - b;
  });

  return sortedNumbers;
}

const numbers = [5, 2, 8, 1, 9];

console.log('Original numbers:', numbers);
console.log('Sorted numbers:', sortArray(numbers));
