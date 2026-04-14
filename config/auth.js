module.exports = {
  // JWT configuration
  jwtSecret: process.env.JWT_SECRET,
  jwtExpire: process.env.JWT_EXPIRE,
  
  // Bcrypt configuration
  bcryptSaltRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS),
  
  // User roles
  userRoles: {
    USER: 'user',
    ADMIN: 'admin'
  }
};