require('dotenv').config();

module.exports = {
  apps: [
    {
      name: 'holymoment-frontend',
      script: 'node_modules/next/dist/bin/next',
      args: 'start',
      env: {
        NODE_ENV: 'production',
        PORT: process.env.PORT
      }
    }
  ]
};
