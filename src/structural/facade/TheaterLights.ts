export class TheaterLights {
  on(): void {
    console.log("Театральне освітлення увімкнено");
  }

  off(): void {
    console.log("Театральне освітлення вимкнено");
  }

  dim(level: number): void {
    console.log(`Театральне освітлення приглушено до ${level}%`);
  }
}