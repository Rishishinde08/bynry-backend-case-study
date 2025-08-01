const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const alertRoutes = require('./routes/alertRoutes');

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use('/api', productRoutes);
app.use('/api', alertRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


