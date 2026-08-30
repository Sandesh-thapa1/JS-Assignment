const restaurantRow = (restaurant) => {
  const {name, company} = restaurant;

  const row = document.createElement('tr');

  row.innerHTML = `
    <td>${name}</td>
    <td>${company}</td>
  `;

  return row;
};

const restaurantModal = (restaurant, menu) => {
  const {name, address, postalCode, city, phone, company} = restaurant;
  const {courses} = menu;

  let menuHtml = '';

  if (courses.length > 0) {
    courses.forEach((food) => {
      menuHtml += `
        <li>
          ${food.name} - ${food.price ? food.price : 'No price'}
        </li>
      `;
    });

    menuHtml = `<ul>${menuHtml}</ul>`;
  } else {
    menuHtml = '<p>No menu available today.</p>';
  }

  return `
    <h2>${name}</h2>
    <p>${address}</p>
    <p>${postalCode}, ${city}</p>
    <p>${phone}</p>
    <p>${company}</p>

    <h3>Today's Menu</h3>
    ${menuHtml}
  `;
};

export {restaurantRow, restaurantModal};
