import User from '../models/User.js';

export const register = async (username, password) => {
  if (!username || !password) {
    throw new Error('Username and password are required');
  }
  const existingUser = await User.findOne({ where: { username } });
  if (existingUser) {
    throw new Error('Username already exists');
  }
  const user = await User.create({ username, password });
  return { message: 'User registered successfully', userId: user.id };
};

export const login = async (username, password, jwt, jwtSecret) => {
  if (!username || !password) {
    throw new Error('Username and password are required');
  }
  const user = await User.findOne({ where: { username } });
  if (!user) {
    throw new Error('Invalid credentials');
  }
  const isMatch = await user.validPassword(password);
  if (!isMatch) {
    throw new Error('Invalid credentials');
  }
  const token = jwt.sign(
    { id: user.id, username: user.username },
    jwtSecret,
    { expiresIn: '1d' }
  );
  return { token, user: { id: user.id, username: user.username } };
};

