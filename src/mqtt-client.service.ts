import * as mqtt from 'mqtt';

/**
 * MQTT Client Service
 * Обслуговує з'єднання та взаємодію з MQTT брокером
 */

export interface MqttClientConfig {
  host: string;
  port: number;
  clientId: string;
  username?: string;
  password?: string;
  protocol?: string;
}

export interface PublishOptions {
  qos?: 0 | 1 | 2;
  retain?: boolean;
}

export class MqttClientService {
  private mqttClient: mqtt.MqttClient | null = null;
  private config: MqttClientConfig;
  private messageHandlers: Map<string, (message: string) => void> = new Map();

  constructor(config: MqttClientConfig) {
    this.config = config;
  }

  /**
   * Підключення до MQTT брокера
   */
  public connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        const protocol = this.config.protocol || 'mqtt';
        const url = `${protocol}://${this.config.host}:${this.config.port}`;

        this.mqttClient = mqtt.connect(url, {
          clientId: this.config.clientId,
          clean: true,
          reconnectPeriod: 1000,
          connectTimeout: 30 * 1000,
          username: this.config.username,
          password: this.config.password,
        });

        this.mqttClient.on('connect', () => {
          console.log(`✅ Підключено до MQTT брокера: ${url}`);
          resolve();
        });

        this.mqttClient.on('error', (err: any) => {
          console.error(`❌ Помилка MQTT: ${err.message}`);
          reject(err);
        });

        this.mqttClient.on('message', (topic: string, message: any) => {
          const handler = this.messageHandlers.get(topic);
          if (handler) {
            handler(message.toString());
          }
        });
      } catch (err) {
        reject(err);
      }
    });
  }

  /**
   * Відключення від MQTT брокера
   */
  public disconnect(): Promise<void> {
    return new Promise((resolve) => {
      if (this.mqttClient) {
        this.mqttClient.end(false, () => {
          console.log('🔌 Відключено від MQTT брокера');
          resolve();
        });
      } else {
        resolve();
      }
    });
  }

  /**
   * Підписка на тему
   */
  public subscribe(topic: string, qos: 0 | 1 | 2 = 1): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.mqttClient) {
        reject(new Error('Не підключено до брокера'));
        return;
      }

      this.mqttClient.subscribe(topic, { qos }, (err: any) => {
        if (err) {
          console.error(`❌ Помилка підписки на ${topic}: ${err.message}`);
          reject(err);
        } else {
          console.log(`📡 Підписано на тему: ${topic}`);
          resolve();
        }
      });
    });
  }

  /**
   * Відписка від теми
   */
  public unsubscribe(topic: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.mqttClient) {
        reject(new Error('Не підключено до брокера'));
        return;
      }

      this.mqttClient.unsubscribe(topic, (err: any) => {
        if (err) {
          console.error(`❌ Помилка відписки від ${topic}: ${err.message}`);
          reject(err);
        } else {
          console.log(`📛 Відписано від теми: ${topic}`);
          resolve();
        }
      });
    });
  }

  /**
   * Публікація повідомлення
   */
  public publish(
    topic: string,
    message: string,
    options: PublishOptions = {}
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.mqttClient) {
        reject(new Error('Не підключено до брокера'));
        return;
      }

      const qos = options.qos || 1;
      const retain = options.retain || false;

      this.mqttClient.publish(topic, message, { qos, retain }, (err: any) => {
        if (err) {
          console.error(`❌ Помилка публікації в ${topic}: ${err.message}`);
          reject(err);
        } else {
          console.log(`📤 Опубліковано в тему ${topic}`);
          resolve();
        }
      });
    });
  }

  /**
   * Реєстрація обробника повідомлень
   */
  public on(topic: string, handler: (message: string) => void): void {
    this.messageHandlers.set(topic, handler);
  }

  /**
   * Отримання стану підключення
   */
  public isConnected(): boolean {
    return this.mqttClient?.connected ?? false;
  }

  /**
   * Отримання інформації про клієнт
   */
  public getClientInfo() {
    return {
      clientId: this.config.clientId,
      connected: this.isConnected(),
      host: this.config.host,
      port: this.config.port,
      subscriptions: Array.from(this.messageHandlers.keys()),
    };
  }
}

// Приклад використання
async function example() {
  const mqttClientService = new MqttClientService({
    host: 'localhost',
    port: 1883,
    clientId: 'nodejs-client',
    protocol: 'mqtt',
  });

  try {
    // Підключення
    await mqttClientService.connect();

    // Реєстрація обробника
    mqttClientService.on('test/topic', (message) => {
      console.log(`Отримано повідомлення: ${message}`);
    });

    // Підписка на тему
    await mqttClientService.subscribe('test/topic', 1);

    // Публікація повідомлення
    await mqttClientService.publish('test/topic', 'Hello MQTT!', { qos: 1 });

    // Отримання інформації
    console.log(mqttClientService.getClientInfo());

    // Чекання перед відключенням
    await new Promise((resolve) => setTimeout(resolve, 5000));

    // Відключення
    await mqttClientService.disconnect();
  } catch (err) {
    console.error('Помилка:', err);
  }
}

export default MqttClientService;
