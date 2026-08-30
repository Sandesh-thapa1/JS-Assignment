import {baseUrl} from './variables.js';
import {fetchData} from './utils.js';
import {restaurantRow, restaurantModal} from './components.js';

const restaurantList = document.querySelector('#restaurant-list');
const modal = document.querySelector('#restaurant-modal');

const showRestaurant = async (restaurant) => {
  try {
    const menu = await fetchData(
      `${baseUrl}/restaurants/daily/${restaurant._id}/en`
    );

    modal.innerHTML = restaurantModal(restaurant, menu);
    modal.innerHTML += '<button id="close-btn">Close</button>';

    modal.showModal();

    document.querySelector('#close-btn').addEventListener('click', () => {
      modal.close();
    });
  } catch (error) {
    console.log(error.message);
  }
};

const getRestaurants = async () => {
  try {
    const restaurants = await fetchData(`${baseUrl}/restaurants`);

    restaurants.forEach((restaurant) => {
      const row = restaurantRow(restaurant);

      row.addEventListener('click', () => {
        showRestaurant(restaurant);
      });

      restaurantList.appendChild(row);
    });
  } catch (error) {
    console.log(error.message);
  }
};

getRestaurants();
