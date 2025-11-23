module.exports = {
  apps: [
    {
      name: 'qmenu-backend',
      script: 'dist/main.js',
      cwd: './apps/backend',
      instances: 1,
      env: {
        PORT: 4000
      }
    }
  ]
};
