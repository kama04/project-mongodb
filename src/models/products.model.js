const Product = ({ name, price, description }) => {
  return {
    name,
    price,
    description,
    createdAt: new Date(),
  };
};

module.exports = {
  Product,
};