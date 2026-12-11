/** Small helpers shared by the C++ chapter content files (cpp-bab<n>.ts). */
import type { CppChapter } from "./cpp-quiz";

export type Paired = CppChapter["lessons"][number];

/** The two lines every quiz program starts with. */
export const TOP = "#include <iostream>\nusing namespace std;";

/** A stack variable in a cpp_trace step. */
export const sv = (name: string, type: string, value: string, state = "plain") => ({ name, type, value, state });
/** A heap object in a cpp_trace step. */
export const hv = (addr: string, type: string, value: string, state = "plain") => ({ addr, type, value, state });

/** The MCU Lab board used across the course: four LEDs and a 7-segment display. */
export const LEDS = [
  { pin: 2, color: "red" as const },
  { pin: 3, color: "yellow" as const },
  { pin: 4, color: "green" as const },
  { pin: 13, color: "blue" as const },
];

/** The Led class every MCU Lab builds on: printing "#LED <pin> ON" lights it on the board. */
export const LED_CLASS = `class Led {
public:
    Led(int p) : pin(p), lit(false) {}
    void on()  { lit = true;  cout << "#LED " << pin << " ON" << endl; }
    void off() { lit = false; cout << "#LED " << pin << " OFF" << endl; }
    void toggle() { if (lit) off(); else on(); }
    bool isOn() const { return lit; }
    int getPin() const { return pin; }
private:
    int pin;
    bool lit;
};`;
