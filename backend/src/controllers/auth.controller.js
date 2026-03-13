import jwt from 'jsonwebtoken';
import { login as loginService, register as registerService } from '../services/auth.service.js';

export const register = async (req, res) => {
  try {
    const { username, password } = req.body;
    const result = await registerService(username, password);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const result = await loginService(
      username,
      password,
      jwt,
      process.env.JWT_SECRET || 'supersecretjwtkey1234'
    );
    res.json(result);
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
};


