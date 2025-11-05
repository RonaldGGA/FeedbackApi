// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const Feedback = require('./models/Feedback');

// 1. Crear nuevo feedback
app.post('/api/feedback', async (req, res) => {
  try {
    const { name, email, message, rating = 5, project = 'portfolio' } = req.body;

    const newFeedback = new Feedback({
      name,
      email,
      message,
      rating,
      project
    });

    await newFeedback.save();
    
    res.status(201).json({
      success: true,
      message: '¡Gracias por tu feedback!',
      data: newFeedback
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al enviar feedback',
      error: error.message
    });
  }
});

// 2. Obtener feedback con paginación
app.get('/api/feedback', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const feedback = await Feedback.find()
      .sort({ createdAt: -1, isFeatured: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Feedback.countDocuments();
    
    res.json({
      success: true,
      data: feedback,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener feedback',
      error: error.message
    });
  }
});

// 3. Obtener feedback destacado
app.get('/api/feedback/featured', async (req, res) => {
  try {
    const featured = await Feedback.find({ isFeatured: true })
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: featured
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener feedback destacado',
      error: error.message
    });
  }
});

// 4. Actualizar feedback por ID
app.put('/api/feedback/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Validar que el ID sea válido
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID de feedback inválido'
      });
    }

    const updatedFeedback = await Feedback.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedFeedback) {
      return res.status(404).json({
        success: false,
        message: 'Feedback no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Feedback actualizado correctamente',
      data: updatedFeedback
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al actualizar feedback',
      error: error.message
    });
  }
});

// 5. Eliminar feedback por ID
app.delete('/api/feedback/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Validar que el ID sea válido
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID de feedback inválido'
      });
    }

    const deletedFeedback = await Feedback.findByIdAndDelete(id);

    if (!deletedFeedback) {
      return res.status(404).json({
        success: false,
        message: 'Feedback no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Feedback eliminado correctamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al eliminar feedback',
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Feedback API running on port ${PORT}`);
});