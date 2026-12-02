const express = require('express');
const dns = require('dns');
const {connectMongoDb} = require('./conn/connection');
const cookieParser = require('cookie-parser');

//routes
const userAuthRoute = require('./routes/userAuth');
const businessAuthRoute = require('./routes/businessAuth');

const cors = require('cors');
const app = express();
const PORT = 8000;

dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
])

connectMongoDb();

//middlewares
app.use(cors({ origin: 'http://localhost:4200', credentials: true,}));
app.use(express.json());
app.use(cookieParser()); 
app.use(express.urlencoded({extended: false}));

app.use('/user',userAuthRoute);
app.use('/business',businessAuthRoute);

app.listen(PORT,()=>console.log(`SERVER STARTED AT PORT: ${PORT}`));
