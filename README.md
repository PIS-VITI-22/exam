Підсистема 1: Підсвітка
class TheaterLights {
    on() { console.log("Світло: Увімкнено (тьмяно)"); }
    off() { console.log("Світло: Вимкнено"); }
}

// Підсистема 2: Проектор
class Projector {
    on() { console.log("Проектор: Увімкнено"); }
    wideScreenMode() { console.log("Проектор: Режим широкоформатного екрану"); }
}

// Підсистема 3: Звукова система
class SoundSystem {
    on() { console.log("Звук: Увімкнено"); }
    setVolume(level: number) { console.log(`Звук: Гучність встановлена на ${level}`); }
}

// ФАСАД: спрощує роботу з усіма підсистемами
class HomeTheaterFacade {
    private lights: TheaterLights;
    private projector: Projector;
    private sound: SoundSystem;

    constructor(lights: TheaterLights, projector: Projector, sound: SoundSystem) {
        this.lights = lights;
        this.projector = projector;
        this.sound = sound;
    }

    // Один простий метод замість виклику десятка команд
    public watchMovie() {
        console.log("Готуємося до перегляду фільму...");
        this.lights.on();
        this.projector.on();
        this.projector.wideScreenMode();
        this.sound.on();
        this.sound.setVolume(10);
        console.log("Приємного перегляду!");
    }

    public endMovie() {
        console.log("Завершуємо перегляд...");
        this.lights.off();
        console.log("Всі системи вимкнено.");
    }
}

// ПРИКЛАД ВИКОРИСТАННЯ (можна розмістити в src/structural/facade/examples)
const lights = new TheaterLights();
const projector = new Projector();
const sound = new SoundSystem();

const homeTheater = new HomeTheaterFacade(lights, projector, sound);

// Клієнт взаємодіє лише з фасадом
homeTheater.watchMovie();
