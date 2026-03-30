const getProtectedData = (req, res) => {
  return res.status(200).json({
    message: 'You have access to protected data.',
    user: {
      email: req.user.email,
    },
  });
};

module.exports = {
  getProtectedData,
};
