const mongoose = require('mongoose');

const daySchema = new mongoose.Schema({
  day: {
    type: String,
    enum: ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'],
  },
  workers: [
    {
      workerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Worker' },
      startTime: String,
      endTime: String
    }
  ]
});

const weekSchema = new mongoose.Schema({
  number: Number,
  days: [daySchema]
});

const scheduleSchema = new mongoose.Schema({
  weeks: [weekSchema]
});

const Schedule = mongoose.model('Schedule', scheduleSchema);

module.exports = Schedule;