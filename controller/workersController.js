const Workers = require('../models/workers');

const getWorkers = async (req, res) => {
  try {
    const workers = await Workers.find();
    res.json(workers);
  } catch (error) {
    res.status(500).json({ msg: 'Error al obtener trabajadores', error: error.message });
  }
};

const getWorkerById = async (req, res) => {
  const id = req.params.id;
  try {
    const worker = await Workers.findById(id);
    if (!worker) {
      res.status(404).json({ msg: 'Trabajador no encontrado' });
    } else {
      res.json(worker);
    }
  } catch (error) {
    res.status(500).json({ msg: 'Error al obtener trabajador', error: error.message });
  }
};

const postWorker = async (req, res) => {
  const body = req.body;
  try {
    const worker = new Workers(body);
    await worker.save();
    res.json({ msg: 'Trabajador creado con éxito' });
  } catch (error) {
    res.status(400).json({ msg: 'Error al crear trabajador', error: error.message });
  }
};

const putWorker = async (req, res) => {
  const { id } = req.params;
  const { name, type, usedHours } = req.body;
  try {
    const worker = await Workers.findByIdAndUpdate(id, { name, type, usedHours }, { new: true });
    if (!worker) {
      res.status(404).json({ msg: 'Trabajador no encontrado' });
    } else {
      res.json({ msg: 'Trabajador actualizado con éxito' });
    }
  } catch (error) {
    res.status(500).json({ msg: 'Error al actualizar trabajador', error: error.message });
  }
};

const deleteWorker = async (req, res) => {
  const id = req.params.id;
  try {
    await Workers.findByIdAndDelete(id);
    res.json({ msg: 'Trabajador eliminado con éxito' });
  } catch (error) {
    res.status(500).json({ msg: 'Error al eliminar trabajador', error: error.message });
  }
};

module.exports = {
  getWorkers,
  getWorkerById,
  postWorker,
  putWorker,
  deleteWorker
};