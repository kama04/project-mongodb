const bcrypt = require('bcrypt');
const passport = require('passport');
const { getDB } = require('../config/db');

const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required.',
      });
    }

    const db = getDB();
    const usersCollection = db.collection('users');

    const existingUser = await usersCollection.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: 'User with this email already exists.',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      email,
      password: hashedPassword,
      createdAt: new Date(),
    };

    const result = await usersCollection.insertOne(newUser);

    return res.status(201).json({
      message: 'User registered successfully.',
      insertedId: result.insertedId,
      user: {
        email: newUser.email,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Registration failed.',
      error: error.message,
    });
  }
};

const login = (req, res, next) => {
  passport.authenticate('local', (error, user, info) => {
    if (error) {
      return next(error);
    }

    if (!user) {
      return res.status(401).json({
        message: info?.message || 'Login failed.',
      });
    }

    req.logIn(user, (loginError) => {
      if (loginError) {
        return next(loginError);
      }

      return res.status(200).json({
        message: 'Login successful.',
        user: {
          email: user.email,
        },
      });
    });
  })(req, res, next);
};

const logout = (req, res, next) => {
  req.logout((logoutError) => {
    if (logoutError) {
      return next(logoutError);
    }

    req.session.destroy((sessionError) => {
      if (sessionError) {
        return res.status(500).json({
          message: 'Failed to destroy session.',
        });
      }

      res.clearCookie('connect.sid');
      return res.status(200).json({
        message: 'Logout successful.',
      });
    });
  });
};

module.exports = {
  register,
  login,
  logout,
};
