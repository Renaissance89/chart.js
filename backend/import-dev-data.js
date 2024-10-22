const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Store = require('./models/storeModel');
const fetch = require('node-fetch');

dotenv.config({ path: './config.env' });

const DB = process.env.DATABASE

mongoose
  .connect(DB, {
    useNewUrlParser: true,
    useCreateIndex: true,
    useFindAndModify: false
  })
  .then(() => console.log('DB connection successful!'));




// IMPORT DATA INTO DB
const importData = async () => {
  try {
    const response = await fetch('https://s3.amazonaws.com/roxiler.com/product_transaction.json');
    const data = await response.json();
    if (!response.ok) {
      throw new Error(`Error fetching data: ${response.statusText}`);
    }
    console.log(data);
    await Store.create(data);
    console.log('Data successfully loaded!');
  } catch (err) {
    console.log(err);
  }
  process.exit();
};



if (process.argv[2] === '--import') {
  importData();
} 
