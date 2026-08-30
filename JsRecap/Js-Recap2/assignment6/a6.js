const movies = [];

const movieAmount = Number(prompt('How many movies do you want to rate?'));

for (let i = 0; i < movieAmount; i++) {
  const title = prompt('Enter movie title');
  const rating = Number(prompt('Enter rating from 1 to 5'));

  const movie = {
    title: title,
    rating: rating,
  };

  movies.push(movie);
}

movies.sort(function (a, b) {
  return b.rating - a.rating;
});

const bestMovie = movies[0];

let output = '<h2>Movies:</h2>';

for (const movie of movies) {
  output = output + movie.title + ' - Rating: ' + movie.rating + '<br>';
}

output =
  output +
  '<h2>Highest Rated Movie:</h2>' +
  bestMovie.title +
  ' - Rating: ' +
  bestMovie.rating;

document.getElementById('result').innerHTML = output;
