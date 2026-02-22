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
  const collection = database.collection("orders");

  try {
    if (req.method === "POST") {
      const { name, email, address, items } = req.body;

      // Basic input validation (NoSQL injection prevention)
      if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        !Array.isArray(items)
      ) {
        return res.status(400).json({ message: "Invalid input" });
      }

      const order = {
        name,
        email,
        address,
        items,
        createdAt: new Date()
      };

      await collection.insertOne(order);
      return res.status(201).json({ message: "Order placed successfully" });
    }

    res.status(405).json({ message: "Method not allowed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}