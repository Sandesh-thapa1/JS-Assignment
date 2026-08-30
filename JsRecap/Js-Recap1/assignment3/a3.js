const side1 = Number(prompt('Enter first side'));
const side2 = Number(prompt('Enter second side'));
const side3 = Number(prompt('Enter third side'));

let type;

if (side1 === side2 && side2 === side3) {
  type = 'Equilateral';
} else if (side1 === side2 || side1 === side3 || side2 === side3) {
  type = 'Isosceles';
} else {
  type = 'Scalene';
}

document.getElementById('result').textContent = 'Triangle type: ' + type;
