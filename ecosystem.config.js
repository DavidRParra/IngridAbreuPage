
module.exports = {
  apps : [{
    name: "Clinica-Ingrid-Abreu",
    script: "npm",
    args: "run start",
    env: {
      NODE_ENV: "production",
      PORT: 3030,
    },
  }]
};