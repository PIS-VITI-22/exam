import mqtt from 'mqtt';

// Підключаємось через WebSocket
const client = mqtt.connect('ws://localhost:8083/mqtt');

client.on('connect', () => {
    console.log('Web 1 підключено до EMQX');
    // Підписуємось на свій топік
    client.subscribe('exam/web1', (err) => {
        if (!err) console.log('Web 1 підписано на топік exam/web1');
    });
});

client.on('message', (topic, message) => {
    const li = document.createElement('li');
    li.textContent = `[${topic}]: ${message.toString()}`;
    document.getElementById('messages')?.appendChild(li);
});

document.getElementById('sendBtn')?.addEventListener('click', () => {
    const input = document.getElementById('msgInput') as HTMLInputElement;
    if (input.value) {
        // Відправляємо в топік другого клієнта
        client.publish('exam/web2', input.value);
        input.value = '';
    }
});