export type Project = {
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  duration: string;
  image: string;
  imageAlt: string;
  overview: string;
  objective: string;
  contributions: string[];
  implementation: string[];
  results: string[];
  tools: string[];
  github?: string;
  resource?: { label: string; url: string };
  status?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "High-Gain Non-Isolated DC–DC Converter",
    shortTitle: "High-gain DC–DC converter",
    category: "POWER ELECTRONICS",
    duration: "Jun 2026 — Present",
    image: "/images/project-dcdc.webp",
    imageAlt: "Fabricated high-gain DC–DC converter prototype with magnetic components and heatsink-mounted devices",
    overview:
      "Developing a single-switch, non-isolated high-step-up converter that combines a cascaded switched-inductor input cell, a voltage-lift stage and a switched-capacitor output network. The design targets 30 V to 400 V at 200 W and 100 kHz in continuous conduction mode. Work includes voltage-gain analysis, PSIM studies, component and magnetic selection, and Altium PCB development. The supplied report records an ideal-simulation output of 397.99 V at 198 W; this is a simulation result, not a measured hardware result.",
    objective:
      "Develop a high-gain non-isolated DC–DC converter suitable for stepping a low DC source voltage up to a high-voltage DC bus, while controlling semiconductor voltage stress and avoiding an excessively high duty ratio.",
    contributions: [
      "Analysed a single-switch topology comprising three inductors, six capacitors and eight diodes, integrating switched-inductor, voltage-lift and switched-capacitor stages.",
      "Derived the steady-state voltage gain, M = (3 − D)/(1 − D)³, and calculated a duty ratio of 0.4217 for the 30 V-to-400 V design point.",
      "Developed ideal and non-ideal PSIM models and evaluated the converter's steady-state operating waveforms.",
      "Selected semiconductor, passive and magnetic components using design calculations and datasheet parameters.",
      "Designed a two-layer PCB in Altium Designer and worked through fabrication steps including toner transfer, etching and drilling.",
    ],
    implementation: [
      "Design point: 30 V input, 400 V output, 200 W target, 100 kHz switching frequency and CCM operation.",
      "Topology: one active MOSFET, three inductors, six capacitors and eight diodes.",
      "Selected inductors: 100 µH, 300 µH and 1 mH; the report also documents capacitor and semiconductor selection.",
      "The project report documents a two-layer Altium PCB and an assembled converter prototype.",
    ],
    results: [
      "Ideal PSIM simulation: 397.99 V output, 0.4975 A output current and 198.00 W output power for a 30 V input.",
      "The same ideal simulation reports 199.48 W input power and 99.26% calculated simulation efficiency; these values are not presented as experimental hardware measurements.",
      "The converter design and validation work remains ongoing.",
    ],
    tools: ["PSIM", "Altium Designer"],
    status: "IN PROGRESS",
  },
  {
    number: "02",
    title: "STM32-Based Four-Quadrant DC Motor Drive",
    shortTitle: "Four-quadrant DC drive",
    category: "ELECTRICAL DRIVES · EMBEDDED CONTROL",
    duration: "PCB: Dec 2025 — May 2026 · Firmware: Dec 2025 — Apr 2026",
    image: "/images/project-four-quadrant.webp",
    imageAlt: "Four-quadrant DC motor drive prototype showing its controller and MOSFET power stage beside a DC motor",
    overview:
      "Designed a four-quadrant DC motor drive around a MOSFET H-bridge and IR2110 gate drivers. The PCB and power-stage work was developed alongside STM32F446RE firmware in Embedded C using STM32CubeIDE and HAL. The controller uses PWM, averaged ADC inputs and state-based direction control, with dead-time and direction-change protection. Dynamic braking is implemented by turning on both low-side MOSFETs to short the motor terminals; regenerative braking is not implemented.",
    objective:
      "Implement bidirectional DC motor operation with forward and reverse motoring, PWM-based speed adjustment and controlled dynamic braking, while protecting the H-bridge during switching transitions.",
    contributions: [
      "Designed a full H-bridge power stage using four IRFZ44N MOSFETs and two IR2110 high-/low-side gate-driver ICs.",
      "Developed the bootstrap gate-drive network using UF4007 fast-recovery diodes and 0.22 µF bootstrap capacitors.",
      "Designed the circuit schematic and custom PCB layout in Altium Designer, including high-current power routing.",
      "Developed STM32F446RE firmware in Embedded C using STM32CubeIDE and HAL, with state-based STOP, FORWARD and REVERSE control.",
      "Implemented 12-bit ADC-based potentiometer speed input, TIM1 PWM outputs, 100 µs dead-time insertion, 500 ms direction-change delay and 200 ms button debounce.",
      "Implemented dynamic braking by simultaneously turning on both low-side MOSFETs, shorting the motor terminals to dissipate stored kinetic energy.",
    ],
    implementation: [
      "PCB development workstream: December 2025 – May 2026; embedded implementation workstream: December 2025 – April 2026.",
      "Controller: STM32F446RE operating with 3.3 V logic; TIM1 channels generate the high-side PWM control signals and ADC samples are averaged before duty-cycle mapping.",
      "Power stage: IRFZ44N full H-bridge, two IR2110 drivers and a 12 V permanent-magnet DC motor.",
      "An earlier project report records an ATmega328P-based prototype; this entry focuses on the later STM32F446RE implementation and associated PCB work.",
    ],
    results: [
      "Demonstrated forward and reverse motoring with PWM-based speed control and dynamic braking on a 12 V PMDC motor.",
      "The STM32 report records stable operation across the operating modes, with dead-time and direction-change delay used to reduce shoot-through and current-surge risk.",
      "The documented switching frequency is approximately 1 kHz.",
    ],
    tools: ["STM32CubeIDE", "Altium Designer"],
    github: "https://github.com/harshakvp/STM32FourQuadrantDCDrive",
  },
  {
    number: "03",
    title: "ElectraSense — ESP32-Based Electrical Parameter Monitoring",
    shortTitle: "ElectraSense monitor",
    category: "EMBEDDED SYSTEMS · ELECTRICAL MEASUREMENT",
    duration: "Dec 2025 — Apr 2026",
    image: "/images/project-electrasense.webp",
    imageAlt: "ElectraSense single-phase electrical parameter monitoring prototype with LCD, buttons and a 20 A input socket",
    overview:
      "Developed ElectraSense, an ESP32-based single-phase electrical monitoring unit that acquires voltage and current signals, computes key electrical quantities at the edge, displays readings locally and records measurements for later analysis. The system calculates seven parameters — Vrms, Irms, active, reactive and apparent power, power factor and energy — with sensor calibration, an I²C LCD, SPI SD-card logging and Wi-Fi monitoring. Measured voltage and current errors were 1.71% and 2.10%, respectively.",
    objective:
      "Build an embedded measurement system that monitors and records single-phase electrical parameters, providing local display and Wi-Fi-based access without relying on a separate computer for parameter calculation.",
    contributions: [
      "Implemented ADC-based voltage and current acquisition and carried out sensor calibration.",
      "Developed edge calculations for Vrms, Irms, active power, reactive power, apparent power, power factor and energy.",
      "Integrated an I²C LCD for local measurement display and SPI-based SD-card data logging.",
      "Implemented Wi-Fi-based monitoring using the ESP32 platform.",
    ],
    implementation: [
      "Voltage and current sensing with ADC acquisition and calibration.",
      "On-device computation of seven electrical parameters.",
      "I²C display interface, SPI SD-card logging and Wi-Fi monitoring.",
    ],
    results: [
      "Voltage measurement error: 1.71%.",
      "Current measurement error: 2.10%.",
      "Seven electrical parameters are computed by the embedded system.",
    ],
    tools: [],
    github: "https://github.com/harshakvp/ElectraSense",
  },
  {
    number: "04",
    title: "Non-Intrusive Load Estimation of Synchronous Motor Drives Using Vibration Signatures",
    shortTitle: "Vibration-based load estimation",
    category: "ELECTRICAL MACHINES · SIGNAL PROCESSING · EMBEDDED ML",
    duration: "Aug 2025 — Feb 2026",
    image: "/images/project-load-estimation.jpeg",
    imageAlt: "Electrical machine laboratory setup with instrumentation and data-acquisition equipment used for vibration-based load estimation",
    overview:
      "Developed a non-intrusive method for estimating synchronous motor-drive loading from triaxial accelerometer vibration signatures, without a dedicated torque or load sensor. Statistical time-domain features are extracted from the vibration signals and processed through a memory-efficient embedded feature-extraction and classification pipeline on the TI TMS320F28379D C2000. MATLAB and Simulink were used for development and deployment. The system achieved approximately 91% load-classification accuracy, and the work was accepted at IICPE 2026.",
    objective:
      "Estimate the load condition of synchronous motor drives from vibration signatures, avoiding the need for a dedicated torque transducer or load sensor.",
    contributions: [
      "Worked with triaxial accelerometer signals acquired from the motor-drive setup.",
      "Extracted statistical time-domain features to represent vibration behaviour under different loading conditions.",
      "Developed a classification pipeline for non-intrusive motor-load estimation.",
      "Implemented real-time feature extraction and classification on the TI TMS320F28379D C2000 platform.",
      "Used MATLAB and Simulink for algorithm development, model preparation and embedded deployment.",
    ],
    implementation: [
      "Signal source: triaxial accelerometer vibration measurements from synchronous motor drives.",
      "Processing: statistical time-domain feature extraction followed by load classification.",
      "Embedded target: TI TMS320F28379D (C2000) with a memory-efficient implementation.",
      "Research period: August 2025 – February 2026.",
    ],
    results: [
      "Approximately 91% load-classification accuracy.",
      "Accepted for the 10th IEEE India International Conference on Power Electronics (IICPE 2026).",
    ],
    tools: ["MATLAB", "Simulink"],
  },
  {
    number: "05",
    title: "ESP32-S3 Custom Development Board — PCB Design",
    shortTitle: "ESP32-S3 development board",
    category: "PCB DESIGN · EMBEDDED HARDWARE",
    duration: "May — Jun 2026",
    image: "/images/project-esp32.webp",
    imageAlt: "Three-dimensional Altium Designer view of the custom ESP32-S3 development board with USB connectors and GPIO headers",
    overview:
      "Designed a custom four-layer ESP32-S3 development board around the ESP32-S3-MINI-1 module. The board integrates USB Type-C connectivity, an FT231XQ-R USB-to-UART bridge, automatic boot/reset circuitry, 3.3 V LDO regulation, USB ESD protection and GPIO expansion headers. The work covers the complete Altium Designer workflow: custom symbol and footprint libraries, schematic capture, four-layer PCB layout, design-rule verification and manufacturing-file preparation.",
    objective:
      "Develop a reusable ESP32-S3 hardware platform for embedded development and prototyping, integrating the programming interface, power regulation, boot/reset support and accessible GPIO connections on a custom four-layer PCB.",
    contributions: [
      "Designed the board around the ESP32-S3-MINI-1 module and established its power and programming interfaces.",
      "Integrated USB Type-C connectivity and the FT231XQ-R USB-to-UART bridge for serial programming.",
      "Designed automatic boot and reset circuitry, onboard 3.3 V LDO regulation and USB ESD protection.",
      "Added GPIO expansion headers and developed custom schematic symbols and PCB footprints.",
      "Completed four-layer PCB layout, design-rule checks and manufacturing output preparation, including Gerber, NC drill, BOM and pick-and-place files.",
    ],
    implementation: [
      "Four-layer PCB designed in Altium Designer.",
      "Custom schematic capture and component-library development.",
      "Manufacturing outputs organised with Gerber, NC drill, BOM, pick-and-place and assembly data.",
      "The repository includes the Altium project, schematic, PCB layout, libraries and production output folders.",
    ],
    results: [
      "Completed the PCB design workflow from schematic and custom libraries through layout, DRC and manufacturing outputs.",
      "The project repository contains the Altium project files and manufacturing documentation.",
    ],
    tools: ["Altium Designer"],
    github: "https://github.com/harshakvp/PCBProjects/tree/main/Altium/ESP32Design",
  },
];

