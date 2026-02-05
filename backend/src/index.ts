import { fileURLToPath } from 'url'
import { dirname } from 'path'
import Fastify from 'fastify'
import { serveUserQuery } from './chat/utils'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const env = process.env.NODE_ENV || 'development'

const fastify = Fastify({
  logger: true
})

fastify.get('/', function (_, reply) {
  reply.send({ secret: process.env.SECRET })
})

fastify.post<{ Body: { userQuery: string; model: 'gemini3' | 'claude-opus'; customInstructions?: string } }>(
  '/chat',
  {
    schema: {
      body: {
        type: 'object',
        required: ['userQuery', 'model'],
        properties: {
          customInstructions: { type: 'string' },
          model: { enum: ['gemini', 'claude-opus'] },
          userQuery: { type: 'string' },
        }
      }
    }
  },
  async (req, reply) => {
    const { model, userQuery } = req.body
    reply.send(await serveUserQuery(userQuery, model))
  }
);

fastify.listen({ port: 3000 }, function (err, _) {
  if (err) {
    fastify.log.error(err)
    process.exit(1)
  }
})