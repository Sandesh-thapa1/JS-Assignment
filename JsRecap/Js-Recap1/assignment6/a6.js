const number = Number(prompt('Enter a positive integer'));

let result = "<table border='1'>";

for (let row = 1; row <= number; row++) {
  result = result + '<tr>';

  for (let column = 1; column <= number; column++) {
    result = result + '<td>' + row * column + '</td>';
  }

  result = result + '</tr>';
}

result = result + '</table>';

document.getElementById('result').innerHTML = result;
