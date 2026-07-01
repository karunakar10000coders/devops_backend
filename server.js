const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/dbconfig');

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Enable CORS
app.use(cors());

// Body Parser Middleware
app.use(express.json());

// Load routers
const userRouter = require('./routers/userRoute');
const theatreRouter = require('./routers/theatreRoute');

// Mount routes
app.use('/api/users', userRouter);
app.use('/api/theatres', theatreRouter);

// Basic home route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the sample_mflix API backend!',
    endpoints: {
      users: '/api/users',
      theatres: '/api/theatres'
    }
  });
});

// Port configuration
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
