
export interface LogEntry {
  id: string;
  type: 'info' | 'error' | 'success' | 'warning' | 'input' | 'alert' | 'system';
  message: string;
  timestamp: string;
}

export enum CommandAction {
  HELP = 'help',
  CLEAR = 'clear',
  SCAN = 'scan',
  STATUS = 'status',
  BREACH = 'breach',
  WHOAMI = 'whoami',
  AI = 'ai',
  PROXY = 'proxy',
  DISCONNECT = 'disconnect',
  MISSIONS = 'missions',
  EXTRACT = 'extract',
  DECRYPT = 'decrypt',
  LOCATE = 'locate',
  GHOST = 'ghost',
  CD = 'cd',
  BIO = 'bio',
  UPLINK = 'uplink',
  FACE = 'face',
  EARTH = 'earth',
  STREAM = 'stream',
  SNIFF = 'sniff',
  CRACK = 'crack',
  EXPLOIT = 'exploit'
}

export type ViewType = 
  | 'DASHBOARD' 
  | 'NETWORK' 
  | 'FILES' 
  | 'MISSIONS' 
  | 'SETTINGS' 
  | 'BIOMETRICS' 
  | 'SIGNAL' 
  | 'FACE_ID' 
  | 'EARTH_SCAN' 
  | 'DATA_TRANSFER'
  | 'EARTH_3D'
  | 'SKELETON_SCAN' 
  | 'PACKET_SNIFFER'
  | 'CRYPT_CRACKER' 
  | 'SYSTEM_OVERRIDE'
  | 'RETRO_BREAKER'
  | 'PERSONAL_INTEL'
  | 'RADAR_INTERCEPT'
  | 'GLOBAL_MONITOR'
  | 'TACTICAL_CORE'
  | 'BIO_SCAN'
  | 'DNA_SEQUENCER'
  | 'HACKER_OS'
  | 'CHATBOT'
  | 'MEDICAL_CORE'
  | 'IP_INTERCEPTOR'
  | 'AUTO_TERMINAL'
  | 'RADAR_HUB'
  | 'WORLD_TRACKER'
  | 'TACTICAL_MAP'
  | 'EXPLOIT_KIT';

export interface Mission {
  id: string;
  title: string;
  description: string;
  status: 'locked' | 'active' | 'completed';
  requirement?: string;
}

export interface FileData {
  id: string;
  name: string;
  size: string;
  type: 'archive' | 'log' | 'key' | 'executable';
  date: string;
}
