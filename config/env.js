import { config } from 'dotenv';

config({ path: `.env.${process.env.NODE_ENV || 'development'}.local` });

export const {
  PORT, NODE_ENV, SERVER_URL,
  DB_URI,
  JWT_SECRET, JWT_EXPIRES_IN,
  ARCJET_ENV, ARCJET_KEY,
  QSTASH_TOKEN, QSTASH_URL,
  EMAIL_PASSWORD,
} = process.env;
// token eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OGU0YjNjYzczMDAzMmVhMTJjZjNmODMiLCJpYXQiOjE3NTk4MTg3MDAsImV4cCI6MTc1OTkwNTEwMH0.zRTQM7E8rW82WVfgZBkb3MYUoasjkN-rzLs9XJlGRiI
// userId 68e4b3cc730032ea12cf3f83  
