export class Amplifier {
  on(): void {
    console.log("Amplifier is on");
  }

  off(): void {
    console.log("Amplifier is off");
  }

  setVolume(level: number): void {
    console.log(`Amplifier volume set to ${level}`);
  }
}