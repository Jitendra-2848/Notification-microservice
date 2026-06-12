# 🚀 Scalable Notification Microservice (ELI5 Edition)

Welcome! This project is a production-grade, highly scalable notification system built using Node.js, Express, Kafka, Nginx, and Docker. 

If you are new to backend architecture, don't worry! Below is an explanation of how everything works, written like you are 5 years old (using a **Post Office** analogy), followed by technical details and instructions on how to run it.

---

## 🗺️ The Post Office Analogy (How It Works)

Imagine you run a super busy business that sends out thousands of welcome emails and SMS messages every second. If you had only one worker doing everything, they would get tired, drop letters, and make customers wait. 

Instead, we built a modern, automated **Post Office**:

```mermaid
graph TD
    User([Customer]) -->|1. Clicks Login| Gate[1. The Receptionist: Nginx]
    Gate -->|Routes Login| LoginService[2. Ticket Counter: Login Service]
    LoginService -->|3. Fires Alert| Gate
    Gate -->|4. Routes Notify| Ingress[5. Mailroom Manager: Notification Service]
    Ingress -->|6. Drops in Slot| Broker[(7. The Letter Slots: Kafka)]
    
    Broker -->|8. Reads SMS Slot| SMSWorker[9. SMS Delivery Driver]
    Broker -->|8. Reads Email Slot| EmailWorker[9. Email Delivery Driver]
    
    SMSWorker -->|Sends text| CustPhone([Customer Phone])
    EmailWorker -->|Sends email| CustMail([Customer Inbox])
```

### 1. The Receptionist (Nginx API Gateway)
* **What it does**: Stands at the front door. When a customer walks in and says "I want to log in!" or "I want to send a notification!", the receptionist looks at their request and directs them to the correct room.
* **Why it's cool**: Customers don't need to know where the backend rooms are; they only talk to the receptionist.

### 2. The Ticket Counter (Login Service)
* **What it does**: Handles logins. Once you log in successfully, it gives you a ticket and quickly whispers to the Mailroom Manager: *"Hey, Jitendra just logged in! Make sure to send him a welcome notification!"* It doesn't wait around for the mail to be sent; it immediately tells the customer: *"Login successful! Go right in!"*

### 3. The Mailroom Manager (Notification Service Ingress)
* **What it does**: Receives the request to send a notification. But the manager is way too busy answering phones to actually write and send emails! Instead, the manager writes a quick card: *"Send Email to Jitendra"* and drops it into a bookshelf slot.

### 4. The Sorting Slots (Kafka Message Broker)
* **What it does**: A giant bookshelf with labeled slots like `Email-notify` and `SMS-notify`. If letters come in faster than we can deliver them, they safely stack up in these slots in perfect order. They **never** get lost, even if a delivery driver takes a break!

### 5. The Delivery Drivers (Asynchronous Workers)
* **What they do**:
  * **Email Driver (`email-worker`)** sits by the `Email-notify` slot. When a card drops in, they grab it and send the email.
  * **SMS Driver (`sms-worker`)** sits by the `SMS-notify` slot. When a card drops in, they send the text message.
* **Why they are awesome**: They work at their own pace in the background without making the login counter slow down!

---

## 🛠️ Tech Stack & Directory Layout

```text
scalable-notification/
├── api-gateway/            # Nginx (API Gateway router)
│   └── nginx.conf
├── login-service/          # Microservice 1: Handles user logins (express)
│   ├── index.js
│   ├── Dockerfile
│   └── package.json
├── notification-service/   # Microservice 2: Publishes alerts to Kafka queue
│   ├── config/
│   │   └── producer.js
│   ├── index.js
│   ├── Dockerfile
│   └── package.json
├── workers/                # Microservice 3: Async consumers (Workers)
│   ├── email-worker.js     # Consumes Email-notify topic
│   ├── sms-worker.js       # Consumes SMS-notify topic
│   ├── default-worker.js   # Fallback consumer
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml      # Orchestrates all containers
├── .env                    # Shared local environment settings
└── client.js               # Performance load generator
```

---

## 🚀 How to Run locally

### Prerequisites
Make sure you have **Docker** and **Docker Compose** installed.

### Step 1: Start the entire stack
Run this command in the project root directory:
```bash
docker compose up --build -d
```
This command will:
1. Rebuild and start Zookeeper and Kafka (Message broker).
2. Start the Login service and 3 Notification API replicas.
3. Start Nginx to route external requests.
4. Launch the Email, SMS, and Default workers.

### Step 2: Check container status
Verify that all 10 containers are running:
```bash
docker compose ps
```

### Step 3: Trigger load testing
Run the client script to simulate 100 logins:
```bash
node client.js
```

### Step 4: Watch the workers in action
Open a new terminal and inspect the logs of your workers to see them consuming messages:
* To watch Email deliveries:
  ```bash
  docker compose logs email-worker -f
  ```
* To watch SMS deliveries:
  ```bash
  docker compose logs sms-worker -f
  ```

---
Created with 🚀 by **Jitendra Prajapati**