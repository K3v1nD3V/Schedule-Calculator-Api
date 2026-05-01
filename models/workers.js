const { model, Schema } = require('mongoose');

const workersSchema = new Schema({
  name: {
    type: String,
    required: [true, 'El nombre es requerido']
  },
  type: {
    type: String,
    enum: ['full', 'part'],
    required: [true, 'El tipo es requerido']
  },
  usedHours: {
    type: Number,
    required: [true, 'Las horas utilizadas son requeridas'],
    
  }
});

module.exports = model('Worker', workersSchema);