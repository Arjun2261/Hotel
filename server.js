const express = require('express');
const app = express();
const db = require('./db');

const bodyParser = require('body-parser');
app.use(bodyParser.json());

app.get('/',(req, res)=>{
    res.send('Welcome to over Hotel.....')
})

const personRotes = require('./routes/personRoutes')
app.use('/person',personRotes);

const menuRotes = require('./routes/menuRoutes')
app.use('/menu',menuRotes);

app.listen(2200,()=>{
    console.log("Server Runing on PORT : 2200");
});