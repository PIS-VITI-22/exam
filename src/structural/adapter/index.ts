
import { FlatPlug } from "./adaptee.js";
import { SocketAdapter } from "./adapter.js";

const oldPlug = new FlatPlug();
const adapter = new SocketAdapter(oldPlug);

console.log("--- Запуск патерна Adapter ---");
console.log(adapter.getRoundPin());