# MQTT Event-Driven Architecture Demo
### Test 23 — PIS-VIII-22 · Військовий інститут телекомунікацій та інформатизації

Demonstration of **Event-Driven Architecture** using the EMQX MQTT broker with two browser-based WebSocket clients and cross-protocol interaction via Postman.

---

## Architecture

```
┌─────────────┐     MQTT/WS      ┌──────────────────┐     MQTT/WS      ┌─────────────┐
│   Web 1     │ ←───────────────→│   EMQX Broker    │←────────────────→│   Web 2     │
│  Publisher  │                  │  (Event Bus)      │                  │ Subscriber  │
│  :3001      │                  │  :1883 TCP        │                  │  :3002      │
└─────────────┘                  │  :8083 WS         │                  └─────────────┘
                                 │  :18083 Dashboard │
┌─────────────┐     MQTT/TCP     │                   │
│   Postman   │ ───────────────→ │                   │
│(Cross-proto)│                  └──────────────────┘
└─────────────┘
```

## Topics

| Topic      | Publisher | Subscriber        | Purpose                  |
|------------|-----------|-------------------|--------------------------|
| `chat/web1`| Web 1     | Web 2, Postman    | Messages from Web 1      |
| `chat/web2`| Web 2     | Web 1, Postman    | Messages from Web 2      |
| `chat/#`   | —         | Web 2 (wildcard)  | All chat messages        |

---

## Quick Start

### Prerequisites
- [Docker](https://www.docker.com/) & Docker Compose

### Run

```bash
# Start all services
npm start
# or
docker compose up -d

# Check status
npm run status

# View logs
npm run logs

# Stop
npm stop
```

### Access Points

| Service          | URL                                        |
|------------------|--------------------------------------------|
| Web Client 1     | http://localhost:3001                      |
| Web Client 2     | http://localhost:3002                      |
| EMQX Dashboard   | http://localhost:18083 (admin / public)    |
| MQTT TCP         | localhost:1883                             |
| MQTT WebSocket   | ws://localhost:8083/mqtt                   |

---

## Usage

### Browser Clients (WebSocket)

1. Open **Web 1** at `http://localhost:3001` → click **Connect**
2. Open **Web 2** at `http://localhost:3002` → click **Connect**
3. Web 1 publishes to `chat/web1`, Web 2 subscribes to it (and vice versa)
4. Both clients can publish and subscribe simultaneously

### Postman (Cross-protocol via TCP)

1. Open Postman → **New** → **MQTT Request**
2. Enter broker URL: `mqtt://localhost:1883`
3. Click **Connect**
4. **Subscribe**: add topic `chat/#` to receive all messages
5. **Publish**: set topic `chat/postman`, enter payload, click **Send**

```json
{
  "source": "postman",
  "text": "Hello from Postman!",
  "timestamp": "2026-05-08T10:00:00Z"
}
```

---

## Configuration

EMQX is configured via `message.conf`:

- **Anonymous auth** enabled for demo
- **WebSocket** listener on `:8083/mqtt`
- **TCP** listener on `:1883`
- **Dashboard** on `:18083`
- **QoS 0, 1, 2** all supported
- **Retained messages** enabled
- **Wildcard subscriptions** enabled (`#`, `+`)

---

## Project Structure

```
exam/
├── src/
│   ├── web1/
│   │   └── index.html       # Publisher client (dark theme)
│   └── web2/
│       └── index.html       # Subscriber client (light theme)
├── message.conf             # EMQX broker configuration
├── docker-compose.yml       # Docker services definition
├── .editorconfig            # Editor configuration
├── .gitignore               # Git ignore rules
├── package.json             # NPM scripts
└── README.md                # This file
```

---

## MQTT QoS Levels

| Level | Name             | Guarantee                        |
|-------|------------------|----------------------------------|
| QoS 0 | At most once     | Fire and forget — no guarantee   |
| QoS 1 | At least once    | Delivered at least once          |
| QoS 2 | Exactly once     | Delivered exactly once           |
