const fs = require("fs");
const express = require("express");
const cors = require("cors");
const http = require("http");
const WebSocket = require("ws");
const { Kafka } = require("kafkajs");

function loadConfig(path) {
  const text = fs.readFileSync(path, "utf8");
  const lines = text.split(/\r?\n/);
  const config = {};

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const [key, ...rest] = trimmed.split("=");
    config[key] = rest.join("=").trim();
  }

  return config;
}

const config = loadConfig("./message.conf");
const PORT = Number(config.PORT || 3000);
const TOPIC = config.TOPIC || "exam-chat";
const KAFKA_BROKER = config.KAFKA_BROKER || "kafka:9092";

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const messages = [];

const kafka = new Kafka({
  clientId: "message-service",
  brokers: [KAFKA_BROKER]
});

const producer = kafka.producer();
const consumer = kafka.consumer({ groupId: "exam-chat-group" });

function broadcast(message) {
  const data = JSON.stringify(message);

  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(data);
    }
  });
}

async function connectKafkaWithRetry() {
  let connected = false;

  while (!connected) {
    try {
      console.log("Connecting to Kafka...");
      await producer.connect();
      await consumer.connect();
      await consumer.subscribe({ topic: TOPIC, fromBeginning: true });

      await consumer.run({
        eachMessage: async ({ message }) => {
          const value = message.value.toString();
          const parsed = JSON.parse(value);

          messages.push(parsed);
          if (messages.length > 100) {
            messages.shift();
          }

          broadcast(parsed);
          console.log("Received from Kafka:", parsed);
        }
      });

      connected = true;
      console.log("Kafka connected successfully.");
    } catch (error) {
      console.error("Kafka not ready yet. Retry in 5 sec...", error.message);
      await new Promise((resolve) => setTimeout(resolve, 5000));
    }
  }
}

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/messages", (req, res) => {
  res.json(messages);
});

app.post("/publish", async (req, res) => {
  try {
    const { sender, text } = req.body;

    if (!sender || !text) {
      return res.status(400).json({
        error: "sender and text are required"
      });
    }

    const message = {
      sender,
      text,
      time: new Date().toISOString()
    };

    await producer.send({
      topic: TOPIC,
      messages: [{ value: JSON.stringify(message) }]
    });

    res.json({
      success: true,
      message: "Message sent to Kafka",
      data: message
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to publish message"
    });
  }
});

wss.on("connection", (ws) => {
  ws.send(JSON.stringify({
    sender: "system",
    text: "WebSocket connected",
    time: new Date().toISOString()
  }));
});

server.listen(PORT, async () => {
  console.log(`Message service started on port ${PORT}`);
  await connectKafkaWithRetry();
});