export class Amplifier {
  on(): void {
    console.log("Підсилювач увімкнено");
  }

  off(): void {
    console.log("Підсилювач вимкнено");
  }

  setVolume(level: number): void {
    console.log(`Гучність підсилювача встановлено на ${level}`);
  }
}