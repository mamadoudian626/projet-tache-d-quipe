const express = require('express');
const router = express.Router();
const {
  createTask,
  getTasks,getAllTasks,
  updateTask,
  deleteTask
} = require('../controllers/taskController');
const { auth,requireRole } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');

router.use(auth)
router.post('/register', validate(schemas.task), createTask);
router.get('/getAll',auth, getTasks); // Pour l'utilisateur normal (ne voit que ses tâches)
router.get('/getAllTaches',auth,requireRole('admin') ,getAllTasks); // Pour admin uniquement
router.put('/:id', validate(schemas.task), updateTask);
router.delete('/:id', deleteTask);


module.exports = router;
