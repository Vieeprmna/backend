const express = require('express'); 
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const User = require('./models/User');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);

sequelize.sync({ alter: true })
    .then(() => {
        console.log('Database sucssecfully connected');
        app.listen(2500, () => console.log('Server running on port 2500 '));
    })
.catch(err => console.log(err));