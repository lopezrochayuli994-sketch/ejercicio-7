import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import { cursosRoutes } from './routes/cursos.js'

const app = express()

app.use(cors())
app.use(bodyParser.json())

cursosRoutes(app)

app.get('/', (req, res) => {
  res.send('Hola desde Express REST API')
})

export { app }
