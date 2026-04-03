import { Amplifier } from './Amplifier';
import { DvdPlayer } from './DvdPlayer';
import { Projector } from './Projector';
import { TheaterLights } from './TheaterLights';

export class HomeTheaterFacade {
  constructor(
    private amp: Amplifier,
    private dvd: DvdPlayer,
    private projector: Projector,
    private lights: TheaterLights
  ) {}

  watchMovie(movie: string): void {
    console.log("Готуйтеся до перегляду фільму...");
    this.lights.dim(10);
    this.projector.on();
    this.projector.wideScreenMode();
    this.amp.on();
    this.amp.setVolume(5);
    this.dvd.on();
    this.dvd.play(movie);
  }

  endMovie(): void {
    console.log("Вимикаємо домашній кінотеатр...");
    this.dvd.stop();
    this.dvd.off();
    this.amp.off();
    this.projector.off();
    this.lights.on();
  }
}