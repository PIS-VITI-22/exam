import { YouTubeChannel } from "./behavioral/observer/YouTubeChannel";
import { User } from "./behavioral/observer/User";

const myChannel = new YouTubeChannel();

const vlad = new User("Влад");
const student = new User("Студент");

myChannel.subscribe(vlad);
myChannel.subscribe(student);

myChannel.releaseVideo("Патерн Observer працює!");