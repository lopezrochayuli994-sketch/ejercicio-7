import request from 'supertest'
import { app } from '../app.js'

describe('API Cursos', () => {
  test(
    'GET /cursos responde con status 200',
    async () => {
      const res = await request(app).get('/cursos')
      expect(res.statusCode).toBe(200)
      expect(Array.isArray(res.body)).toBe(true)
    },
    10000
  )
})
