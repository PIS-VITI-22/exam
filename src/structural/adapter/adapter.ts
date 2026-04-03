export interface Target {
    request(): string;
}

export class Adaptee {
    public specificRequest(): string {
        return "Adaptee: Specific behavior (XML/Legacy)";
    }
}

export class Adapter implements Target {
    private adaptee: Adaptee;

    constructor(adaptee: Adaptee) {
        this.adaptee = adaptee;
    }

    public request(): string {
        const result = this.adaptee.specificRequest();
        return `Adapter: (TRANSLATED) ${result}`;
    }
}
