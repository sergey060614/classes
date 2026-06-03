import Daemon from "../src/js/Daemon";

describe("Конструктор класса Daemon", () => {
  it("создает объект с правильными параметрами по умолчанию", () => {
    const daemon = new Daemon("Люцифер");

    expect(daemon.name).toBe("Люцифер");
    expect(daemon.type).toBe("Daemon");
    expect(daemon.health).toBe(100);
    expect(daemon.level).toBe(1);
    expect(daemon.attack).toBe(10);
    expect(daemon.defence).toBe(40);
  });
});
