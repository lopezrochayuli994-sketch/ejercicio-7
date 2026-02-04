import mongoose from 'mongoose'

const cursoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
  },
  descripcion: {
    type: String,
    required: true,
  },
  duracionHoras: {
    type: Number,
    required: true,
  },
  nivel: {
    type: String,
    enum: ['Básico', 'Intermedio', 'Avanzado'],
    required: true,
  },
  activo: {
    type: Boolean,
    default: true,
  },
  fechaCreacion: {
    type: Date,
    default: Date.now,
  },
})

export const Curso = mongoose.model('Curso', cursoSchema)
