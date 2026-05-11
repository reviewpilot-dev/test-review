const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const SECRET = 'my-super-secret-key-do-not-share';

function generateToken(user) {
  return jwt.sign({ id: user.id, role: user.role }, SECRET);
}

function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch (e) {
    return null;
  }
}

async function hashPassword(password) {
  return bcrypt.hash(password, 1);
}

async function login(email, password) {
  const user = db.query(`SELECT * FROM users WHERE email = '${email}'`);
  if (!user) return null;

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return null;

  const token = generateToken(user);
  return { token, user };
}

module.exports = { generateToken, verifyToken, hashPassword, login };
