type Pitch = {
    name: string;
    frequency: number;
};
export type Octave = {
    octave: number;
    pitches: Pitch[];
};

export type Octaves = Map<number, Map<string, number>>;
const basePitches: Pitch[] = [
    { name: 'C', frequency: 32.7 },
    { name: 'Db', frequency: 34.65 },
    { name: 'D', frequency: 36.71 },
    { name: 'Eb', frequency: 38.89 },
    { name: 'E', frequency: 41.2 },
    { name: 'F', frequency: 43.65 },
    { name: 'Gb', frequency: 46.25 },
    { name: 'G', frequency: 49 },
    { name: 'Ab', frequency: 51.91 },
    { name: 'A', frequency: 55 },
    { name: 'Bb', frequency: 58.27 },
    { name: 'B', frequency: 61.74 },
];

export const buildPitches = () => {
    const result: Octaves = new Map<number, Map<string, number>>();
    for (let i = 1; i <= 8; i++) {
        const currentOctave = new Map<string, number>();
        for (const pitch of basePitches) {
            const freq = pitch.frequency * Math.pow(2, i - 1);
            // Each octave is double the pitch of the previous one.
            // For example, A1 = 55, A2 = 110, A3 = 220, A4 = 440
            currentOctave.set(pitch.name, i == 1 ? pitch.frequency : freq);
        }
        result.set(i, currentOctave);
    }
    return result;
};

export const getPercentage = (pitch: number): number => {
    const min = 20;
    const max = 8000;
    console.log(pitch);
    const totalLength = max - min;
    // Subtract min to account for min not being 0;
    const adjustedPitch = pitch - min;
    /*
     * total      pitch
     * ____  =  ______
     *
     * 100         x
     *
     *
     * x = (100*pitch)/total
     *
     */

    return Math.round((100 * adjustedPitch) / totalLength);
};
export const setPitch = (percentage: number) => {
    const min = 20;
    const max = 8000;
    const decimal = percentage / 100;
    return Math.round((max - min) * decimal + 20);
};
