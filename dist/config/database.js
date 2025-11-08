"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const pg_1 = require("pg");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const dbUrl = process.env["DATABASE_URL"];
if (!dbUrl) {
    throw new Error("❌ DATABASE_URL is not defined in .env");
}
const pool = new pg_1.Pool({
    connectionString: dbUrl,
    ssl: false,
});
// Test the connection
pool.connect((err, client, release) => {
    if (err) {
        console.error('No Connection to PostgreSQL Database', err.stack);
    }
    else if (client && release) {
        console.log('PostgreSQL Database Connected Successfully');
        release();
    }
});
exports.default = pool;
//# sourceMappingURL=database.js.map