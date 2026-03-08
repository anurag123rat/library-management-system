const express = require('express');
const app = express();
const port = 3000;  

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).send('Welcome to the Library Management System!');
  res.send('Welcome to the Library Management System!');
  res.status(200).json({ message: 'Welcome to LMS' });
});

app.use((req,res)=>{
  res.status(404).send("Page not found")
})

app.get("/books", (req, res) => {
  res.json(books);
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});                 

