import { RoadLogistics, SeaLogistics } from '../src/creational/factory/index';

function runFactoryExample() {
    console.log("--- Тестування патерна Factory ---");

    const road = new RoadLogistics();
    console.log("RoadLogistics:", road.planDelivery());

    const sea = new SeaLogistics();
    console.log("SeaLogistics:", sea.planDelivery());
}

runFactoryExample();
