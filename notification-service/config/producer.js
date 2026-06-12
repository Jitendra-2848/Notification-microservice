import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "notification-app",
  brokers: (process.env.KAFKA_BROKER || "localhost:9092").split(","),
});

const producer = kafka.producer();

export const initKafka = async () => {
  await producer.connect();
  console.log("Kafka producer connected");
};

let count = 1;
export const sendToQueue = async (data) => {
  await producer.send({
    topic: "Email-notify",
    messages: [
      {
        key: String(count++),
        value: JSON.stringify(data),
      },
    ],
  });
  await producer.send({
    topic: "SMS-notify",
    messages: [
      {
        key: String(count++),
        value: JSON.stringify(data),
      },
    ],
  });
  await producer.send({
    topic: "default-notify",
    messages: [
      {
        key: String(count++),
        value: JSON.stringify(data),
      },
    ],
  });

  console.log("Sent to Kafka queue");
};
