import {
  ComputerDirector,
  GamingComputerBuilder
} from "../src/creational/builder/builder";

const builder = new GamingComputerBuilder();

const gamingComputer =
  ComputerDirector.createGamingComputer(builder);

gamingComputer.showConfiguration();