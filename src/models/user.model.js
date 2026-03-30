const createUser = ({ username, password }) => {
  return {
    username,
    password,
    createdAt: new Date(),
  };
};

module.exports = {
  createUser,
};