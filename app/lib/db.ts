import "server-only";
import mysql, { type Pool } from "mysql2/promise";

const globalForDb = globalThis as typeof globalThis & {
	__portfolioDbPool?: Pool;
};

function parsePositiveInt(
	value: string | undefined,
	fallback: number,
): number {
	const parsed = Number.parseInt(value ?? "", 10);
	return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function getDbPool(): Pool {
	if (globalForDb.__portfolioDbPool) {
		return globalForDb.__portfolioDbPool;
	}

	const host = process.env.DB_HOST;
	const database = process.env.DB_NAME;
	const user = process.env.DB_USER;
	const password = process.env.DB_PASSWORD;

	if (!host || !database || !user || password === undefined) {
		throw new Error(
			"Missing required database environment variables (DB_HOST, DB_NAME, DB_USER, DB_PASSWORD).",
		);
	}

	const pool = mysql.createPool({
		host,
		port: parsePositiveInt(process.env.DB_PORT, 3306),
		database,
		user,
		password,
		charset: "utf8mb4",
		waitForConnections: true,
		connectionLimit: parsePositiveInt(process.env.DB_CONNECTION_LIMIT, 5),
		maxIdle: 5,
		idleTimeout: 60_000,
		queueLimit: 0,
		enableKeepAlive: true,
		keepAliveInitialDelay: 10_000,
	});

	globalForDb.__portfolioDbPool = pool;
	return pool;
}
