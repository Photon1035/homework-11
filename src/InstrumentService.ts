import { IMusicalInstrument, IInstrumentRepository, IInstrumentLogger } from "./interfaces";

export class InstrumentRepository implements IInstrumentRepository {
  private instruments: IMusicalInstrument[] = [];

  save(instrument: IMusicalInstrument): boolean {
    this.instruments.push(instrument);
    return true;
  }

  findByName(name: string): IMusicalInstrument | undefined {
    return this.instruments.find((i) => i.name === name);
  }

  getAll(): IMusicalInstrument[] {
    return [...this.instruments];
  }
}

export class ConsoleLogger implements IInstrumentLogger {
  log(message: string): void {
    console.log(`[LOG] ${message}`);
  }
}

export class InstrumentService {
  constructor(
    private repository: IInstrumentRepository,
    private logger: IInstrumentLogger
  ) {}

  addInstrument(instrument: IMusicalInstrument): boolean {
    const result = this.repository.save(instrument);
    this.logger.log(`Instrument "${instrument.name}" saved: ${result}`);
    return result;
  }

  getInstrumentInfo(name: string): string {
    const instrument = this.repository.findByName(name);
    if (!instrument) {
      this.logger.log(`Instrument "${name}" not found`);
      return `Not found: ${name}`;
    }
    return instrument.getInfo();
  }

  listAll(): IMusicalInstrument[] {
    return this.repository.getAll();
  }
}
