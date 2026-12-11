import { z } from "zod";
import { LIFETIME_SCENARIO_NAMES } from "./objectLifetime";

/**
 * Server-safe half of the visualization framework: prop schemas, defaults,
 * and labels — no React imports, so block validation (server actions) can use
 * it without dragging component code into the server graph.
 *
 * Adding a visualization:
 *   1. add its props schema + defaults + label here
 *   2. add the entry to `visualizationDataSchema` below
 *   3. register the client component in src/components/viz/VizBlock.tsx
 */

export const sortingVisualizerProps = z.object({
  algorithm: z.enum(["bubble", "selection", "insertion"]),
  values: z.array(z.number().int().min(1).max(99)).min(3).max(20),
});

export const loopStepperProps = z.object({
  start: z.number().int().min(-100).max(100),
  end: z.number().int().min(-100).max(100),
  step: z
    .number()
    .int()
    .min(-10)
    .max(10)
    .refine((n) => n !== 0, "step can't be 0"),
  operation: z.enum(["sum", "product"]),
});

export const structureOpsProps = z.object({
  structure: z.enum(["stack", "queue"]),
  initial: z.array(z.string().min(1).max(6)).max(8),
  capacity: z.number().int().min(3).max(12),
});

// Control-systems batch. Coefficient arrays are highest-degree-first:
// [1, 2, 1] means s² + 2s + 1.

export const stepResponseProps = z
  .object({
    num: z.array(z.number().finite()).min(1).max(4),
    den: z.array(z.number().finite()).min(2).max(5),
    tMax: z.number().min(1).max(60),
  })
  .refine((d) => d.den[0] !== 0, "den's leading coefficient can't be 0")
  .refine(
    (d) => d.den.length > d.num.length,
    "den must have higher degree than num (strictly proper system)"
  );

export const pidTuningProps = z
  .object({
    plantNum: z.array(z.number().finite()).min(1).max(3),
    plantDen: z.array(z.number().finite()).min(2).max(5),
    kp: z.number().min(0).max(50),
    ki: z.number().min(0).max(50),
    kd: z.number().min(0).max(50),
  })
  .refine((d) => d.plantDen[0] !== 0, "plantDen's leading coefficient can't be 0")
  .refine(
    (d) => d.plantDen.length >= d.plantNum.length + 2,
    "plant must have relative degree ≥ 2 (plantDen at least two coefficients longer than plantNum) so the PID closed loop stays strictly proper"
  );

export const poleZeroExplorerProps = z.object({
  zeta: z.number().min(0).max(2),
  omegaN: z.number().min(0.1).max(10),
});

/**
 * Electromagnetics widgets. Unlike every other entry here, these are not React
 * — they are the self-contained HTML files the EM course ships, served from
 * `public/em-widgets/` and framed in place. `widget` is an enum rather than a
 * free-form src so the block can't be pointed at an arbitrary page, and so the
 * set stays closed like the rest of the registry.
 */
export const EM_WIDGETS = [
  "unit_vector_explorer",
  "coordinate_explorer",
  "dot_cross_playground",
] as const;

export const emWidgetProps = z.object({
  widget: z.enum(EM_WIDGETS),
  // The widgets' own README specifies ~700px for the explorers, ~640px for the
  // playground; they stack to a single column below ~760px, so the renderer
  // frames them taller on narrow screens.
  height: z.number().int().min(320).max(1200).default(700),
  caption: z.string().default(""),
});

/** C++ object lifetime: a fixed set of traced programs, see objectLifetime.ts. */
export const objectLifetimeProps = z.object({
  scenario: z.enum(LIFETIME_SCENARIO_NAMES),
});

/**
 * Code tracer: a short Python program stepped line by line, showing which
 * line runs next, every variable's value and what has been printed so far.
 * The steps are recorded ahead of time by running the program for real
 * (scripts/content/trace.py, CPython's sys.settrace), never written by hand.
 * An optional `predict` question asks the student to guess the output before
 * the trace opens.
 */
