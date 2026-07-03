export interface IMusicalInstrument {
  name: string;
  brand: string;
  play(): string;
  tune(): string;
  getInfo(): string;
}

export interface IStringInstrument extends IMusicalInstrument {
  strings: number;
  pluck(): string;
}

export interface IPercussionInstrument extends IMusicalInstrument {
  hit(): string;
}

export interface IInstrumentLogger {
  log(message: string): void;
}

export interface IInstrumentRepository {
  save(instrument: IMusicalInstrument): boolean;
  findByName(name: string): IMusicalInstrument | undefined;
  getAll(): IMusicalInstrument[];
}
