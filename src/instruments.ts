import { MusicalInstrument } from "./MusicalInstrument";
import { IStringInstrument, IPercussionInstrument } from "./interfaces";

export class Guitar extends MusicalInstrument implements IStringInstrument {
  constructor(
    name: string,
    brand: string,
    public strings: number = 6
  ) {
    super(name, brand);
  }

  play(): string {
    return `${this.name} plays a chord`;
  }

  pluck(): string {
    return `${this.name} plucks one of ${this.strings} strings`;
  }
}

export class Violin extends MusicalInstrument implements IStringInstrument {
  constructor(
    name: string,
    brand: string,
    public strings: number = 4
  ) {
    super(name, brand);
  }

  play(): string {
    return `${this.name} plays a melody`;
  }

  pluck(): string {
    return `${this.name} plucks one of ${this.strings} strings`;
  }
}

export class Drums extends MusicalInstrument implements IPercussionInstrument {
  constructor(name: string, brand: string) {
    super(name, brand);
  }

  play(): string {
    return `${this.name} beats a rhythm`;
  }

  hit(): string {
    return `${this.name} hit!`;
  }
}
