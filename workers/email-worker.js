import "dotenv/config";
import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "email-worker",
  brokers: (process.env.KAFKA_BROKER || "localhost:9092").split(","),
});

const consumer = kafka.consumer({ groupId: "email-service" });

const run = async () => {
  await consumer.connect();
  console.log("Email Consumer connected");

  await consumer.subscribe({
    topic: "Email-notify",
    fromBeginning: false,
  });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const data = JSON.parse(message.value.toString());

      console.log(`Received Email Task [Key: ${data.key || 'N/A'}]:`, data.email + " " + data.type);

      if (data.type === "LOGIN") {
        console.log(`Processed Email notification for key: ${data.key || 'N/A'}`);
      }
    },
  });
};

run().catch(console.error);
