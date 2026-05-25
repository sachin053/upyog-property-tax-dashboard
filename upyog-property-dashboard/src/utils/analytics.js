export const getTopCity = (data) => {
  const collections = {};

  data.forEach((item) => {
    if (!collections[item.tenant]) {
      collections[item.tenant] = 0;
    }

    collections[item.tenant] += item.collection_inr;
  });

  let topCity = "";
  let max = 0;

  Object.keys(collections).forEach((city) => {
    if (collections[city] > max) {
      max = collections[city];
      topCity = city;
    }
  });

  return {
    city: topCity,
    amount: max,
  };
};