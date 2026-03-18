const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.static('public'));

class HardwareEngine {
  gerarDados() {
    return {
      cpu: (Math.random() * 100).toFixed(1),
      ram: (Math.random() * 16).toFixed(1),
      temperatura: (30 + Math.random() * 60).toFixed(1)
    };
  }
}

app.get('/api/status', (req, res) => {
  const hardware = new HardwareEngine();
  res.json(hardware.gerarDados());
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});