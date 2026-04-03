import { Amplifier } from './Amplifier';
import { DvdPlayer } from './DvdPlayer';
import { Projector } from './Projector';
import { TheaterLights } from './TheaterLights';
import { HomeTheaterFacade } from './HomeTheaterFacade';

const amp = new Amplifier();
const dvd = new DvdPlayer();
const projector = new Projector();
const lights = new TheaterLights();

const homeTheater = new HomeTheaterFacade(amp, dvd, projector, lights);

homeTheater.watchMovie("Inception");

homeTheater.endMovie();