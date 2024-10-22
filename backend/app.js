const express = require('express');
const cors = require('cors');


const app = express();
app.use(cors());

const tourRouter = require('./routes/storeRoutes');


app.use((req, res, next) => {
  console.log('Hello from the middleware 👋');
  next();
});

app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  next();
});


app.use('/api/v1/store', tourRouter);


module.exports = app;
