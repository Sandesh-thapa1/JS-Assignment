const fetchData = async (url) => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Could not get data');
  }

  return await response.json();
};

export {fetchData};