export const codeTracerStep = z.object({
  /** 1-based line about to run; 0 once the program has finished. */
  line: z.number().int().min(0),
  /** Variable name → Python repr, in the order they were created. */
  vars: z.array(z.tuple([z.string(), z.string()])).max(30),
  /** Everything printed so far. */
  output: z.string(),
  /** What's happening at this step, e.g. "nilai >= 75 → True". */
  note: z.string().default(""),
});

export const codeTracerProps = z
  .object({
    title: z.string().default(""),
    code: z.string().min(1).max(4000),
    /** What the program reads with input(), shown above the trace. */
    stdin: z.string().default(""),
    steps: z.array(codeTracerStep).min(1).max(400),
    predict: z
      .object({
        question: z.string().min(1),
        options: z.array(z.string()).min(2).max(5),
        /** Index into options. */
        answer: z.number().int().min(0),
        explanation: z.string().default(""),
      })
      .optional(),
  })
  .refine((d) => !d.predict || d.predict.answer < d.predict.options.length, "predict.answer must point at one of the options")
  .refine((d) => d.steps.every((s) => s.line <= d.code.split("\n").length), "a step points past the last line");

/**
 * C++ memory trace: a short program stepped line by line, showing the stack,
 * the heap and pointer arrows between them. Written as data by the content
 * scripts; scripts/check-cpp.ts compiles each trace and fails if the last
 * step's output differs from what g++ prints.
 */
const cppMemState = z.enum(["plain", "new", "changed", "dangling", "gone", "freed"]);
const cppTraceStep = z.object({
  /** 1-based line running now; 0 once the program has ended. */
  line: z.number().int().min(0),
  /** A second line to mark: the constructor, destructor or function it calls into. */
  also: z.number().int().min(0).default(0),
  note: z.string().default(""),
  stack: z
    .array(z.object({ name: z.string().min(1), type: z.string().default(""), value: z.string(), state: cppMemState.default("plain") }))
    .max(12)
    .default([]),
  heap: z
    .array(z.object({ addr: z.string().min(1), type: z.string().default(""), value: z.string(), state: cppMemState.default("plain") }))
    .max(12)
    .default([]),
  /** Pointer arrows: from a stack variable's name (or a heap address) to a heap address. */
  arrows: z.array(z.object({ from: z.string().min(1), to: z.string().min(1), dangling: z.boolean().default(false) })).max(12).default([]),
  /** Everything printed so far. */
  output: z.string().default(""),
});
export const cppTraceProps = z
  .object({
    title: z.string().default(""),
    code: z.string().min(1).max(4000),
    steps: z.array(cppTraceStep).min(1).max(200),
  })
  .refine((d) => d.steps.every((s) => s.line <= d.code.split("\n").length && s.also <= d.code.split("\n").length), "a step points past the last line");

/**
 * MCU Lab board: a C++ editor whose program drives a picture of a
 * microcontroller board. Printed lines "#LED <pin> ON|OFF" and "#SEG <digit>"
 * work the board; every other line goes to the serial monitor.
 */
export const mcuBoardProps = z.object({
  title: z.string().default(""),
  starterCode: z.string().min(1).max(20_000),
  /** What a finished program should print, compared like a test (optional). */
  expectedOutput: z.string().optional(),
  stdin: z.string().default(""),
  leds: z
    .array(z.object({ pin: z.number().int().min(0).max(13), color: z.enum(["red", "yellow", "green", "blue", "white"]) }))
    .min(1)
    .max(6),
  segment: z.boolean().default(true),
});

/**
 * Linked list lab: the singly linked list from the lecture slides, with
 * insertAtFirst / insertAtLast / deleteKey / reverse animated line by line.
 */
export const LINKED_LIST_OPS = ["insertAtFirst", "insertAtLast", "deleteKey", "reverse"] as const;
export const linkedListLabProps = z.object({
  initial: z.array(z.number().int().min(-999).max(999)).max(6),
  ops: z.array(z.enum(LINKED_LIST_OPS)).min(1).default([...LINKED_LIST_OPS]),
});

