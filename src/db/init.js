import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

export function initDatabase() {
  const DATABASE_URL = process.env.DATABASE_URL

  if (!DATABASE_URL) {
    throw new Error('DATABASE_URL no está definida en el archivo .env')
  }

  mongoose.connection.on('open', () => {
    console.info('Conectado a MongoDB:', DATABASE_URL)
  })

  return mongoose.connect(DATABASE_URL)
}
