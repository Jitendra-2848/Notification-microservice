import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "my-app",
  brokers: ["localhost:9092"],
});

const producer = kafka.producer();

const run = async () => {
  await producer.connect();

  for (let i = 0; i < 1000; i++) {
      await producer.send({
        topic: "notification-system",
        messages: [
          {
            key: String(i), // helps partitioning
            value: JSON.stringify({
              id: i,
              type: i % 2 === 0 ? "EMAIL" : "SMS",
              message: "Hello Kafka 🚀 " + i,
            }),
          },
        ],
      });
    }
    await producer.send({
      topic: "notification-system",
      messages: [
        {
          key: String(1), // helps partitioning
          value: JSON.stringify({
            id: 1,
            type: "Ladle",
            message: "Hello Kafka",
          }),
        },
      ],
    });

console.log("Messages sent!");
  await producer.disconnect();
};

run();