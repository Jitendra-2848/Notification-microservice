import "dotenv/config";
import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "sms-worker",
  brokers: (process.env.KAFKA_BROKER || "localhost:9092").split(","),
});

const consumer = kafka.consumer({ groupId: "sms-service" });

const run = async () => {
  await consumer.connect();
  console.log("SMS Consumer connected");

  await consumer.subscribe({
    topic: "SMS-notify",
    fromBeginning: false,
  });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const data = JSON.parse(message.value.toString());

      console.log(`Received SMS Task [Key: ${data.key || 'N/A'}]:`, data.email + " " + data.type);

      if (data.type === "LOGIN") {
        console.log(`Processed SMS notification for key: ${data.key || 'N/A'}`);
      }
    },
  });
};

run().catch(console.error);
