import express from 'express'
import { MongoClient } from 'mongodb';
import bodyParser from 'body-parser'
import dotenv from 'dotenv'
import cors from 'cors'
dotenv.config()
// const app = express()
// const express = require('express')
// const { MongoClient } = require('mongodb');
// const dotenv = require('dotenv')
// dotenv.config()
const app = express()

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'passop';
app.use(bodyParser.json())
app.use(cors())
const port = 3000
console.log(process.env.MONGO_URI)
await client.connect();
//GEt all the passwords
app.get('/', async (req, res) => {
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.find({}).toArray();
  res.json(findResult)
})
//Save a password
// app.post('/', async (req, res) => {
//   const password = req.body
//   const db = client.db(dbName);
//   const collection = db.collection('passwords');
//   const findResult = await collection.insertOne(password)
//   res.send({ success: true, result: findResult })
// })
// Save a password (frontend expects /addpassword)
app.post('/addpassword', async (req, res) => {
  const password = req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.insertOne(password)
  res.send({ success: true, result: findResult })
})
// //Delete  a password by id
// app.delete('/', async (req, res) => {
//   const password = req.body
//   const db = client.db(dbName);
//   const collection = db.collection('passwords');
//   const findResult = await collection.deleteOne(password)
//   res.send({ success: true, result: findResult })
// })

// Delete a password (frontend expects /deletepassword)
app.delete('/deletepassword', async (req, res) => {
  const password = req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.deleteOne(password)
  res.send({ success: true, result: findResult })
})

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
