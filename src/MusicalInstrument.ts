import { IMusicalInstrument } from "./interfaces";

export abstract class MusicalInstrument implements IMusicalInstrument {
  constructor(
    public name: string,
    public brand: string
  ) {}

  abstract play(): string;

  tune(): string {
    return `${this.name} (${this.brand}) is being tuned`;
  }

  getInfo(): string {
    return `Instrument: ${this.name}, Brand: ${this.brand}`;
  }
}
