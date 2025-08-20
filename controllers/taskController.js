const Task = require('../models/Task');
const User=require('../models/User')
exports.createTask = async (req, res) => {
  try {
    const { titre, description, statut } = req.body;
    const task = new Task({ titre, description, statut, user: req.user._id });
    await task.save();

    res.status(201).json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getTasks= async (req, res) => {
  try {
    const { statut, page = 1, limit = 5 } = req.query;

    const filter = {};
    if (statut) {
      filter.statut = statut; // exemple : "encours", "terminée", etc.
    }

    const tasks = await Task.find(filter)
      .populate('user', 'nom email') // si tu veux inclure les infos du user
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Task.countDocuments(filter);

    res.status(200).json({
      success: true,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit),
      data: tasks,
    });

  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};



exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { titre, description, statut } = req.body;

    const task = await Task.findOneAndUpdate(
      { _id: id, user: req.user._id },
      { titre, description, statut },
      { new: true }
    );

    if (!task) return res.status(404).json({ error: 'Tâche non trouvée' });

    res.json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findOneAndDelete({ _id: id, user: req.user._id });

    if (!task) return res.status(404).json({ error: 'Tâche non trouvée' });

    res.json({ success: true, message: 'Tâche supprimée' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// GET /api/taches
exports.getAllTasks = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Accès refusé. Réservé aux administrateurs.' });
    }

    const { statut, page = 1, limit = 5 } = req.query;
    const query = {};

    if (statut) {
      query.statut = statut; // <== ici on filtre par statut si fourni
    }

    const total = await Task.countDocuments(query);
    const tasks = await Task.find(query)
      .populate('user', 'nom email')
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit),
      data: tasks
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};

