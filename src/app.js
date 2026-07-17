const express = require('express');
const cors = require('cors');

const app = express();
const reviewRoutes = require('./routes/reviewRoute');
// ...


app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
  res.send('API is alive');
});
app.use('/api/review', reviewRoutes);

module.exports = app;