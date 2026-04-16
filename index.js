const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({ message: "API is running" });
});

// Health endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: "healthy",
    timestamp: new Date().toISOString()
  });
});

// Me endpoint
app.get('/me', (req, res) => {
  res.status(200).json({
    name: "Chinyere Rita Okonkwo",
    email: "ritanoble098@gmail.com",
    github: "https://github.com/RitaNoble"
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
