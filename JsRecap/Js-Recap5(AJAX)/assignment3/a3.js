async function getData() {
  try {
    const response = await fetch('https://reqres.in/api/unknown/23', {
      headers: {
        'x-api-key': 'reqres-free-v1',
      },
    });

    if (!response.ok) {
      throw new Error('Data not found');
    }

    const data = await response.json();
    console.log('Task 3:', data);
  } catch (error) {
    console.log('Error:', error.message);
  }
}

getData();
