const express = require('express');
const notesRoutes = require('./routes/notesRoutes');
const {connection} = require('./config/db.js')
const dotenv = require('dotenv');
const path = require('path')
const cors = require('cors');
const { rateLimiter } = require('../middleware/rateLimiter.js');

dotenv.config();
const PORT = Number(process.env.PORT) || 5001;
const app = express();
app.use(express.json());

if(process.env.NODE_ENV !== "production"){
    app.use(cors({
    origin: "http://localhost:5173"
}));

}
app.use(rateLimiter);


connection();
app.use('/api/notes' , notesRoutes);

if(process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname , "../../front-end/dist")));

    app.get("*" , (req , res) =>{
        res.sendFile(path.join(__dirname, "../../front-end/dist/index.html"));
    });
}



app.listen(PORT , () =>{
    console.log("server start on PORT: " ,PORT); 
})

