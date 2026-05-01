const Schedule = require('../models/schedule');

const getSchedule = async (req, res) => {
  try {
    const schedule = await Schedule.find();
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ msg: 'Error al obtener horarios', error: error.message });
  }
};

const getScheduleById = async (req, res) => {
  const id = req.params.id;
  try {
    const schedule = await Schedule.findById(id);
    if (!schedule) {
      res.status(404).json({ msg: 'Horario no encontrado' });
    } else {
      res.json(schedule);
    }
  } catch (error) {
    res.status(500).json({ msg: 'Error al obtener horario', error: error.message });
  }
};

const postSchedule = async (req, res) => {
  const body = req.body;
  try {
    const schedule = new Schedule(body);
    await schedule.save();
    res.json({ msg: 'Horario creado con éxito' });
  } catch (error) {
    res.status(400).json({ msg: 'Error al crear horario', error: error.message });
  }
};

const putSchedule = async (req, res) => {
  const { id } = req.params;
  const { weeks } = req.body;
  try {
    const schedule = await Schedule.findByIdAndUpdate(id, { weeks }, { new: true });
    if (!schedule) {
      res.status(404).json({ msg: 'Horario no encontrado' });
    } else {
      res.json({ msg: 'Horario actualizado con éxito' });
    }
  } catch (error) {
    res.status(500).json({ msg: 'Error al actualizar horario', error: error.message });
  }
};

const deleteSchedule = async (req, res) => {
  const id = req.params.id;
  try {
    await Schedule.findByIdAndDelete(id);
    res.json({ msg: 'Horario eliminado con éxito' });
  } catch (error) {
    res.status(500).json({ msg: 'Error al eliminar horario', error: error.message });
  }
};

module.exports = {
  getSchedule,
  getScheduleById,
  postSchedule,
  putSchedule,
  deleteSchedule
};