/** Discriminated union stored as the VISUALIZATION block's data payload. */
export const visualizationDataSchema = z.discriminatedUnion("component", [
  z.object({ component: z.literal("sorting_visualizer"), props: sortingVisualizerProps }),
  z.object({ component: z.literal("loop_stepper"), props: loopStepperProps }),
  z.object({ component: z.literal("structure_ops"), props: structureOpsProps }),
  z.object({ component: z.literal("step_response"), props: stepResponseProps }),
  z.object({ component: z.literal("pid_tuning"), props: pidTuningProps }),
  z.object({ component: z.literal("pole_zero_explorer"), props: poleZeroExplorerProps }),
  z.object({ component: z.literal("em_widget"), props: emWidgetProps }),
  z.object({ component: z.literal("object_lifetime"), props: objectLifetimeProps }),
  z.object({ component: z.literal("code_tracer"), props: codeTracerProps }),
  z.object({ component: z.literal("cpp_trace"), props: cppTraceProps }),
  z.object({ component: z.literal("mcu_board"), props: mcuBoardProps }),
  z.object({ component: z.literal("linked_list_lab"), props: linkedListLabProps }),
]);

export type VisualizationData = z.infer<typeof visualizationDataSchema>;
export type VizComponentName = VisualizationData["component"];

export const VIZ_LABELS: Record<VizComponentName, string> = {
  sorting_visualizer: "Sorting visualizer",
  loop_stepper: "Loop stepper",
  structure_ops: "Stack / queue operations",
  step_response: "Step / impulse response",
  pid_tuning: "PID tuning",
  pole_zero_explorer: "Pole-zero explorer",
  em_widget: "Electromagnetics widget",
  object_lifetime: "C++ object lifetime",
  code_tracer: "Python code tracer",
  cpp_trace: "C++ memory trace",
  mcu_board: "C++ microcontroller board",
  linked_list_lab: "Linked list lab",
};

