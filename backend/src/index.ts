import { fileURLToPath } from 'url'
import { dirname } from 'path'
import dotenv from 'dotenv'
import path from 'path'
import Fastify from 'fastify'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const env = process.env.NODE_ENV || 'development'
dotenv.config({ path: path.resolve(__dirname, `../.env.${env}`) });

const fastify = Fastify({
  logger: true
})

fastify.get('/', function (_, reply) {
  reply.send({ secret: process.env.SECRET })
})

fastify.listen({ port: 3000 }, function (err, _) {
  if (err) {
    fastify.log.error(err)
    process.exit(1)
  }
})