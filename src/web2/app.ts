import mqtt from 'mqtt';

const client = mqtt.connect('ws://localhost:8083/mqtt');

client.on('connect', () => {
    console.log('Web 2 підключено до EMQX');
    client.subscribe('exam/web2', (err) => {
        if (!err) console.log('Web 2 підписано на топік exam/web2');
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
        client.publish('exam/web1', input.value);
        input.value = '';
    }
});