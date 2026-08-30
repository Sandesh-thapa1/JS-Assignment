const baseUrl = 'https://media2.edu.metropolia.fi/restaurant/api/v1';

const table = document.querySelector('table');
const modal = document.querySelector('dialog');

async function fetchData(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Could not get data');
  }

  return await response.json();
}

async function getRestaurants() {
  try {
    const restaurants = await fetchData(baseUrl + '/restaurants');

    for (const restaurant of restaurants) {
      const row = document.createElement('tr');

      row.innerHTML = `
        <td>${restaurant.name}</td>
        <td>${restaurant.address}</td>
      `;

      row.addEventListener('click', function () {
        showRestaurant(restaurant);
      });

      table.appendChild(row);
    }
  } catch (error) {
    console.log(error.message);
  }
}

async function showRestaurant(restaurant) {
  try {
    const menu = await fetchData(
      baseUrl + '/restaurants/daily/' + restaurant._id + '/en'
    );

    let menuHtml = '';

    if (menu.courses.length > 0) {
      menuHtml = '<ul>';

      for (const food of menu.courses) {
        menuHtml += `
          <li>${food.name} - ${food.price || 'No price'}</li>
        `;
      }

      menuHtml += '</ul>';
    } else {
      menuHtml = '<p>No menu available today.</p>';
    }

    modal.innerHTML = `
      <h2>${restaurant.name}</h2>

      <p>${restaurant.address}</p>
      <p>${restaurant.city}</p>
      <p>${restaurant.company}</p>

      <h3>Today's Menu</h3>

      ${menuHtml}

      <button>Close</button>
    `;

    modal.showModal();

    modal.querySelector('button').addEventListener('click', function () {
      modal.close();
    });
  } catch (error) {
    console.log(error.message);

    modal.innerHTML = `
      <h2>${restaurant.name}</h2>
      <p>Could not load today's menu.</p>
      <button>Close</button>
    `;

    modal.showModal();

    modal.querySelector('button').addEventListener('click', function () {
      modal.close();
    });
  }
}

getRestaurants();
