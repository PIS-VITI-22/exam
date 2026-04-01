import { Subject } from "./Subject";
import { Observer } from "./Observer";

export class YouTubeChannel implements Subject {
    private subscribers: Observer[] = [];

    subscribe(observer: Observer): void {
        this.subscribers.push(observer);
        console.log("Система: Додано нового підписника.");
    }

    unsubscribe(observer: Observer): void {
        this.subscribers = this.subscribers.filter(s => s !== observer);
        console.log("Система: Підписник видалений.");
    }

    notify(message: string): void {
        for (const subscriber of this.subscribers) {
            subscriber.update(message);
        }
    }

    releaseVideo(title: string): void {
        console.log(`Канал випустив відео: ${title}`);
        this.notify(`Нове відео на каналі: ${title}`);
    }
}