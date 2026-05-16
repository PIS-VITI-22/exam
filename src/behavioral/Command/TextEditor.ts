export class TextEditor {
  private content = '';

  write(text: string): void {
    this.content += text;
  }

  deleteLast(n: number): void {
    this.content = this.content.slice(0, -n);
  }

  getContent(): string {
    return this.content;
  }
}
