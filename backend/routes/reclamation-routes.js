const express = require('express');
const router = express.Router();
const Reclamation = require('../models/Reclamation');
const User = require('../models/user');

// Ajouter une réclamation (CLIENT)
router.post('/', async (req, res) => {
  try {
    const { message, subject, userId } = req.body;

    if (!message || !subject || !userId) {
      return res.status(400).json({ msg: 'Tous les champs sont requis' });
    }

    // Créer la réclamation
    const newReclamation = new Reclamation({
      message,
      subject,
      userId
    });

    await newReclamation.save();

    // Ajouter l'ID de la réclamation au user
    await User.findByIdAndUpdate(
      userId,
      { $push: { reclamationsId: newReclamation._id } }
    );

    res.status(201).json({ 
      msg: 'Réclamation envoyée avec succès',
      isAdded: true 
    });
  } catch (error) {
    console.error('Erreur ajout réclamation:', error);
    res.status(500).json({ msg: 'Erreur serveur', error: error.message });
  }
});

// Récupérer toutes les réclamations (ADMIN)
router.get('/', async (req, res) => {
  try {
    const reclamations = await Reclamation.find()
      .populate('userId', 'firstName lastName email')
      .sort({ createdAt: -1 });

    res.json({ reclamations });
  } catch (error) {
    console.error('Erreur get réclamations:', error);
    res.status(500).json({ msg: 'Erreur serveur', error: error.message });
  }
});

// Récupérer une réclamation par ID
router.get('/:id', async (req, res) => {
  try {
    const reclamation = await Reclamation.findById(req.params.id)
      .populate('userId', 'firstName lastName email');

    if (reclamation) {
      res.json({ foundReclamation: reclamation });
    } else {
      res.status(404).json({ msg: 'Réclamation introuvable' });
    }
  } catch (error) {
    console.error('Erreur get réclamation:', error);
    res.status(500).json({ msg: 'Erreur serveur', error: error.message });
  }
});

// Modifier le statut d'une réclamation (ADMIN)
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;

    const updatedReclamation = await Reclamation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (updatedReclamation) {
      res.json({ 
        msg: 'Statut mis à jour',
        isUpdated: true,
        reclamation: updatedReclamation 
      });
    } else {
      res.status(404).json({ msg: 'Réclamation introuvable' });
    }
  } catch (error) {
    console.error('Erreur update réclamation:', error);
    res.status(500).json({ msg: 'Erreur serveur', error: error.message });
  }
});

// Supprimer une réclamation (ADMIN)
router.delete('/:id', async (req, res) => {
  try {
    const deletedReclamation = await Reclamation.findByIdAndDelete(req.params.id);

    if (deletedReclamation) {
      // Retirer l'ID de la réclamation du user
      await User.findByIdAndUpdate(
        deletedReclamation.userId,
        { $pull: { reclamationsId: req.params.id } }
      );

      res.json({ 
        msg: 'Réclamation supprimée',
        isDeleted: true 
      });
    } else {
      res.status(404).json({ msg: 'Réclamation introuvable' });
    }
  } catch (error) {
    console.error('Erreur delete réclamation:', error);
    res.status(500).json({ msg: 'Erreur serveur', error: error.message });
  }
});

module.exports = router;