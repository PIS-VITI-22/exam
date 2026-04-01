
export interface INewCadetSystem {
    getCadet(id: number): { id: number; fullName: string; rank: string };
}


export class LegacyArmyDatabase {
    public getSoldierCSV(id: number): string {
        console.log(`[Legacy DB] Пошук у старому архіві для ID: ${id}...`);
        
        // Імітація відповіді від старої бази даних
        if (id === 1) return "1;Сержант;Новіков";
        if (id === 2) return "2;Курсант;Богдан";
        
        return `${id};Невідомо;Невідомо`;
    }
}


export class ArmyDatabaseAdapter implements INewCadetSystem {
    private legacySystem: LegacyArmyDatabase;

    constructor(legacySystem: LegacyArmyDatabase) {
        this.legacySystem = legacySystem;
    }

    public getCadet(id: number): { id: number; fullName: string; rank: string } {
        const csvData = this.legacySystem.getSoldierCSV(id);
        const parts = csvData.split(";");
        
        return {
            id: parseInt(parts[0] || "0", 10),
            rank: parts[1] || "Невідомо",
            fullName: parts[2] || "Невідомо"
        };
    }
}