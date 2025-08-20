const Joi = require('joi');

const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      const errorMessage = error.details.map(detail => detail.message).join(', ');
      return res.status(400).json({
        success: false,
        error: errorMessage
      });
    }
    next();
  };
};

// Schémas de validation
const schemas = {
  // Validation pour l'inscription
  register: Joi.object({
    nom: Joi.string().required(),
    prenom: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().valid('admin', 'user') //  ajoute ceci
  }),

  // Validation pour la connexion
  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  }),

  // Validation pour créer/modifier une tâche
  task: Joi.object({
    titre: Joi.string().max(200).required(),
    description: Joi.string().max(1000).optional().allow(''),
    statut: Joi.string().valid('encours', 'termine', 'avenir').required()
  })
};

module.exports = {
  validate,
  schemas
};
