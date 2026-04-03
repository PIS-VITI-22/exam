export class TaxiService {
  private static instance: TaxiService | null = null;
  private availableTaxis: string[] = [];

  private constructor() {}

  public static getInstance(): TaxiService {
    if (this.instance === null) {
      this.instance = new TaxiService();
    }
    return this.instance;
  }

  public addTaxi(taxiId: string): void {
    this.availableTaxis.push(taxiId);
    console.log(`Таксі ${taxiId} додано до служби.`);
  }

  public getAvailableTaxis(): string[] {
    return this.availableTaxis;
  }

  public dispatchTaxi(): string | null {
    if (this.availableTaxis.length > 0) {
      const taxi = this.availableTaxis.shift()!;
      console.log(`Таксі ${taxi} відправлено.`);
      return taxi;
    }
    console.log('Немає доступних таксі.');
    return null;
  }
}