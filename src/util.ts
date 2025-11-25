import { AminoacidType, aminoacidStrings } from './decoder';

export enum FrameFormat {
    Singles = 0, Triples = 1,
};

/**
 * @param sequence of amino acids.
 * @param format in which amino acids are displayed.
 * @returns string of amino acids.
 */

export function aminoacidsToString(aminoacids: Array<AminoacidType>, format: FrameFormat) {
    let sequence = '';

    for (let i = 0; i < aminoacids.length; i++) {
        sequence += aminoacidStrings.get(aminoacids[i])![format] + ' ';
    }

    return sequence;
}
