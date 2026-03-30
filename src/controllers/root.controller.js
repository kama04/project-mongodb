const getHomePage = (req, res) => {
  res.render('index', {
    title: 'Passport + Session Auth',
    user: req.user || null,
  });
};

module.exports = {
  getHomePage,
};
