import { Sequelize } from 'sequelize';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let sequelize;

if (true) {
// if (process.env.SQL_URI) {
  sequelize = new Sequelize('mysql://2R9zzB3Yt4La81j.root:dZvW7LdnhzPHe31w@gateway01.ap-southeast-1.prod.aws.tidbcloud.com:4000/test', {
    dialect: 'mysql',
    dialectOptions: {
      ssl: {
        minVersion: 'TLSv1.2',
        rejectUnauthorized: true
      }
    },
    logging: false
  });
} else {
  // Fallback to SQLite for local development
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../../database.sqlite'),
    logging: false
  });
}

export const connectSQL = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ SQL Database connected successfully.');

    await sequelize.sync();

    console.log('✅ SQL Database synchronized.');
  } catch (err) {
    console.error('❌ SQL Database connection error:', err);
  }
};

export default sequelize;