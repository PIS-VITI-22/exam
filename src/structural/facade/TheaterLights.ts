export class TheaterLights {
  on(): void {
    console.log("Theater lights are on");
  }

  off(): void {
    console.log("Theater lights are off");
  }

  dim(level: number): void {
    console.log(`Theater lights dimmed to ${level}%`);
  }
}