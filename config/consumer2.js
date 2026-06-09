import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "my-app",
  brokers: ["localhost:9092"],
});

const consumer = kafka.consumer({
  groupId: "sms-service",
});

const run = async () => {
  await consumer.connect();

  await consumer.subscribe({
    topic: "notification-system",
    fromBeginning: true,
  });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const data = JSON.parse(message.value.toString());

       if (data.type === "SMS") {
        console.log("📱 SMS Service:", data.message);
      }
    },
  });
};

run();