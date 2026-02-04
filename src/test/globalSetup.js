import { MongoMemoryServer } from 'mongodb-memory-server'

export default async () => {
  const mongo = await MongoMemoryServer.create()
  process.env.DATABASE_URL = mongo.getUri()
  global.__MONGOINSTANCE = mongo
}
