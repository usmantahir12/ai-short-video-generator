/** @type { import ("drizzle-kit").Config } */

export default {
    schema: "./configs/schema.js",
    dialect: 'postgresql',
    dbCredentials: {
        url: 'postgresql://ai-short-video-generator_owner:2CzdyaYP1wFU@ep-dry-king-a5ufy68u.us-east-2.aws.neon.tech/ai-short-video-generator?sslmode=require'
    }
};