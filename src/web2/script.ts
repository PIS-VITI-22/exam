/// <reference path="../globals.d.ts" />

(() => {
  let mqttClient: any = null;

  function connectMQTT(): void {
    const broker = (document.getElementById('broker') as HTMLInputElement).value;
    const port = (document.getElementById('port') as HTMLInputElement).value;
    const clientId = (document.getElementById('clientId') as HTMLInputElement).value;

    const url = `ws://${broker}:${port}/`;

    try {
      mqttClient = mqtt.connect(url, {
        clientId: clientId,
        clean: true,
        reconnectPeriod: 1000,
        connectTimeout: 30 * 1000,
      });

      mqttClient.on('connect', function () {
        addMessage(`✅ Підключено як ${clientId}`, 'system');
        updateStatus(true);
      });

      mqttClient.on('error', function (err: any) {
        addMessage(`❌ Помилка: ${err.message}`, 'error');
        updateStatus(false);
      });

      mqttClient.on('message', function (topic: string, message: any) {
        const payload = message.toString();
        addMessage(`<strong class="message-topic">${topic}</strong><br>${payload}`, 'received');
      });

      mqttClient.on('disconnect', function () {
        addMessage('🔌 Відключено від брокера', 'system');
        updateStatus(false);
      });
    } catch (err: any) {
      addMessage(`❌ Помилка підключення: ${err.message}`, 'error');
      updateStatus(false);
    }
  }

  function disconnectMQTT(): void {
    if (mqttClient) {
      mqttClient.end();
      addMessage('🔌 Відключено', 'system');
      updateStatus(false);
    }
  }

  function publishMessage(): void {
    if (!mqttClient || !mqttClient.connected) {
      addMessage('❌ Не підключено до брокера', 'error');
      return;
    }

    const topic = (document.getElementById('topic') as HTMLInputElement).value;
    const message = (document.getElementById('message') as HTMLTextAreaElement).value;
    const qos = parseInt((document.getElementById('qos') as HTMLSelectElement).value);

    if (!topic || !message) {
      addMessage('⚠️ Заповніть тему і повідомлення', 'error');
      return;
    }

    mqttClient.publish(topic, message, { qos }, function (err: any) {
      if (err) {
        addMessage(`❌ Помилка публікації: ${err.message}`, 'error');
      } else {
        addMessage(`<strong class="message-topic">${topic}</strong><br>${message}`, 'sent');
        (document.getElementById('message') as HTMLTextAreaElement).value = '';
      }
    });
  }

  function subscribeTopic(): void {
    if (!mqttClient || !mqttClient.connected) {
      addMessage('❌ Не підключено до брокера', 'error');
      return;
    }

    const topic = (document.getElementById('subscribeTopic') as HTMLInputElement).value;
    const qos = parseInt((document.getElementById('subQos') as HTMLSelectElement).value);

    if (!topic) {
      addMessage('⚠️ Введіть тему', 'error');
      return;
    }

    mqttClient.subscribe(topic, { qos }, function (err: any) {
      if (err) {
        addMessage(`❌ Помилка підписки: ${err.message}`, 'error');
      } else {
        addMessage(`📡 Підписано на тему: ${topic}`, 'system');
      }
    });
  }

  function addMessage(content: string, type: string = 'info'): void {
    const container = document.getElementById('messagesContainer');
    if (!container) return;

    const message = document.createElement('div');
    message.className = `message ${type}`;
    message.innerHTML = `${content}<div class="message-time">${new Date().toLocaleTimeString('uk-UA')}</div>`;
    container.appendChild(message);
    container.scrollTop = container.scrollHeight;
  }

  function clearMessages(): void {
    const container = document.getElementById('messagesContainer');
    if (container) {
      container.innerHTML = '';
    }
  }

  function updateStatus(connected: boolean): void {
    const indicator = document.getElementById('statusIndicator');
    const text = document.getElementById('statusText');

    if (indicator && text) {
      if (connected) {
        indicator.classList.add('connected');
        text.textContent = 'Підключено';
      } else {
        indicator.classList.remove('connected');
        text.textContent = 'Відключено';
      }
    }
  }

  // Attach functions to window for HTML onclick handlers
  (window as any).connectMQTT = connectMQTT;
  (window as any).disconnectMQTT = disconnectMQTT;
  (window as any).publishMessage = publishMessage;
  (window as any).subscribeTopic = subscribeTopic;
  (window as any).clearMessages = clearMessages;
})();
