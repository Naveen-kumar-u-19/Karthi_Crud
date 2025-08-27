const express = require('express');
const app = new express();
const bodyparser = require('body-parser');
const sequelize = require('./model/db');
const UserModel = require('./model/user.model');

const UserController = require('./controller/user.controller');

app.use(bodyparser.json());

app.use('/user',UserController);

app.use('', (req,res)=>{
    res.status(200).json({
        status: 200,
        message: 'No route found!'
    })
})

sequelize.sync().then(()=>{
    console.log('Db Connected Successfully');
    console.log('port is running on ', 3000);
    app.listen(3000);
})
.catch((err) => console.error('❌ Sync error:', err));
