const express = require("express");
const sheduleController = require('../controller/scheduleController');

const scheduleRoute = express.Router();

scheduleRoute.get("/", sheduleController.getSchedule)
scheduleRoute.post("/", sheduleController.postSchedule)
scheduleRoute.put("/:id", sheduleController.putSchedule)
scheduleRoute.delete("/:id", sheduleController.deleteSchedule)
scheduleRoute.get("/:id", sheduleController.getScheduleById)

module.exports = scheduleRoute;