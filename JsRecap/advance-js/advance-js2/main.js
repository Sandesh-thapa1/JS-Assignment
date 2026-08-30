import {baseUrl} from './variables.js';
import {fetchData} from './utils.js';
import {restaurantRow, restaurantModal} from './components.js';

const tableBody = document.querySelector('tbody');

const modal = document.querySelector('dialog');
const modalContent = document.querySelector('#modal-content');
const closeBtn = document.querySelector('#close-modal');

const btnAll = document.querySelector('#filter-all');
const btnSodexo = document.querySelector('#filter-sodexo');
const btnCompass = document.querySelector('#filter-compass');

let allRestaurants = [];

// Close the popup
closeBtn.addEventListener('click', () => {
  modal.close();
});

// Show restaurants in the table
const showRestaurants = (restaurants) => {
  tableBody.innerHTML = '';

  if (restaurants.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="2">No restaurants found.</td>
      </tr>
    `;

    return;
  }

  restaurants.forEach((restaurant) => {
    const row = restaurantRow(restaurant);

    row.addEventListener('click', async () => {
      try {
        const menu = await fetchData(
          `${baseUrl}/restaurants/daily/${restaurant._id}/en`
        );

        modalContent.innerHTML = restaurantModal(restaurant, menu);

        modal.showModal();
      } catch (error) {
        modalContent.innerHTML = `
          <h2>${restaurant.name}</h2>
          <p>Could not load today's menu.</p>
        `;

        modal.showModal();
      }
    });

    tableBody.appendChild(row);
  });
};

// Get all restaurants from API
const getRestaurants = async () => {
  try {
    allRestaurants = await fetchData(`${baseUrl}/restaurants`);

    allRestaurants.sort((a, b) => {
      return a.name.localeCompare(b.name);
    });

    showRestaurants(allRestaurants);
  } catch (error) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="2">Could not load restaurants.</td>
      </tr>
    `;
  }
};

// Show all restaurants
btnAll.addEventListener('click', () => {
  showRestaurants(allRestaurants);
});

// Show only Sodexo restaurants
btnSodexo.addEventListener('click', () => {
  const sodexoRestaurants = allRestaurants.filter((restaurant) => {
    return restaurant.company === 'Sodexo';
  });

  showRestaurants(sodexoRestaurants);
});

// Show only Compass restaurants
btnCompass.addEventListener('click', () => {
  const compassRestaurants = allRestaurants.filter((restaurant) => {
    return restaurant.company === 'Compass Group';
  });

  showRestaurants(compassRestaurants);
});

getRestaurants();
