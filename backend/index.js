const express = require("express");
const app = express();
const port = process.env.PORT || 3400;
const cors = require("cors");

//middleware connect to frontend
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("hello all");
});

const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb://praveenlap432_db_user:jDRRha1kzXf0CIVB@ac-q9y8axf-shard-00-00.mdtduij.mongodb.net:27017,ac-q9y8axf-shard-00-01.mdtduij.mongodb.net:27017,ac-q9y8axf-shard-00-02.mdtduij.mongodb.net:27017/?ssl=true&replicaSet=atlas-x61qxa-shard-0&authSource=admin&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const PrdCollKids = client.db("bloomDB").collection("Bkids");

    app.post("/productk", async (req, res) => {
      const data = req.body;
      const result = await PrdCollKids.insertOne(data);
      res.send(result);
    });
    app.get("/allproductk", async (req, res) => {
      const Bkids = PrdCollKids.find();
      const result = await Bkids.toArray();
      res.send(result);
    });

    
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`connected to mongodb ${port}`);
});
