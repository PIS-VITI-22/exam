# 1. Створення структури папок
mkdir -p src/OCP/antipattern src/OCP/refactored src/web1 src/web2

# 2. Створення файлу docker-compose.yml (ActiveMQ)
cat <<EOF > docker-compose.yml
version: '3.8'
services:
  activemq:
    image: apache/activemq-classic:latest
    container_name: activemq-broker
    ports:
      - "61616:61616"
      - "8161:8161"
      - "61613:61613"
      - "61614:61614"
    environment:
      - ACTIVEMQ_ADMIN_USER=admin
      - ACTIVEMQ_ADMIN_PASSWORD=admin
EOF

# 3. Створення README.md
cat <<EOF > README.md
# SOLID & Event-Driven Architecture Exam

## Структура проекту
- **/src/OCP**: Приклад Open-Closed Principle (Antipattern vs Refactored).
- **/src/web1 & web2**: Веб-клієнти для демонстрації EDA через ActiveMQ.

## Запуск
1. Підніміть брокер: \`docker-compose up -d\`
2. Відкрийте HTML-файли в браузері.
EOF

# 4. Створення OCP Antipattern (TypeScript)
cat <<EOF > src/OCP/antipattern/index.ts
export class AreaCalculator {
    calculate(shapes: any[]): number {
        return shapes.reduce((acc, shape) => {
            if (shape.type === 'square') return acc + shape.size ** 2;
            if (shape.type === 'circle') return acc + Math.PI * shape.radius ** 2;
            return acc;
        }, 0);
    }
}
EOF

# 5. Створення OCP Refactored (TypeScript)
cat <<EOF > src/OCP/refactored/index.ts
interface Shape { getArea(): number; }

export class Square implements Shape {
    constructor(private size: number) {}
    getArea() { return this.size ** 2; }
}

export class Circle implements Shape {
    constructor(private radius: number) {}
    getArea() { return Math.PI * this.radius ** 2; }
}

export class AreaCalculator {
    calculate(shapes: Shape[]): number {
        return shapes.reduce((acc, shape) => acc + shape.getArea(), 0);
    }
}
EOF

# 6. Створення клієнта для EDA (ActiveMQ)
cat <<EOF > src/web1/index.html
<!DOCTYPE html>
<html>
<head><title>EDA Service</title></head>
<body style="font-family:sans-serif; padding:20px;">
    <h2>Service Node</h2>
    <div id="log" style="height:200px; border:1px solid #ccc; overflow:auto; padding:10px; background:#f9f9f9;"></div>
    <br>
    <input id="inp" placeholder="Повідомлення..."><button onclick="send()">Надіслати</button>
    <script src="https://cdn.jsdelivr.net/npm/@stomp/stompjs@7.0.0/bundles/stomp.umd.min.js"></script>
    <script>
        const stomp = new StompJs.Client({brokerURL:'ws://localhost:61614/ws'});
        stomp.onConnect = () => {
            stomp.subscribe('/topic/exam.events', m => {
                document.getElementById('log').innerHTML += '<div>> ' + m.body + '</div>';
            });
        };
        stomp.activate();
        function send() {
            const i = document.getElementById('inp');
            stomp.publish({destination:'/topic/exam.events', body: i.value});
            i.value = '';
        }
    </script>
</body>
</html>
EOF

# 7. Копіювання клієнта для другого сервісу
cp src/web1/index.html src/web2/index.html

# 8. Інші конфігураційні файли
cat <<EOF > package.json
{
  "name": "exam-project",
  "version": "1.0.0",
  "devDependencies": { "typescript": "^5.0.0" }
}
EOF

cat <<EOF > .gitignore
node_modules/
dist/
.DS_Store
EOF

echo "✅ Всі файли створено! Тепер можна виконувати: git init, git add ., git commit..."

