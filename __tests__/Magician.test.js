import Magician from "../src/js/Magician";

describe("Конструктор класса Magician", () => {
  it("создает объект с правильными параметрами по умолчанию", () => {
    const magician = new Magician("Гэндальф");

    expect(magician.name).toBe("Гэндальф");
    expect(magician.type).toBe("Magician");
    expect(magician.health).toBe(100);
    expect(magician.level).toBe(1);

    expect(magician.attack).toBe(10);
    expect(magician.defence).toBe(40);
  });
});
