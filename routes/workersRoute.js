const express = require("express");
const workersController = require('../controller/workersController');

const workersRouter = express.Router();

workersRouter.get("/", workersController.getWorkers)
workersRouter.post("/", workersController.postWorker)
workersRouter.put("/:id", workersController.putWorker)
workersRouter.delete("/:id", workersController.deleteWorker)
workersRouter.get("/:id", workersController.getWorkerById)

module.exports = workersRouter;