export type Credential = {
  name: string;
  issuer: string;
  url?: string;
  kind: string;
};

export const credentials: Credential[] = [
  {
    name: "Microcontroller Embedded C Programming",
    issuer: "FastBit Embedded Brain Academy",
    kind: "EMBEDDED SYSTEMS",
  },
  {
    name: "PCB Basic Design Course",
    issuer: "Altium Education",
    kind: "PCB DESIGN",
  },
  {
    name: "Simulink Onramp",
    issuer: "MathWorks",
    url: "https://matlabacademy.mathworks.com/progress/share/certificate.html?id=0c633c98-dfd5-4374-8aa9-a5c28d40077c",
    kind: "SIMULATION",
  },
  {
    name: "MATLAB Onramp",
    issuer: "MathWorks",
    url: "https://matlabacademy.mathworks.com/progress/share/certificate.html?id=37e73679-95c3-4f6b-90cf-9b6a5a0d0ca6",
    kind: "SIMULATION",
  },
  {
    name: "ROS 2 for Beginners",
    issuer: "Udemy",
    url: "https://www.udemy.com/certificate/UC-341d192d-d500-44e4-9c4a-94c2333d6fd5/",
    kind: "ROBOTICS",
  },
  {
    name: "Data Analysis with Python",
    issuer: "freeCodeCamp",
    url: "https://www.freecodecamp.org/certification/harshakkkkkkkk/data-analysis-with-python-v7",
    kind: "PROGRAMMING",
  },
];

