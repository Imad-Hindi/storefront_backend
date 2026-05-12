import { Pool } from 'pg'
import dotenv from 'dotenv'

dotenv.config()

//const config = dbConfig["dev"];

const {
    POSTGRES_HOST,
    POSTGRES_PORT,
    POSTGRES_DB,
    POSTGRES_TEST_DB,
    POSTGRES_USER,
    POSTGRES_PASSWORD,
    ENV
} = process.env

const client = new Pool({
    host: POSTGRES_HOST,
    database: ENV === 'test' ? POSTGRES_TEST_DB : POSTGRES_DB,
    port: POSTGRES_PORT ? parseInt(POSTGRES_PORT) : 5432,
    user: POSTGRES_USER,
    password: POSTGRES_PASSWORD
})

export default client