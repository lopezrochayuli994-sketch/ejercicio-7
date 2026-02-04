import dotenv from 'dotenv'
import { app } from './app.js'
import { initDatabase } from './db/init.js'

dotenv.config()

const PORT = process.env.PORT || 3001

initDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor REST corriendo en http://localhost:${PORT}`)
    })
  })
  .catch((error) => {
    console.error('Error al conectar MongoDB', error)
  })
