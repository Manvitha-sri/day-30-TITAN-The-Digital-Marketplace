import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URI);
let db;

async function connect() {
  if (!db) {
    await client.connect();
    db = client.db();
  }
  return db;
}

export default async function handler(req, res) {
  const database = await connect();
  const collection = database.collection("products");

  try {
    if (req.method === "GET") {
      const { category } = req.query;

      const filter = category ? { category } : {};
      const products = await collection.find(filter).toArray();

      return res.status(200).json(products);
    }

    res.status(405).json({ message: "Method not allowed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}