const x1 = Number(prompt('Enter x1'));
const y1 = Number(prompt('Enter y1'));
const x2 = Number(prompt('Enter x2'));
const y2 = Number(prompt('Enter y2'));

const x = x2 - x1;
const y = y2 - y1;

const distance = Math.sqrt(x * x + y * y);

document.getElementById('result').textContent = 'Distance: ' + distance;