export const vizDefaultProps: { [K in VizComponentName]: Extract<VisualizationData, { component: K }>["props"] } = {
  sorting_visualizer: {
    algorithm: "bubble",
    values: [23, 7, 42, 15, 4, 30, 11],
  },
  loop_stepper: { start: 1, end: 6, step: 1, operation: "sum" },
  structure_ops: { structure: "stack", initial: ["A", "B", "C"], capacity: 8 },
  // G(s) = 1 / (s² + 2s + 1) — critically damped double pole at s = −1
  step_response: { num: [1], den: [1, 2, 1], tMax: 10 },
  // Plant 1 / (s(s + 1)) — the classic integrator-plus-lag teaching plant
  pid_tuning: { plantNum: [1], plantDen: [1, 1, 0], kp: 2, ki: 1, kd: 1 },
  pole_zero_explorer: { zeta: 0.3, omegaN: 2 },
  em_widget: { widget: "unit_vector_explorer", height: 700, caption: "" },
  object_lifetime: { scenario: "scope" },
  // Recorded by scripts/content/trace.py, like every trace.
  code_tracer: {
    title: "",
    code: 'nilai = 80\nif nilai >= 75:\n    print("Lulus")\nprint("Selesai")',
    stdin: "",
    steps: [
      { line: 1, vars: [], output: "", note: "" },
      { line: 2, vars: [["nilai", "80"]], output: "", note: "nilai >= 75 → True" },
      { line: 3, vars: [["nilai", "80"]], output: "", note: "" },
      { line: 4, vars: [["nilai", "80"]], output: "Lulus\n", note: "" },
      { line: 0, vars: [["nilai", "80"]], output: "Lulus\nSelesai\n", note: "" },
    ],
  },
  // The Led new/delete scenario from the approved mockup; output checked against g++.
  cpp_trace: {
    title: "new, delete and the dangling pointer",
    code: [
      "#include <iostream>",
      "using namespace std;",
      "",
      "class Led {",
      "public:",
      '    Led(int p) : pin(p) { cout << "Led " << pin << " ready\\n"; }',
      '    ~Led() { cout << "Led " << pin << " off\\n"; }',
      "    int pin;",
      "};",
      "",
      "int main() {",
      "    Led status(13);",
      "    Led* warn = new Led(7);",
      "    delete warn;",
      "    warn = nullptr;",
      "    return 0;",
      "}",
    ].join("\n"),
    steps: [
      { line: 11, also: 0, note: "The program starts. main() gets a stack frame, and nothing is in it yet.", stack: [], heap: [], arrows: [], output: "" },
      {
        line: 12, also: 6, note: "status is a Led on the stack. Its constructor runs the moment it is declared.",
        stack: [{ name: "status", type: "Led", value: "pin = 13", state: "new" }], heap: [], arrows: [], output: "Led 13 ready\n",
      },
      {
        line: 13, also: 6, note: "new builds a second Led on the heap and returns its address. warn only holds that address.",
        stack: [{ name: "status", type: "Led", value: "pin = 13", state: "plain" }, { name: "warn", type: "Led*", value: "0x5f20", state: "new" }],
        heap: [{ addr: "0x5f20", type: "Led", value: "pin = 7", state: "new" }],
        arrows: [{ from: "warn", to: "0x5f20", dangling: false }], output: "Led 13 ready\nLed 7 ready\n",
      },
      {
        line: 14, also: 7, note: "delete runs the destructor and gives the memory back. warn still holds 0x5f20: a dangling pointer.",
        stack: [{ name: "status", type: "Led", value: "pin = 13", state: "plain" }, { name: "warn", type: "Led*", value: "0x5f20", state: "dangling" }],
        heap: [{ addr: "0x5f20", type: "Led", value: "(memory given back)", state: "freed" }],
        arrows: [{ from: "warn", to: "0x5f20", dangling: true }], output: "Led 13 ready\nLed 7 ready\nLed 7 off\n",
      },
      {
        line: 15, also: 0, note: "A good habit: set the pointer to nullptr so it can't be used by mistake.",
        stack: [{ name: "status", type: "Led", value: "pin = 13", state: "plain" }, { name: "warn", type: "Led*", value: "nullptr", state: "changed" }],
        heap: [], arrows: [], output: "Led 13 ready\nLed 7 ready\nLed 7 off\n",
      },
      {
        line: 17, also: 7, note: "main ends. Stack objects are destroyed automatically, so status's destructor runs. Nobody deletes it.",
        stack: [{ name: "status", type: "Led", value: "destroyed", state: "gone" }, { name: "warn", type: "Led*", value: "gone", state: "gone" }],
        heap: [], arrows: [], output: "Led 13 ready\nLed 7 ready\nLed 7 off\nLed 13 off\n",
      },
    ],
  },
  // The pedestrian-crossing program from the approved mockup.
  mcu_board: {
    title: "A Led class drives a pedestrian crossing",
    starterCode: [
      "#include <iostream>",
      "using namespace std;",
      "",
      "class Led {",
      "public:",
      "    Led(int p) : pin(p) {}",
      '    void on()  { cout << "#LED " << pin << " ON\\n"; }',
      '    void off() { cout << "#LED " << pin << " OFF\\n"; }',
      "private:",
      "    int pin;",
      "};",
      "",
      "int main() {",
      "    Led red(2), green(4);",
      '    cout << "Crossing ready\\n";',
      "    red.on();",
      "    for (int t = 3; t >= 1; t--)",
      '        cout << "#SEG " << t << "\\n";',
      "    red.off();",
      "    green.on();",
      '    cout << "Go!\\n";',
      "    return 0;",
      "}",
    ].join("\n"),
    stdin: "",
    leds: [
      { pin: 2, color: "red" },
      { pin: 3, color: "yellow" },
      { pin: 4, color: "green" },
      { pin: 13, color: "blue" },
    ],
    segment: true,
  },
  linked_list_lab: { initial: [17, 92, 63], ops: [...LINKED_LIST_OPS] },
};

export const defaultVisualizationData: VisualizationData = {
  component: "sorting_visualizer",
  props: vizDefaultProps.sorting_visualizer,
};
