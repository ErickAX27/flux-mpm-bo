module.exports = {
  apps: [
    {
      name: 'ProjectName',
      port: parseInt(`${process.env.PORT}`) || 3000,
      exec_mode: 'cluster',
      instances: 1,
      script: './.output/server/index.mjs',
    },
  ],
};
