const express = require("express");
const dbConnect = require('../database/config.js');
const workersRoute = require('../routes/workersRoute.js');
const scheduleRoute = require('../routes/sheduleRoute.js')
const cors = require('cors')

class Server{
    constructor(){
        this.app = express();
        this.listen();
        this.dbConnection();
        this.pathWorkers = '/api/workers';
        this.pathSchedule  = '/api/schedule';
        this.route();

    }   

    listen(){
        this.app.listen(process.env.PORT, () => {
            console.log(`Server is running`);  
        })
    }

    route(){
        this.app.use(express.json());
        this.app.use( cors() );
        
        this.app.use(this.pathWorkers, workersRoute);
        this.app.use(this.pathSchedule, scheduleRoute)
    }
    async dbConnection() {
        await dbConnect()
    }
}

module.exports =  Server;