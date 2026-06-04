const express = require('express'); 
const reqRoutes = require('./routes/index')
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});
app.use('',reqRoutes)
const setAndStartServer = async () => {
  app.listen(8080, async () => {
    console.log(`server started at 8080`);
  });
};
setAndStartServer();