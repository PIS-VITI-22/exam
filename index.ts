export {};

// BAD: "Fat" interface -- violates ISP
interface IWorker {
  work(): void;
  eat(): void;
  sleep(): void;
  writeCode(): void;
  conductMeeting(): void;
  repairEquipment(): void;
  designUI(): void;
}

// BAD: forced to implement conductMeeting, repairEquipment, designUI
class HumanDeveloper implements IWorker {
  work(): void {
    console.log("Developer: writing features...");
  }
  eat(): void {
    console.log("Developer: having lunch...");
  }
  sleep(): void {
    console.log("Developer: sleeping...");
  }
  writeCode(): void {
    console.log("Developer: coding TypeScript...");
  }
  // BAD: not needed -- interface forces implementation
  conductMeeting(): void {
    throw new Error("Developer does not conduct meetings!");
  }
  // BAD: dangerous stub
  repairEquipment(): void {
    throw new Error("Developer does not repair equipment!");
  }
  designUI(): void {
    console.log("Developer: trying to design UI (poorly)...");
  }
}

// BAD: Robot forced to implement eat() and sleep()
class Robot implements IWorker {
  work(): void {
    console.log("Robot: executing task...");
  }
  // BAD: robots do not eat -- but interface requires it
  eat(): void {
    console.log("Robot: cannot eat, ignoring...");
  }
  // BAD: robots do not sleep -- but interface requires it
  sleep(): void {
    console.log("Robot: cannot sleep, ignoring...");
  }
  writeCode(): void {
    console.log("Robot: auto-generating code...");
  }
  conductMeeting(): void {
    throw new Error("Robot does not conduct meetings!");
  }
  repairEquipment(): void {
    console.log("Robot: repairing equipment...");
  }
  // BAD: robots cannot design UI
  designUI(): void {
    throw new Error("Robot cannot design UI!");
  }
}

// BAD: Manager forced to implement writeCode and repairEquipment
class Manager implements IWorker {
  work(): void {
    console.log("Manager: managing the team...");
  }
  eat(): void {
    console.log("Manager: business lunch...");
  }
  sleep(): void {
    console.log("Manager: sleeping...");
  }
  // BAD: manager does not write code
  writeCode(): void {
    throw new Error("Manager does not write code!");
  }
  conductMeeting(): void {
    console.log("Manager: conducting sprint review...");
  }
  // BAD: manager does not repair equipment
  repairEquipment(): void {
    throw new Error("Manager does not repair equipment!");
  }
  designUI(): void {
    throw new Error("Manager does not design UI!");
  }
}

// ---- Demo ----
console.log("=== ANTIPATTERN: Fat Interface (ISP Violation) ===\n");

const developer = new HumanDeveloper();
developer.work();
developer.writeCode();
try {
  developer.conductMeeting();
} catch (e: unknown) {
  console.error("ERROR:", (e as Error).message);
}

console.log();

const robot = new Robot();
robot.work();
robot.eat();
robot.sleep();
try {
  robot.designUI();
} catch (e: unknown) {
  console.error("ERROR:", (e as Error).message);
}

console.log();

const manager = new Manager();
manager.conductMeeting();
try {
  manager.writeCode();
} catch (e: unknown) {
  console.error("ERROR:", (e as Error).message);
}