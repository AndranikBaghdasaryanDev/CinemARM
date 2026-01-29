const env = require('./env');

const corsOptions = {
  origin: "http://localhost:8888", 

  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],

  allowedHeaders: [
    "Content-Type", 
    "Authorization", 
    "X-Requested-With", 
    "Accept", 
    "Origin"
  ],

  credentials: true,

  optionsSuccessStatus: 200 
};

module.exports = corsOptions;