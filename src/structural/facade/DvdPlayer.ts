export class DvdPlayer {
  on(): void {
    console.log("DVD-програвач увімкнено");
  }

  off(): void {
    console.log("DVD-програвач вимкнено");
  }

  play(movie: string): void {
    console.log(`DVD-програвач відтворює "${movie}"`);
  }

  stop(): void {
    console.log("DVD-програвач зупинено");
  }
}