import {
  obtenerCursos,
  crearCurso,
  actualizarCurso,
  eliminarCurso,
} from '../services/cursos.js'

export function cursosRoutes(app) {
  // GET
  app.get('/cursos', async (req, res) => {
  const { nivel, orden } = req.query

  let filtro = {}
  if (nivel) {
    filtro.nivel = nivel
  }

  let cursos = await obtenerCursos(filtro)

  if (orden) {
    cursos = cursos.sort((a, b) => a[orden] - b[orden])
  }

  res.json(cursos)
})

  // POST
  app.post('/cursos', async (req, res) => {
    const curso = await crearCurso(req.body)
    res.status(201).json(curso)
  })

  // PUT
  app.put('/cursos/:id', async (req, res) => {
    const { id } = req.params
    const curso = await actualizarCurso(id, req.body)
    res.json(curso)
  })

  // DELETE
  app.delete('/cursos/:id', async (req, res) => {
    const { id } = req.params
    await eliminarCurso(id)
    res.json({ mensaje: 'Curso eliminado correctamente' })
  })
}
