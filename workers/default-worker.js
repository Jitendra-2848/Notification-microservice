import "dotenv/config";
import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "my-app",
  brokers: (process.env.KAFKA_BROKER || "localhost:9092").split(","),
});

const consumer = kafka.consumer({
  groupId: "default-service",
});

const run = async () => {
  await consumer.connect();
  console.log("Default Consumer connected");

  await consumer.subscribe({
    topic: "default-notify",
    fromBeginning: true,
  });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const data = JSON.parse(message.value.toString());

      if (data.type !== "EMAIL" && data.type !== "SMS") {
        console.log("📩 Default notification received:", data.message);
      }
    },
  });
};

run().catch(console.error);
