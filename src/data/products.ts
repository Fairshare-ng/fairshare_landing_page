export interface MeterAngle {
  id: string;
  label: string;
  src: string;
  caption: string;
}

export interface MeterHotspot {
  id: string;
  x: number; // percentage
  y: number; // percentage
  label: string;
  detail: string;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface SpecGroup {
  title: string;
  code: string;
  rows: SpecRow[];
}

export interface UseCaseItem {
  title: string;
  summary: string;
  bullets: string[];
}

export interface MeterProduct {
  slug: 'em114070' | 'em114084-01';
  model: string;
  name: string;
  priceNaira: number;
  shortTitle: string;
  kicker: string;
  category: '4g-lte' | 'wifi';
  categoryLabel: string;
  phaseLabel: string;
  connectivityBadge: string;
  tagline: string;
  description: string;
  secondaryDescription: string;
  idealFor: string;
  heroStudioImage: string;
  cardImage: string;
  angles: MeterAngle[];
  hotspots: MeterHotspot[];
  datasheet: {
    url: string;
    filename: string;
    title: string;
    pages: number;
    revision: string;
  };
  highlightSpecs: SpecRow[];
  specGroups: SpecGroup[];
  ledIndicators: SpecRow[];
  lcdPages: { page: string; reading: string; unit: string }[];
  wiringTerminals: { pin: string; role: string }[];
  useCases: UseCaseItem[];
}

export const METER_PRODUCTS: MeterProduct[] = [
  {
    slug: 'em114070',
    model: 'EM114070',
    name: 'FairShare EM114070',
    priceNaira: 70000,
    shortTitle: 'EM114070 · 4G LTE',
    kicker: 'SINGLE-PHASE 4G LTE SMART SUB-METER',
    category: '4g-lte',
    categoryLabel: '4G LTE Cellular',
    phaseLabel: 'Single-Phase · 5(100)A',
    connectivityBadge: '4G LTE CAT 4 + RS485',
    tagline: 'Autonomous cellular sub-metering built for Nigerian multi-tenant buildings.',
    description:
      'EM114070 is a single-phase three-module DIN-rail prepaid smart energy meter with a built-in 100A latching relay and an integrated 4G LTE Cat 4 IoT module. It connects automatically to the FairShare cloud on power-up—requiring zero building WiFi or on-site laptop setup.',
    secondaryDescription:
      'Every recharge is pushed over the air via AES-128 encrypted commands in exact 0.1 kWh increments with automatic cut-off at zero balance, overpower protection, and managed SIM data across MTN, Airtel, and Glo included in FairShare’s service fee.',
    idealFor:
      'Multi-tenant apartment blocks, residential compounds, and estates without shared WiFi infrastructure.',
    heroStudioImage: '/images/meters/4g/em114070-hero-studio.jpg',
    cardImage: '/images/meters/4g/em114070-angle.jpg',
    angles: [
      {
        id: 'angle',
        label: '3/4 Isometric',
        src: '/images/meters/4g/em114070-angle.jpg',
        caption: 'Three-module 54mm DIN-rail enclosure with transparent terminal cover & side wiring map.',
      },
      {
        id: 'front',
        label: 'Front Face',
        src: '/images/meters/4g/em114070-front.jpg',
        caption: 'LCD 6+2 display, 1000 imp/kWh active pulse LED, multi-state credit LED, and dual navigation buttons.',
      },
      {
        id: 'side',
        label: 'Side Wiring',
        src: '/images/meters/4g/em114070-side.jpg',
        caption: '230V 5(100)A 50Hz ratings, L-IN/N-IN and L-OUT/N-OUT terminals, plus RS485 A/B & SO pulse ports.',
      },
      {
        id: 'back',
        label: 'DIN-Rail Rear',
        src: '/images/meters/4g/em114070-back.jpg',
        caption: 'Standard 35mm DIN-rail snap latch and keyhole wall mount molded in flame-retardant PBT+15%GF.',
      },
    ],
    hotspots: [
      {
        id: 'lcd',
        x: 50,
        y: 44,
        label: 'LCD 6+2 Telemetry Display',
        detail: 'Shows remaining kWh, total energy, voltage, phase/neutral current, active power, power factor, ambient & line temperature, CCID, and 4G signal.',
      },
      {
        id: 'comms',
        x: 64,
        y: 34,
        label: '4G LTE Cat 4 Module',
        detail: 'Auto-connects to FairShare cloud on power-on across LTE-FDD/TDD, WCDMA & GSM bands via external SIM slot (MTN, Airtel, Glo).',
      },
      {
        id: 'leds',
        x: 37,
        y: 63,
        label: 'Pulse & Credit Status LEDs',
        detail: 'Active pulse (1000 imp/kWh) + Balance status indicator (steady green, blinking green low-balance, red overdraft/exhausted).',
      },
      {
        id: 'buttons',
        x: 57,
        y: 63,
        label: 'Dual Page Navigation',
        detail: 'Short press to cycle electrical telemetry; hold left button 3s for date, time, firmware version, CCID & 4G band diagnostics.',
      },
    ],
    datasheet: {
      url: '/datasheets/fairshare_single_phase_4g_meter.pdf',
      filename: 'FairShare-EM114070-4G-Meter-Specification.pdf',
      title: 'EM114070 Single-Phase 4G LTE Energy Meter Specification',
      pages: 8,
      revision: 'IEC 62052-11 / 62053-21:2020',
    },
    highlightSpecs: [
      { label: 'Rated voltage', value: '230V AC · 50Hz' },
      { label: 'Current capacity', value: '5(100)A · Cl.1' },
      { label: 'Connectivity', value: '4G LTE Cat 4 + RS485' },
      { label: 'Relay & security', value: '100A Latching · AES-128' },
      { label: 'Dimensions', value: '94.2 × 54 × 72 mm' },
      { label: 'Standards', value: 'IEC 62052-11 / 62053-21' },
    ],
    specGroups: [
      {
        title: 'Electrical & Metrology',
        code: '01 / ELECTRICAL',
        rows: [
          { label: 'Reference Voltage (Un)', value: '230V AC (±5% reference)' },
          { label: 'Reference Current', value: '5(100)A' },
          { label: 'Starting Current', value: '0.004Ib (20mA)' },
          { label: 'Reference Frequency', value: '50Hz' },
          { label: 'Accuracy Class', value: 'Class 1 (1% V, I, Hz, Active Power & Energy)' },
          { label: 'Impulse Constant', value: '1000 imp/kWh (SO pulse output)' },
          { label: 'Self Power Consumption', value: '<2W / <10VA' },
          { label: 'LCD Display', value: 'LCD 6+2 (scrolling & dual-button page turning)' },
          { label: 'Built-in Relay', value: '100A Latching Relay (auto zero-balance & overpower trip)' },
          { label: 'Reference Standards', value: 'IEC 62052-11:2020 · IEC 62053-21:2020' },
        ],
      },
      {
        title: '4G LTE Communication & Protocols',
        code: '02 / COMMUNICATIONS',
        rows: [
          { label: 'Cellular Module', value: 'External SIM Card Slot · 4G LTE Cat 4' },
          { label: 'LTE-FDD Bands', value: 'B1 / B3 / B5 / B7 / B8 / B20 / B28' },
          { label: 'LTE-TDD Bands', value: 'B38 / B40 / B41' },
          { label: 'Fallback Bands', value: 'WCDMA B1/B5/B8 · GSM/EDGE B3/B8' },
          { label: 'Local Interface', value: 'RS485 (115200 bps) + Internal Provisioning Bluetooth' },
          { label: 'Protocol Stack', value: 'IDIS / DLMS / DLT645-2007 · AES-128 Encrypted Credit' },
          { label: 'Managed Connectivity', value: 'Automated MTN / Airtel / Glo SIM data top-up via FairShare' },
        ],
      },
      {
        title: 'Environment & Mechanical Housing',
        code: '03 / MECHANICAL',
        rows: [
          { label: 'Dimensions (H × W × D)', value: '94.2 × 54 × 72 mm (3-module compact)' },
          { label: 'Mounting Standard', value: '35mm Standard DIN-Rail' },
          { label: 'Case Material', value: 'Flame-retardant PBT + 15% GF (Pin: ABS)' },
          { label: 'Operating Temperature', value: '-20°C to +75°C (Reference: 23 ± 2°C)' },
          { label: 'Storage Temperature', value: '-25°C to +80°C' },
          { label: 'Relative Humidity', value: '≤75% (Non-condensing)' },
          { label: 'Vibration & Preheating', value: '10Hz–50Hz, IEC 60068-2-6 (2g) · 10s preheat' },
        ],
      },
    ],
    ledIndicators: [
      { label: 'Indicator A (Active Pulse)', value: 'Flashes proportionally to active power (1000 imp/kWh)' },
      { label: 'Indicator B — Steady Green', value: 'Electricity balance is sufficient' },
      { label: 'Indicator B — Blinking Green', value: 'Low balance warning (greater than 0 kWh)' },
      { label: 'Indicator B — Blinking Red', value: 'Balance below 0 kWh, above overdraft threshold' },
      { label: 'Indicator B — Steady Red', value: 'Balance exhausted / below overdraft threshold' },
    ],
    lcdPages: [
      { page: 'L1-01', reading: 'Balance Energy / Amount', unit: 'kWh' },
      { page: 'L1-02', reading: 'Total Active Energy (T1–T4)', unit: 'kWh' },
      { page: 'L1-03', reading: 'Line Voltage', unit: 'V' },
      { page: 'L1-04', reading: 'Phase & Neutral Line Current', unit: 'A' },
      { page: 'L1-05', reading: 'Active Power & Power Factor', unit: 'kW / PF' },
      { page: 'L1-06', reading: 'Ambient & Line Temperature', unit: '°C' },
      { page: 'L2-01', reading: 'Serial Number, Date, Time & Firmware', unit: 'ID / Ver' },
      { page: 'L2-02', reading: 'SIM CCID, 4G Band, Signal & Running Status', unit: 'LTE' },
    ],
    wiringTerminals: [
      { pin: 'Terminal 1', role: 'L-IN — Phase line incoming supply' },
      { pin: 'Terminal 2', role: 'N-IN — Neutral line incoming supply' },
      { pin: 'Terminal 3', role: 'L-OUT — Phase line outgoing to apartment load' },
      { pin: 'Terminal 4', role: 'N-OUT — Neutral line outgoing to apartment load' },
      { pin: 'Aux Ports', role: 'RS485 (A / B) & SO Pulse (+ / −)' },
    ],
    useCases: [
      {
        title: 'Multi-tenant residential compounds',
        summary:
          'Deploy downstream of a single DisCo prepaid meter across 4 to 40+ apartments without running LAN cables or depending on building WiFi.',
        bullets: [
          '100A direct-connect rating comfortably handles air-conditioned flats and electric cookers.',
          'Auto-connects to FairShare cloud via 4G LTE upon energization; zero field laptop configuration.',
          'Neutral + phase current monitoring detects bypass anomalies alongside line/ambient temperature sensing.',
        ],
      },
      {
        title: 'Dedicated common-area metering',
        summary:
          'Mount one EM114070 on corridor lighting, borehole pumps, and security gates to transparently divide shared energy costs equally across occupied flats.',
        bullets: [
          'Bound to the building rather than an occupant—zero NIN required.',
          'Every tenant sees total common-area kWh and their exact equal share inside the FairShare app.',
          'Landlord defaults as common-area payer and can reassign to any building member anytime.',
        ],
      },
      {
        title: 'Grid outage vs. connectivity intelligence',
        summary:
          'Built-in cellular telemetry allows FairShare to distinguish neighborhood NEPA/DisCo power drops from SIM or network faults automatically.',
        bullets: [
          'Correlates simultaneous meter silence across MTN, Airtel, and Glo within the same building.',
          'Buffers offline consumption and reconciles cloud-authoritative balance automatically on reconnect.',
          'Automated SIM data replenishment prevents stale telemetry without separate charges to tenants.',
        ],
      },
    ],
  },
  {
    slug: 'em114084-01',
    model: 'EM114084-01',
    name: 'FairShare EM114084-01',
    priceNaira: 33000,
    shortTitle: 'EM114084-01 · WiFi',
    kicker: 'SINGLE-PHASE WIFI SMART SUB-METER',
    category: 'wifi',
    categoryLabel: 'WiFi IoT',
    phaseLabel: 'Single-Phase · 0.25–5(60)A',
    connectivityBadge: 'WIFI 2.4GHZ + BLUETOOTH',
    tagline: 'Ultra-slim 2-module DIN-rail sub-metering for WiFi-connected residences.',
    description:
      'EM114084-01 is an ultra-compact 36mm-wide single-phase two-wire WiFi smart energy meter with a built-in 60A latching relay and Modbus-TCP telemetry. Rapid Bluetooth provisioning links the meter to property WiFi in seconds.',
    secondaryDescription:
      'Designed for dense distribution boards in serviced apartments, studios, and co-living spaces where panel space is tight and building WiFi is already active—delivering full remote recharging, overcurrent protection with 3-minute auto-reclose, and exact Class 1 metering.',
    idealFor:
      'Serviced apartments, co-living buildings, compact studios, and modern WiFi-equipped distribution boards.',
    heroStudioImage: '/images/meters/wifi/em114084-hero-studio.jpg',
    cardImage: '/images/meters/wifi/em114084-angle.jpg',
    angles: [
      {
        id: 'angle',
        label: '3/4 Isometric',
        src: '/images/meters/wifi/em114084-angle.jpg',
        caption: 'Ultra-slim 2-module (36mm) DIN-rail profile weighing just 0.196 kg.',
      },
      {
        id: 'front',
        label: 'Front Face',
        src: '/images/meters/wifi/em114084-front.jpg',
        caption: 'LCD 5+1 display (99999.9 kWh), pulse & state LEDs, WiFi/Bluetooth indicators, and multi-function button.',
      },
      {
        id: 'side',
        label: 'Side Wiring',
        src: '/images/meters/wifi/em114084-side.jpg',
        caption: 'IEC 62052-11 / 62053-21 markings, 230V 0.25–5(60)A ratings, and L-in/N-in to L-out/N-out diagram.',
      },
      {
        id: 'iso',
        label: 'Top Perspective',
        src: '/images/meters/wifi/em114084-iso.jpg',
        caption: 'Compact top terminal architecture with IP51 indoor-rated insulated polymer housing.',
      },
    ],
    hotspots: [
      {
        id: 'lcd',
        x: 50,
        y: 52,
        label: 'LCD 5+1 Smart Display',
        detail: 'Displays remaining energy/amount by default, cycling through total active energy, voltage, current, active power, power factor, Modbus ID, IP address & firmware.',
      },
      {
        id: 'wifi',
        x: 58,
        y: 41,
        label: 'WiFi 4 + Bluetooth Setup',
        detail: 'Bluetooth configures WiFi 802.11 b/g/n (2.4 GHz) credentials on power-on for persistent Modbus-TCP cloud connection.',
      },
      {
        id: 'state',
        x: 43,
        y: 66,
        label: 'Pulse & State LEDs',
        detail: 'Red pulse LED (1000 imp/kWh) + State indicator (steady sufficient credit, flashing low balance below threshold, brief blink during sync).',
      },
      {
        id: 'btn',
        x: 59,
        y: 66,
        label: 'Multi-Function Button',
        detail: 'Short press to turn display pages (returns to remaining balance after 30s inactivity); supports temporary overdraft closing.',
      },
    ],
    datasheet: {
      url: '/datasheets/fairshare_single_phase_wifi_meter.pdf',
      filename: 'FairShare-EM114084-01-WiFi-Meter-Specification.pdf',
      title: 'EM114084-01 Single-Phase Two-Wire WiFi Meter Specification',
      pages: 8,
      revision: 'IEC 62052-11 / 62053-21:2020',
    },
    highlightSpecs: [
      { label: 'Rated voltage', value: '230V AC · 50Hz' },
      { label: 'Current capacity', value: '0.25–5(60)A · Cl.1' },
      { label: 'Connectivity', value: 'WiFi 2.4GHz + Bluetooth' },
      { label: 'Protocol & relay', value: 'Modbus-TCP · 60A Relay' },
      { label: 'Dimensions', value: '90 × 36 × 72 mm · 196g' },
      { label: 'Ingress rating', value: 'IP51 · IEC 62052/62053' },
    ],
    specGroups: [
      {
        title: 'Electrical & Metrology',
        code: '01 / ELECTRICAL',
        rows: [
          { label: 'Reference Voltage (Un)', value: '230V AC (±5% reference)' },
          { label: 'Current Rating', value: '0.25–5(60)A' },
          { label: 'Starting Current', value: '0.4% Ib' },
          { label: 'Reference Frequency', value: '50Hz' },
          { label: 'Accuracy Class', value: 'Class 1 (1% V, I, Hz, Active Power & Energy)' },
          { label: 'Pulse Output', value: '1000 imp/kWh' },
          { label: 'Self Power Consumption', value: '<2W / <10VA' },
          { label: 'LCD Display', value: 'LCD 5+1 (max 99999.9 kWh) with auto-return (30s)' },
          { label: 'Overcurrent Protection', value: 'Trips after 5s over threshold; auto-recloses after 3 min' },
          { label: 'Reference Standards', value: 'IEC 62052-11:2020 · IEC 62053-21:2020' },
        ],
      },
      {
        title: 'WiFi Communication & Control',
        code: '02 / COMMUNICATIONS',
        rows: [
          { label: 'Wireless Standard', value: 'WiFi 4 (IEEE 802.11 b/g/n · 2.4 GHz band)' },
          { label: 'Commissioning Link', value: 'Bluetooth on-site WiFi parameter configuration' },
          { label: 'Telemetry Protocol', value: 'Modbus-TCP' },
          { label: 'Remote Functions', value: 'Reading, recharge, balance clearing, relay & thresholds' },
          { label: 'Measured Parameters', value: 'V, A, Active/Reactive kW & kWh, Hz, PF, Remaining kWh/₦' },
          { label: 'Alarm Thresholds', value: 'Configurable low-balance (default 10 kWh) & overdraft limits' },
        ],
      },
      {
        title: 'Environment & Mechanical Housing',
        code: '03 / MECHANICAL',
        rows: [
          { label: 'Dimensions (L × W × H)', value: '90 × 36 × 72 mm (Ultra-slim 2-module width)' },
          { label: 'Net Weight', value: '0.196 kg' },
          { label: 'Mounting Standard', value: '35mm Standard DIN-Rail' },
          { label: 'Protection Level', value: 'IP51 (Indoor distribution enclosure use)' },
          { label: 'Working Temperature', value: '-20°C to +70°C (Reference: 23 ± 2°C)' },
          { label: 'Storage & Transport Temp.', value: '-20°C to +70°C (GB13384-2008)' },
          { label: 'Relative Humidity', value: '≤75% (Non-condensing)' },
          { label: 'Vibration & Preheating', value: '10Hz–50Hz, IEC 60068-2-6 (2g) · 10s preheat' },
        ],
      },
    ],
    ledIndicators: [
      { label: 'Indicator A (Red Pulse)', value: 'Flashes faster as instantaneous power load increases (1000 imp/kWh)' },
      { label: 'Indicator B — Steady On', value: 'Sufficient remaining energy balance' },
      { label: 'Indicator B — Flashing', value: 'Low remaining energy / amount (default 10 kWh)' },
      { label: 'Indicator B — Brief Blink', value: 'Active cloud communication frame transfer' },
      { label: 'LCD Signal Triangle', value: 'Steady on = router + server connected; flashing = initialized' },
    ],
    lcdPages: [
      { page: 'P-01', reading: 'Remaining Energy / Remaining Amount', unit: 'kWh' },
      { page: 'P-02', reading: 'Total Active Energy', unit: 'kWh' },
      { page: 'P-03', reading: 'Live Line Voltage', unit: 'V' },
      { page: 'P-04', reading: 'Phase Current', unit: 'A' },
      { page: 'P-05', reading: 'Active Power', unit: 'kW' },
      { page: 'P-06', reading: 'Power Factor', unit: 'PF' },
      { page: 'P-07', reading: 'Modbus Device ID', unit: 'ID' },
      { page: 'P-08', reading: 'Current IP Address & Software Version', unit: 'IP / Ver' },
    ],
    wiringTerminals: [
      { pin: 'Terminal 1', role: 'L-out — Live wire outgoing to apartment load' },
      { pin: 'Terminal 2', role: 'N-out — Neutral wire outgoing to apartment load' },
      { pin: 'Terminal 3', role: 'L-in — Live wire incoming supply' },
      { pin: 'Terminal 4', role: 'N-in — Neutral wire incoming supply' },
    ],
    useCases: [
      {
        title: 'Tight retrofit distribution boards',
        summary:
          'At just 36mm wide (2 standard MCB modules), EM114084-01 fits cleanly inside crowded residential DB boxes without rebuilding the enclosure.',
        bullets: [
          'Standard 35mm DIN-rail snap installation with zero bulky keypad wiring into apartments.',
          'Weighs 196 grams with IP51 indoor protection for high-density multi-unit risers.',
          'Full 60A latching relay handles standard 1–2 bedroom apartments and studio loads effortlessly.',
        ],
      },
      {
        title: 'Serviced apartments & co-living spaces',
        summary:
          'Leverage existing building WiFi for fast, SIM-free telemetry and instant mobile prepaid top-ups for short-stay or annual tenants.',
        bullets: [
          'Bluetooth commissioning lets certified installers pair meters in seconds from a phone.',
          'Modbus-TCP telemetry syncs live voltage, current, active/reactive power, and remaining balance.',
          'Zero 20-digit STS token entry—credit updates over WiFi straight from the FairShare mobile app.',
        ],
      },
      {
        title: 'Smart overload self-recovery',
        summary:
          'Protects apartment wiring and sub-main breakers from sustained appliance overloads without requiring manual technician visits.',
        bullets: [
          'Configurable overcurrent threshold trips cleanly after 5 consecutive seconds of excess load.',
          'Automatically attempts safe reclosure after 3 minutes so tenants can unplug heavy appliances.',
          'Instant push & SMS alerts notify residents before low balance or overcurrent interruptions.',
        ],
      },
    ],
  },
];

export function getMeterBySlug(slug: string | undefined): MeterProduct | undefined {
  return METER_PRODUCTS.find((m) => m.slug === slug);
}

export function formatMeterPrice(priceNaira: number): string {
  return `₦${priceNaira.toLocaleString('en-NG', { maximumFractionDigits: 0 })}`;
}
