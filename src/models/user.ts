import client from '../config/database';
import bcrypt from 'bcrypt';

const pepper = process.env.BCRYPT_PASSWORD as string;
const saltRounds = parseInt(process.env.SALT_ROUNDS as string);

export type User = {
    id?: number;
    firstname: string;
    lastname: string;
    password: string;
};

export class UserModel {

    async index(): Promise<User[]> {
        try {
            const conn = await client.connect();
            const sql = 'SELECT id, firstname, lastname FROM users';
            const result = await conn.query(sql);
            conn.release();
            return result.rows;
        } catch (err) {
            throw new Error(`Could not get users. Error: ${err}`);
        }
    }

    async show(id: number): Promise<User> {
        try {
            const conn = await client.connect();
            const sql = 'SELECT id, firstname, lastname FROM users WHERE id=$1';
            const result = await conn.query(sql, [id]);
            conn.release();
            return result.rows[0];
        } catch (err) {
            throw new Error(`Could not find user ${id}. Error: ${err}`);
        }
    }

    async create(u: User): Promise<User> {
        try {
            const hash = bcrypt.hashSync(u.password + pepper, saltRounds);

            const conn = await client.connect();
            const sql = "INSERT INTO users (firstname, lastname, password_digest) VALUES ($1, $2, $3) RETURNING id, firstname, lastname";
            const result = await conn.query(sql, [u.firstname, u.lastname, hash]);
            conn.release();
            return result.rows[0];
        } catch (err) {
            throw new Error(`Could not add new user ${u.firstname} ${u.lastname}. Error: ${err}`);
        }
    }

    async authenticate(firstname: string, lastname: string, password: string): Promise<User | null> {
        try {
            const conn = await client.connect();
            const sql = 'SELECT id, firstname, lastname, password_digest FROM users WHERE firstname=$1 AND lastname=$2';
            const result = await conn.query(sql, [firstname, lastname]);
            conn.release();

            if (result.rows.length) {
                const user = result.rows[0];

                if (bcrypt.compareSync(password + pepper, user.password_digest)) {
                    delete user.password_digest; //🔥 remove sensitive data
                    return user;
                }
            }

            return null;

        } catch (err) {
            throw new Error(`Could not authenticate user. Error: ${err}`);
        }
    }
}