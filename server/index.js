require('dotenv').config({
  path:'./server/.env'
})
const express = require('express');
const colors = require('colors');
const port = process.env.PORT || 4000;

const connectDB = require('./config/db');

const schema = require('./schema/schema');
const {graphqlHTTP} = require('express-graphql');
const app = express();

// connect to database
connectDB();
app.use('/graphql', graphqlHTTP({
  schema,
 graphiql: true
//  graphiql: process.env.NODE_ENV === 'development'


}));

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);

});
