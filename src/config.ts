import 'dotenv/config'

const port = Number(process.env.PORT)

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error(`Invalid PORT: ${process.env.PORT}`)
}

const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
    throw new Error(`database url does not exist in environmental files`)
}

export const config = { port, databaseUrl }