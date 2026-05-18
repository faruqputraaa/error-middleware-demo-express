const express = require('express');
const errorMiddleware = require('./middleware/errormiddleware');

const app = express();
const PORT = 3000;


app.use(express.json());

app.get('/success', (req, res) => {
    res.json({
        success: true,
        message: "succes routes work"
    });
});

app.get('/error', (req, res) => {
    throw new Error("This is an error");
});


app.use((req, res, next) => {
    const error = new Error("Page not found");
    error.status = 404;
    next(error);
});
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
