import { describe, it, expect, vi, beforeEach } from "vitest";
import { Guitar, Violin, Drums } from "../src/instruments";
import { InstrumentService } from "../src/InstrumentService";
import {
  IMusicalInstrument,
  IInstrumentRepository,
  IInstrumentLogger,
} from "../src/interfaces";

const createMockRepository = (): IInstrumentRepository => ({
  save: vi.fn().mockReturnValue(true),
  findByName: vi.fn().mockReturnValue(undefined),
  getAll: vi.fn().mockReturnValue([]),
});

const createMockLogger = (): IInstrumentLogger => ({
  log: vi.fn(),
});

describe("Guitar", () => {
  it("play() повертає рядок з назвою інструмента", () => {
    const guitar = new Guitar("Stratocaster", "Fender");
    expect(guitar.play()).toBe("Stratocaster plays a chord");
  });

  it("pluck() враховує кількість струн", () => {
    const guitar = new Guitar("Les Paul", "Gibson", 6);
    expect(guitar.pluck()).toContain("6 strings");
  });

  it("tune() повертає рядок з назвою та брендом", () => {
    const guitar = new Guitar("Telecaster", "Fender");
    expect(guitar.tune()).toContain("Telecaster");
    expect(guitar.tune()).toContain("Fender");
  });

  it("getInfo() містить Instrument та Brand", () => {
    const guitar = new Guitar("SG", "Gibson");
    const info = guitar.getInfo();
    expect(info).toContain("Instrument:");
    expect(info).toContain("Brand:");
  });
});

describe("Violin", () => {
  it("за замовчуванням має 4 струни", () => {
    const violin = new Violin("Maestro", "Stentor");
    expect(violin.strings).toBe(4);
  });

  it("play() повертає рядок з melody", () => {
    const violin = new Violin("Maestro", "Stentor");
    expect(violin.play()).toContain("melody");
  });
});

describe("Drums", () => {
  it("hit() повертає рядок, що містить назву інструмента", () => {
    const drums = new Drums("Jazz Kit", "Pearl");
    expect(drums.hit()).toContain("Jazz Kit");
  });

  it("play() повертає рядок з rhythm", () => {
    const drums = new Drums("Jazz Kit", "Pearl");
    expect(drums.play()).toContain("rhythm");
  });
});

describe("InstrumentService — addInstrument()", () => {
  let mockRepo: IInstrumentRepository;
  let mockLogger: IInstrumentLogger;
  let service: InstrumentService;
  let guitar: IMusicalInstrument;

  beforeEach(() => {
    mockRepo = createMockRepository();
    mockLogger = createMockLogger();
    service = new InstrumentService(mockRepo, mockLogger);
    guitar = new Guitar("Stratocaster", "Fender");
  });

  it("викликає repository.save() з переданим інструментом", () => {
    service.addInstrument(guitar);
    expect(mockRepo.save).toHaveBeenCalledWith(guitar);
  });

  it("викликає logger.log() після збереження", () => {
    service.addInstrument(guitar);
    expect(mockLogger.log).toHaveBeenCalledOnce();
  });

  it("повертає true, якщо repository.save() повернуло true", () => {
    const result = service.addInstrument(guitar);
    expect(result).toBe(true);
  });

  it("повертає false, якщо repository.save() повернуло false", () => {
    vi.mocked(mockRepo.save).mockReturnValueOnce(false);
    const result = service.addInstrument(guitar);
    expect(result).toBe(false);
  });
});

describe("InstrumentService — getInstrumentInfo()", () => {
  let mockRepo: IInstrumentRepository;
  let mockLogger: IInstrumentLogger;
  let service: InstrumentService;

  beforeEach(() => {
    mockRepo = createMockRepository();
    mockLogger = createMockLogger();
    service = new InstrumentService(mockRepo, mockLogger);
  });

  it("повертає 'Not found', якщо інструмент відсутній у репозиторії", () => {
    vi.mocked(mockRepo.findByName).mockReturnValueOnce(undefined);
    const result = service.getInstrumentInfo("Nonexistent");
    expect(result).toContain("Not found");
  });

  it("логує повідомлення, якщо інструмент не знайдено", () => {
    vi.mocked(mockRepo.findByName).mockReturnValueOnce(undefined);
    service.getInstrumentInfo("Ghost");
    expect(mockLogger.log).toHaveBeenCalledOnce();
  });

  it("повертає getInfo() інструмента, якщо він є в репозиторії", () => {
    const violin = new Violin("Maestro", "Stentor");
    vi.mocked(mockRepo.findByName).mockReturnValueOnce(violin);
    const result = service.getInstrumentInfo("Maestro");
    expect(result).toBe(violin.getInfo());
  });
});

describe("InstrumentService — listAll()", () => {
  it("повертає масив з репозиторію", () => {
    const mockRepo = createMockRepository();
    const mockLogger = createMockLogger();
    const drums = new Drums("Jazz Kit", "Pearl");
    vi.mocked(mockRepo.getAll).mockReturnValueOnce([drums]);

    const service = new InstrumentService(mockRepo, mockLogger);
    const list = service.listAll();

    expect(list).toHaveLength(1);
    expect(list[0]).toBe(drums);
  });

  it("getAll() викликається рівно один раз", () => {
    const mockRepo = createMockRepository();
    const mockLogger = createMockLogger();
    const service = new InstrumentService(mockRepo, mockLogger);

    service.listAll();
    expect(mockRepo.getAll).toHaveBeenCalledOnce();
  });
});
