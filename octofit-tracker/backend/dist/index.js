import express from 'express';
import mongoose from 'mongoose';
const app = express();
const PORT = 8000;
const MONGODB_URI = 'mongodb://localhost:27017/octofit-tracker';
// Middleware
app.use(express.json());
// Routes
app.get('/', (req, res) => {
    res.json({ message: 'OctoFit Tracker API' });
});
app.get('/health', (req, res) => {
    res.json({ status: 'Server is running' });
});
// MongoDB connection
mongoose.connect(MONGODB_URI)
    .then(() => {
    console.log('Connected to MongoDB');
})
    .catch((err) => {
    console.error('MongoDB connection error:', err);
});
// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map