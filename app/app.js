const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.status(200).send(`<!DOCTYPE html>
<html lang="fr">
<head >
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hello CI/CD!</title>
<style>
  * { margin: 0; box-sizing: border-box; }
  body {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    font-family: 'Segoe UI', system-ui, sans-serif;
    background: #0d1117;
    overflow: hidden;
  }
  h1 {
    font-size: clamp(2.5rem, 8vw, 5rem);
    font-weight: 800;
    background: linear-gradient(90deg, #58a6ff, #bc8cff, #f778ba, #58a6ff);
    background-size: 300% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: flow 6s linear infinite;
    letter-spacing: .05em;
  }
  h2 {
    font-size: clamp(1rem, 3vw, 1.5rem);
    font-weight: 400;
    color: #8b949e;
    opacity: 0;
    animation: fade 1.5s ease 1s forwards;
  }
  .cursor {
    display: inline-block;
    width: 3px;
    height: 1em;
    background: #58a6ff;
    vertical-align: -0.12em;
    animation: blink 0.8s step-end infinite;
  }
  @keyframes flow { to { background-position: 300% 0; } }
  @keyframes blink { 50% { opacity: 0; } }
  @keyframes fade { to { opacity: 1; transform: translateY(0); } }
</style>
</head>
<body>
  <h1>Hello CI/CD!<span class="cursor"></span></h1>
  <h2>Christopher Cadet et Thomas Vidal</h2>
</body>
</html>`);
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

const port = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(port, () => console.log(`Listening on ${port}`));
}

module.exports = app;