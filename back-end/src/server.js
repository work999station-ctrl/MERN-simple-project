const express = require('express');
const notesRoutes = require('./routes/notesRoutes');
const {connection} = require('./config/db.js')
const dotenv = require('dotenv');
const cors = require('cors');
const { rateLimiter } = require('../middleware/rateLimiter.js');

dotenv.config();
const PORT = Number(process.env.PORT) || 5001;
const app = express();
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(rateLimiter);


connection();
app.use('/api/notes' , notesRoutes);


app.listen(PORT , () =>{
    console.log("server start on PORT: " ,PORT); 
})

