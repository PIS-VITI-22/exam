

import { Light } from "../behavioral/Command/Light";
import { LightOnCommand } from "../behavioral/Command/LightOnCommand";
import { LightOffCommand } from "../behavioral/Command/LightOffCommand";
import { RemoteControl } from "../behavioral/Command/RemoteControl";

console.log("=== COMMAND PATTERN START ===");

const light = new Light();

const on = new LightOnCommand(light);
const off = new LightOffCommand(light);

const remote = new RemoteControl();

remote.setCommand(on);
remote.pressButton();

remote.setCommand(off);
remote.pressButton();

console.log("=== COMMAND PATTERN END ===");