export const skills = [
  {
    number: "01",
    title: "Power Electronics & Drives",
    groups: [
      { label: "Power conversion", items: ["DC–DC converters", "High-gain converter analysis", "Power-stage design"] },
      { label: "Electrical drives", items: ["DC motor drives", "Four-quadrant operation", "PWM-based motor control"] },
    ],
  },
  {
    number: "02",
    title: "Power Systems & Electrical Engineering",
    groups: [
      { label: "Distribution & substations", items: ["HT/LT distribution", "33 kV industrial substation exposure", "Power transformers", "OLTC / RTCC"] },
      { label: "Protection & drawings", items: ["VCB, ACB, MCCB, MCB", "Electrical protection", "Single-line diagrams", "Load sheets"] },
    ],
  },
  {
    number: "03",
    title: "Embedded Platforms & Firmware",
    groups: [
      { label: "Platforms", items: ["STM32", "TI C2000", "ESP32", "Arduino", "8051"] },
      { label: "Firmware & peripherals", items: ["Embedded C", "HAL / bare-metal", "GPIO", "ADC / DAC", "PWM", "Timers & interrupts"] },
      { label: "Communication", items: ["UART", "SPI", "I²C", "Wi-Fi", "Bluetooth / BLE"] },
    ],
  },
  {
    number: "04",
    title: "PCB & Hardware Design",
    groups: [
      { label: "ECAD tools", items: ["Altium Designer", "KiCad"] },
      { label: "Design workflow", items: ["Schematic capture", "PCB layout", "Custom symbols & footprints", "Design-rule checks", "Gerber / manufacturing outputs"] },
    ],
  },
  {
    number: "05",
    title: "Simulation & Engineering Software",
    groups: [
      { label: "Power & system simulation", items: ["PSIM", "MATLAB", "Simulink", "MiPower"] },
      { label: "Circuit & test tools", items: ["OrCAD Capture CIS (PSpice)", "LabVIEW"] },
      { label: "Electrical design", items: ["AutoCAD"] },
    ],
  },
  {
    number: "06",
    title: "Programming",
    groups: [
      { label: "Languages", items: ["C", "Python", "Java"] },
    ],
  },
];
