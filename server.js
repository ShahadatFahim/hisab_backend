const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

// Root route
app.get('/', (req, res) => {
  res.send('Hisab App API is running ✅');
});

// Import routes
const authRoutes = require('./routes/auth');
const customerRoutes = require('./routes/customers');
const gadgetRoutes = require("./routes/gadgets");
const dashboardRoutes = require('./routes/dashboard');

app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes);
app.use("/api/gadgets", gadgetRoutes);
app.use('/api/dashboard', dashboardRoutes); // ✅ keep only this

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('✅ MongoDB Connected');
}).catch((err) => {
  console.error('❌ MongoDB Connection Error:', err);
});

const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
