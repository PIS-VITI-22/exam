import { IDatabase } from "./IDatabase";

/**
 * Клас Database, що реалізує Singleton.
 */
export class Database implements IDatabase {
    private static instance: Database | null = null;
    private connectionId: number;

    private constructor() {
        this.connectionId = Math.random();
    }

    /**
     * Контролює доступ до екземпляру.
     */
    public static getInstance(): Database {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }

    public query(sql: string): void {
        console.log(`[Conn ID: ${this.connectionId}] Executing: ${sql}`);
    }
}