import dotenv from 'dotenv';
import path from 'path';

/**
 * `backend/.env` only holds what differs in local development; the rest comes from the global
 * `.env` at the root of the project. The first file that sets a key wins.
 * In Docker the global file is mounted in the working directory.
 */
export const ENV_PATHS = ['.env', '../.env'].map((file) => path.resolve(process.cwd(), file));

dotenv.config({ path: ENV_PATHS, quiet: true });
