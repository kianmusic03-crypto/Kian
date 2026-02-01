
export enum GearType {
  STRAT = 'Stratocaster',
  LES_PAUL = 'Les Paul',
  TELE = 'Telecaster',
  SG = 'SG',
  OFFSET = 'Offset',
  HOLLOW = 'Hollow Body'
}

export enum PickupType {
  ACTIVE = 'Active',
  P90 = 'P90',
  HUMBUCKER = 'Humbucker',
  SINGLE_COIL = 'Single Coil'
}

export enum OutputType {
  REAL_AMP = 'Amplifier',
  INTERFACE = 'Audio Interface (Plugin)',
  PROCESSOR = 'Processor (Pedal / Multi-FX)'
}

export interface ToneAnalysisResult {
  advice: string;
  missingPedals: string[];
  artistBio: string;
  ampSettings: {
    model: string;
    gain: number;
    bass: number;
    mid: number;
    treble: number;
    presence: number;
    reverb: number;
    description: string;
  };
  pedalChain: {
    name: string;
    type: string;
    isActive: boolean;
    reason: string;
    settings: { [key: string]: string | number };
    color: string;
  }[];
  guitarSetup: {
    pickupPosition: string;
    volume: number;
    tone: number;
    explanation: string;
  };
}

export interface StudioState {
  step: number;
  gear: {
    body: GearType;
    pickups: PickupType;
    outputType: OutputType;
    outputModel: string;
    otherModelDescription: string;
  };
  ownedPedals: string[];
  target: {
    url: string;
    artist: string;
    song: string;
    section: 'Riff' | 'Solo' | 'Intro' | 'Time';
    timeRange: [number, number];
    duration: number;
  };
  analysis: ToneAnalysisResult | null;
}
