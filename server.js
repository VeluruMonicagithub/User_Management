const express = require('express');
const dotenv = require('dotenv');
const userRoutes = require('./routes/userRoutes');
dotenv.config();
const app = express();
app.use(express.json());
app.use('/api/users', userRoutes);
app.get('/', (req, res) => {
  res.send('API is working! Use /api/users for CRUD operations.');
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});