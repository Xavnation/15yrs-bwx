export enum MessageStyle {
  FUNNY = 'Engraçada',
  SENTIMENTAL = 'Emocionante',
  SHORT = 'Curta e Direta',
  POETIC = 'Poética'
}

export interface RsvpData {
  name: string;
  guests: number;
  message: string;
  attending: boolean;
}

export interface PartyDetails {
  hostName: string;
  age: number;
  date: string;
  time: string;
  location: string;
  address: string;
}