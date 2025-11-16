
const express = require('express');
const cors = require('cors');
const { sessions, chats, newSession } = require('./mockData');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/sessions', (req, res) => {
  res.json(sessions);
});

app.get('/api/new-chat', (req, res) => {
  const id = newSession();
  res.json({ sessionId: id });
});

app.get('/api/session/:id', (req, res) => {
  const id = req.params.id;
  res.json(chats[id] || []);
});

app.post('/api/chat/:id', (req, res) => {
  const id = req.params.id;
  const q = req.body.question;
  const response = {
    text: "This is a mock response",
    table: [
      { col1: "A", col2: 1 },
      { col1: "B", col2: 2 }
    ]
  };
  chats[id] = chats[id] || [];
  chats[id].push({ question: q, answer: response });
  res.json(response);
});

app.listen(4000, () => console.log("Backend running on 4000"));
