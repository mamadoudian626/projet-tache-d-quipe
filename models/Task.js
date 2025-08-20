const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  description: { type: String, default: '' },
  statut: { 
    type: String, 
    enum: ['encours', 'termine', 'avenir'], 
    default: 'encours' 
  },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Task', TaskSchema);
