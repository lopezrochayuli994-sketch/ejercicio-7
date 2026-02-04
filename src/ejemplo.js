import { initDatabase } from './db/init.js'
import { Curso } from './db/models/curso.js'

await initDatabase()

// AGREGAR
await Curso.create({
  nombre: 'Curso Script',
  descripcion: 'Creado desde script Node',
  duracionHoras: 25,
  nivel: 'Básico',
})

console.log('Curso agregado')

// LISTAR
const cursos = await Curso.find()
console.log('Listado:', cursos)

// BUSCAR
const basicos = await Curso.find({ nivel: 'Básico' })
console.log('Cursos básicos:', basicos)

// ORDENAR
const ordenados = await Curso.find().sort({ duracionHoras: 1 })
console.log('Ordenados:', ordenados)
