import { Curso } from '../db/models/curso.js'

// GET - obtener todos
export async function obtenerCursos(filtro = {}) {
  return await Curso.find(filtro)
}


// POST - crear
export async function crearCurso(data) {
  const curso = new Curso(data)
  return await curso.save()
}

// PUT - actualizar
export async function actualizarCurso(id, data) {
  return await Curso.findByIdAndUpdate(id, data, { new: true })
}

// DELETE - eliminar
export async function eliminarCurso(id) {
  return await Curso.findByIdAndDelete(id)
}
