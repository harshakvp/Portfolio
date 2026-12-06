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
  technologies: string[];
  github?: string;
  resource?: { label: string; url: string };
  status?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "High-Gain Non-Isolated DC–DC Converter",
    shortTitle: "High-gain DC–DC converter",
    category: "POWER ELECTRONICS",
    duration: "Jun 2026 — Present",
    image: "/images/project-dcdc.webp",
    imageAlt: "Power electronics converter PCB with magnetic components and heatsink-mounted devices",
    overview:
      "Developing a 200 W high-gain non-isolated converter for 30 V-to-400 V conversion. Current work spans topology and voltage-gain analysis, ideal and non-ideal PSIM simulation, datasheet-led component selection, and the Altium schematic and PCB layout. The design is ongoing; no completed hardware performance is claimed.",
    objective:
      "Develop a high step-up, non-isolated DC–DC power stage for high-voltage DC applications, targeting a 200 W design and a 30 V input to 400 V output specification.",
    contributions: [
      "Developing the converter topology and carrying out steady-state and voltage-gain analysis.",
      "Building ideal and non-ideal simulation models in PSIM to study operating behaviour.",
      "Selecting semiconductor, passive and magnetic components using datasheet parameters.",
      "Developing the circuit schematic and PCB layout in Altium Designer.",
    ],
    implementation: [
      "Power-stage analysis and voltage-gain derivation.",
      "PSIM-based ideal and non-ideal simulation.",
      "Datasheet-driven component selection and magnetic design work.",
      "Altium Designer schematic capture and PCB layout.",
    ],
    results: [
      "Design and simulation work is in progress.",
      "The 200 W, 30 V-to-400 V figures are design targets; no finished prototype measurements are presented.",
    ],
    technologies: ["PSIM", "Altium Designer", "Power Electronics", "Magnetic Design"],
    status: "ONGOING",
    note: "No public repository link has been supplied for this project.",
  },
  {
    number: "02",
    title: "Four-Quadrant DC Motor Drive with Embedded Control",
    shortTitle: "Four-quadrant DC drive",
    category: "ELECTRICAL DRIVES · EMBEDDED CONTROL",
    duration: "PCB: Dec 2025 — May 2026 · Firmware: Dec 2025 — Apr 2026",
    image: "/images/project-four-quadrant.webp",
    imageAlt: "Four-quadrant DC motor drive controller board beside a DC motor",
    overview:
      "Designed a MOSFET H-bridge drive for bidirectional motoring and dynamic braking, using IR2110 gate drivers. The PCB work covered the power stage and gate-drive circuitry; the separate embedded workstream used an STM32F446RE with PWM timers, ADC inputs and state-machine-based control. Dead-time insertion and direction-change protection were incorporated. Braking is dynamic braking, not regenerative braking.",
    objective:
      "Implement a four-quadrant DC motor drive supporting forward and reverse motoring, along with dynamic braking and PWM-based speed control.",
    contributions: [
      "Designed the MOSFET-based H-bridge power stage and IR2110 gate-driver circuits.",
      "Created custom PCB schematics and layouts in Altium Designer, including high-current power routing.",
      "Developed STM32F446RE motor-control firmware in STM32CubeIDE using PWM timer and ADC peripherals.",
      "Implemented state-machine control, dead-time insertion and direction-change protection.",
    ],
    implementation: [
      "PCB development workstream: December 2025 – May 2026.",
      "Embedded implementation workstream: December 2025 – April 2026.",
      "STM32F446RE, STM32CubeIDE, PWM timers and ADC-based inputs.",
      "IR2110 gate drivers and a discrete MOSFET H-bridge power stage.",
    ],
    results: [
      "Implemented forward and reverse motoring with dynamic braking.",
      "The design includes dead-time and direction-change protection; regenerative braking is not claimed.",
    ],
    technologies: ["STM32F446RE", "STM32CubeIDE", "IR2110", "MOSFET H-Bridge", "Altium", "PWM", "ADC"],
    github: "https://github.com/harshakvp/STM32FourQuadrantDCDrive",
  },
  {
    number: "03",
    title: "ESP32 Development Board — PCB Design",
    shortTitle: "ESP32 development board",
    category: "PCB DESIGN · HARDWARE DEVELOPMENT",
    duration: "May — Jun 2026",
    image: "/images/project-esp32.webp",
    imageAlt: "Three-dimensional Altium Designer view of a custom ESP32 development board PCB",
    overview:
      "Designed a custom ESP32 development board around the essential power, programming and hardware-interface circuits. The work includes the power supply subsystem, USB-to-UART programming path, reset and boot circuitry, status indicators and GPIO expansion. The workflow extends from schematic capture and custom library creation through PCB layout, design-rule checks and manufacturing-file generation.",
    objective:
      "Create a practical ESP32 development platform with the support circuitry required for programming, power management and external GPIO interfacing.",
    contributions: [
      "Designed the power supply subsystem and USB-to-UART programming circuitry.",
      "Implemented reset and boot circuitry, status indicators and GPIO expansion.",
      "Developed schematics and PCB layouts in Altium Designer.",
      "Created custom component symbols and footprints, then ran design-rule checks and prepared manufacturing outputs.",
    ],
    implementation: [
      "Schematic capture and component-library development.",
      "PCB placement, routing and design-rule verification in Altium Designer.",
      "Manufacturing output preparation, including Gerber and BOM files.",
    ],
    results: [
      "Completed the board design workflow from schematic through PCB layout and manufacturing outputs.",
      "A public GitHub repository has not been supplied.",
    ],
    technologies: ["ESP32", "Altium Designer", "USB-to-UART", "PCB Design", "DRC", "Gerber", "BOM"],
    resource: {
      label: "Open supplied Altium PCB design file",
      url: "https://drive.google.com/file/d/18dLeBFpmK4zvPdJifAjBWDeOeUxRTd_0/view?usp=drive_link",
    },
    note: "The supplied Altium design file is linked as a supporting resource; no GitHub repository link was provided.",
  },
  {
    number: "04",
    title: "Real-Time Non-Intrusive Load Estimation",
    shortTitle: "Vibration-based load estimation",
    category: "ELECTRICAL MACHINES · EMBEDDED ML",
    duration: "Aug 2025 — Feb 2026",
    image: "/images/project-load-estimation.jpeg",
    imageAlt: "Electrical machine laboratory setup with instrumentation and data acquisition equipment",
    overview:
      "Developed a vibration-based approach to estimate loading conditions of synchronous motor drives without a dedicated torque or load sensor. Triaxial accelerometer signals were acquired and time-domain statistical features extracted, then used in an embedded classification pipeline on the TI TMS320F28379D. MATLAB and Simulink supported model development and deployment. The reported load-classification accuracy is approximately 91%.",
    objective:
      "Estimate synchronous motor-drive load conditions non-intrusively from vibration signatures, avoiding a dedicated torque or load sensor.",
    contributions: [
      "Acquired triaxial accelerometer vibration signals from the motor-drive setup.",
      "Extracted statistical time-domain features from the vibration data.",
      "Developed an embedded machine-learning classification approach.",
      "Implemented the feature-extraction and classification pipeline on a TI TMS320F28379D using MATLAB and Simulink.",
    ],
    implementation: [
      "Triaxial accelerometer signal acquisition.",
      "Statistical time-domain feature extraction and classification.",
      "Embedded implementation on the TI C2000 TMS320F28379D.",
      "MATLAB and Simulink model development and deployment workflow.",
    ],
    results: [
      "Approximately 91% load-classification accuracy.",
      "Research outcome accepted for presentation at the 10th IEEE India International Conference on Power Electronics (IICPE 2026).",
    ],
    technologies: ["TI C2000", "TMS320F28379D", "MATLAB", "Simulink", "Accelerometer", "Embedded ML"],
    note: "No public GitHub repository or separate project-documentation link has been supplied.",
  },
  {
    number: "05",
    title: "ElectraSense — Single-Phase Electrical Parameter Monitoring",
    shortTitle: "ElectraSense monitor",
    category: "EMBEDDED SYSTEMS · INSTRUMENTATION",
    duration: "Dec 2025 — Apr 2026",
    image: "/images/project-electrasense.webp",
    imageAlt: "ElectraSense embedded electrical parameter monitoring unit with LCD and user controls",
    overview:
      "Developed an ESP32-based system to measure, compute, display and log single-phase electrical parameters. ADC-based voltage and current acquisition feeds edge calculations for Vrms, Irms, active, reactive and apparent power, power factor and energy. The implementation integrates sensor calibration, an I²C LCD, SPI SD-card logging and Wi-Fi monitoring. Measured errors were 1.71% for voltage and 2.10% for current.",
    objective:
      "Build an embedded monitoring unit that records key single-phase electrical parameters and presents measurements locally and over Wi-Fi.",
    contributions: [
      "Implemented ADC-based voltage and current acquisition and performed sensor calibration.",
      "Developed edge computation for seven electrical parameters: Vrms, Irms, active power, reactive power, apparent power, power factor and energy.",
      "Integrated an I²C LCD and SPI-based SD-card data logging.",
      "Implemented Wi-Fi-based monitoring on the ESP32 platform.",
    ],
    implementation: [
      "ESP32 firmware using embedded C/C++.",
      "ADC acquisition and calibrated voltage/current measurement.",
      "I²C LCD interface and SPI SD-card logging.",
      "Wi-Fi-based monitoring and local parameter computation.",
    ],
    results: [
      "Voltage measurement error: 1.71%.",
      "Current measurement error: 2.10%.",
      "Seven electrical parameters are computed at the edge.",
    ],
    technologies: ["ESP32", "Embedded C/C++", "ADC", "I²C", "SPI", "LCD", "SD Card", "Wi-Fi"],
    github: "https://github.com/harshakvp/ElectraSense",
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
    title: "Power Electronics & Electrical Engineering",
    items: ["DC–DC converters", "Electrical drives", "Motor control", "HT/LT distribution", "Substation systems", "Electrical protection", "SLDs & load sheets"],
  },
  {
    number: "02",
    title: "Embedded Systems",
    items: ["STM32", "TI C2000", "ESP32", "Arduino", "8051", "Embedded firmware", "Bare-metal / HAL", "RTOS concepts", "GPIO", "ADC / DAC", "PWM", "Timers & interrupts"],
  },
  {
    number: "03",
    title: "PCB & Hardware Design",
    items: ["Altium Designer", "KiCad", "Schematic capture", "PCB layout", "Component libraries", "Design-rule checks"],
  },
  {
    number: "04",
    title: "Simulation & Engineering Tools",
    items: ["PSIM", "MATLAB", "Simulink", "LabVIEW", "OrCAD Capture CIS (PSpice)", "MiPower", "AutoCAD"],
  },
  {
    number: "05",
    title: "Programming & Interfaces",
    items: ["C", "Python", "Java", "UART", "SPI", "I²C", "Wi-Fi", "Bluetooth / BLE"],
  },
];
