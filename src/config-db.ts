import 'dotenv/config'


const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
    throw new Error(`database url does not exist in environmental files`)
}

export const config = { databaseUrl }