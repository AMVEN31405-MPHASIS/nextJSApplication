"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
require("dotenv/config");
const zod_1 = require("zod");
const envSchema = zod_1.z.object({
    NODE_ENV: zod_1.z.enum(['development', 'test', 'staging', 'production']).default('development'),
    PORT: zod_1.z.coerce.number().int().positive().default(3000),
    DATABASE_URL: zod_1.z
        .string()
        .default('postgresql://postgres:postgres@localhost:5432/distributor_profiling?schema=public'),
    JWT_SECRET: zod_1.z.string().min(32).default('change_this_super_secret_key_with_min_32_chars'),
    JWT_EXPIRES_IN: zod_1.z.string().default('1h'),
    DEMO_EMAIL: zod_1.z.string().default('demo@example.com'),
    DEMO_PASSWORD: zod_1.z.string().default('secret123'),
    BCRYPT_SALT_ROUNDS: zod_1.z.coerce.number().int().min(4).max(15).default(10),
    RATE_LIMIT_WINDOW_MS: zod_1.z.coerce.number().int().positive().default(60_000),
    RATE_LIMIT_MAX_REQUESTS: zod_1.z.coerce.number().int().positive().default(100),
    REDIS_URL: zod_1.z.string().optional(),
    REDIS_HOST: zod_1.z.string().default('127.0.0.1'),
    REDIS_PORT: zod_1.z.coerce.number().int().positive().default(6379),
    REDIS_PASSWORD: zod_1.z.string().optional(),
    REDIS_DB: zod_1.z.coerce.number().int().min(0).default(0)
});
const parsedEnv = envSchema.safeParse(process.env);
if (!parsedEnv.success) {
    const issues = parsedEnv.error.issues
        .map((issue) => `${issue.path.join('.') || 'env'}: ${issue.message}`)
        .join('; ');
    throw new Error(`Invalid environment variables: ${issues}`);
}
exports.env = {
    nodeEnv: parsedEnv.data.NODE_ENV,
    port: parsedEnv.data.PORT,
    databaseUrl: parsedEnv.data.DATABASE_URL,
    jwtSecret: parsedEnv.data.JWT_SECRET,
    jwtExpiresIn: parsedEnv.data.JWT_EXPIRES_IN,
    demoEmail: parsedEnv.data.DEMO_EMAIL,
    demoPassword: parsedEnv.data.DEMO_PASSWORD,
    bcryptSaltRounds: parsedEnv.data.BCRYPT_SALT_ROUNDS,
    rateLimitWindowMs: parsedEnv.data.RATE_LIMIT_WINDOW_MS,
    rateLimitMaxRequests: parsedEnv.data.RATE_LIMIT_MAX_REQUESTS,
    redisUrl: parsedEnv.data.REDIS_URL,
    redisHost: parsedEnv.data.REDIS_HOST,
    redisPort: parsedEnv.data.REDIS_PORT,
    redisPassword: parsedEnv.data.REDIS_PASSWORD,
    redisDb: parsedEnv.data.REDIS_DB
};
//# sourceMappingURL=env.js.map