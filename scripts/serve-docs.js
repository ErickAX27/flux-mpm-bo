#!/usr/bin/env node

import { execSync } from 'child_process';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

// Get the docs port from environment variables or use default
const port = process.env.DOCS_PORT || 3000;

console.log(`Starting documentation server on port ${port}...`);

// Run the serve command with the specified port
try {
  execSync(`serve docs -l ${port}`, { stdio: 'inherit' });
} catch (error) {
  console.error('Error starting documentation server:', error);
  process.exit(1);
}
