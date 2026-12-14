const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let notes = [
  {
    id: 1,
    title: "আমার প্রথম ডায়েরি এন্ট্রি",
    content: "আজ আমি একটি চমৎকার ডিজিটাল ডায়েরি তৈরি করেছি। এখানে আমার মনের সব কথা লিখে রাখতে পারব।",
    date: new Date().toLocaleDateString('bn-BD')
  }
];

app.get('/api/notes', (req, res) => {
  res.json(notes);
});

app.post('/api/notes', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: "শিরোনাম এবং বিস্তারিত উভয়ই প্রয়োজন।" });
  }
  const newNote = {
    id: Date.now(),
    title,
    content,
    date: new Date().toLocaleDateString('bn-BD')
  };
  notes.unshift(newNote);
  res.status(201).json(newNote);
});

app.delete('/api/notes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  notes = notes.filter(n => n.id !== id);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`ডায়েরি সার্ভার সফলভাবে চলছে: http://localhost:${PORT}`);
});
