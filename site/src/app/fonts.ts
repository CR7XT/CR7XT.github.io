import { Anek_Devanagari, Anek_Gujarati, Anton, Covered_By_Your_Grace, Inter, Space_Grotesk } from 'next/font/google';

const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--f-punch' });
const space = Space_Grotesk({ subsets: ['latin'], variable: '--f-head' });
const inter = Inter({ subsets: ['latin'], variable: '--f-body' });
const hand = Covered_By_Your_Grace({ weight: '400', subsets: ['latin'], variable: '--f-hand', preload: false });
const gu = Anek_Gujarati({ subsets: ['gujarati'], axes: ['wdth'], variable: '--f-gu', preload: false });
const hi = Anek_Devanagari({ subsets: ['devanagari'], axes: ['wdth'], variable: '--f-hi', preload: false });
export const fonts = [anton, space, inter, hand, gu, hi].map((f) => f.variable).join(' ');
