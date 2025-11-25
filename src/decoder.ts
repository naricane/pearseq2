export enum AminoacidType {
    Ala, // Alanine,
    Arg, // Arginine,
    Asn, // Asparagine,
    Asp, // Aspartate,
    Cys, // Cysteine,
    Gln, // Glutamine,
    Glu, // Glutamate,
    Gly, // Glycine,
    His, // Histidine,
    Ile, // Isoleucine,
    Leu, // Leucine,
    Lys, // Lysine,
    Met, // Methionine,
    Phe, // Phenylalanine,
    Pro, // Proline,
    Ser, // Serine,
    Thr, // Threonine,
    Trp, // Tryptophan,
    Tyr, // Tyrosine,
    Val, // Valine,
    Stop,
};

/**
 * Amino acids lookup table.
 */
export const aminoacidsTable = new Map<string, AminoacidType>([
    ['GGG', AminoacidType.Gly],
    ['GGA', AminoacidType.Gly],
    ['GGC', AminoacidType.Gly],
    ['GGU', AminoacidType.Gly],
    ['GAG', AminoacidType.Glu],
    ['GAA', AminoacidType.Glu],
    ['GAC', AminoacidType.Asp],
    ['GAU', AminoacidType.Asp],
    ['GCG', AminoacidType.Ala],
    ['GCA', AminoacidType.Ala],
    ['GCC', AminoacidType.Ala],
    ['GCU', AminoacidType.Ala],
    ['GUG', AminoacidType.Val],
    ['GUA', AminoacidType.Val],
    ['GUC', AminoacidType.Val],
    ['GUU', AminoacidType.Val],
    ['AGG', AminoacidType.Arg],
    ['AGA', AminoacidType.Arg],
    ['AGC', AminoacidType.Ser],
    ['AGU', AminoacidType.Ser],
    ['AAG', AminoacidType.Lys],
    ['AAA', AminoacidType.Lys],
    ['AAC', AminoacidType.Asn],
    ['AAU', AminoacidType.Asn],
    ['ACG', AminoacidType.Thr],
    ['ACA', AminoacidType.Thr],
    ['ACC', AminoacidType.Thr],
    ['ACU', AminoacidType.Thr],
    ['AUG', AminoacidType.Met],
    ['AUA', AminoacidType.Ile],
    ['AUC', AminoacidType.Ile],
    ['AUU', AminoacidType.Ile],
    ['CGG', AminoacidType.Arg],
    ['CGA', AminoacidType.Arg],
    ['CGC', AminoacidType.Arg],
    ['CGU', AminoacidType.Arg],
    ['CAG', AminoacidType.Gln],
    ['CAA', AminoacidType.Gln],
    ['CAC', AminoacidType.His],
    ['CAU', AminoacidType.His],
    ['CCG', AminoacidType.Pro],
    ['CCA', AminoacidType.Pro],
    ['CCC', AminoacidType.Pro],
    ['CCU', AminoacidType.Pro],
    ['CUG', AminoacidType.Leu],
    ['CUA', AminoacidType.Leu],
    ['CUC', AminoacidType.Leu],
    ['CUU', AminoacidType.Leu],
    ['UUG', AminoacidType.Leu],
    ['UUA', AminoacidType.Leu],
    ['UUC', AminoacidType.Phe],
    ['UUU', AminoacidType.Phe],
    ['UCG', AminoacidType.Ser],
    ['UCA', AminoacidType.Ser],
    ['UCC', AminoacidType.Ser],
    ['UCU', AminoacidType.Ser],
    ['UAG', AminoacidType.Stop],
    ['UAA', AminoacidType.Stop],
    ['UAC', AminoacidType.Tyr],
    ['UAU', AminoacidType.Tyr],
    ['UGG', AminoacidType.Trp],
    ['UGA', AminoacidType.Stop],
    ['UGC', AminoacidType.Cys],
    ['UGU', AminoacidType.Cys],
]);

/**
 * Amino acids strings lookup table.
 */
export const aminoacidStrings = new Map<AminoacidType, [string, string]>([
    [AminoacidType.Gly, ['G', 'Gly']],
    [AminoacidType.Glu, ['E', 'Glu']],
    [AminoacidType.Asp, ['D', 'Asp']],
    [AminoacidType.Ala, ['A', 'Ala']],
    [AminoacidType.Val, ['V', 'Val']],
    [AminoacidType.Arg, ['R', 'Arg']],
    [AminoacidType.Ser, ['S', 'Ser']],
    [AminoacidType.Lys, ['K', 'Lys']],
    [AminoacidType.Asn, ['N', 'Asn']],
    [AminoacidType.Thr, ['T', 'Thr']],
    [AminoacidType.Met, ['M', 'Met']],
    [AminoacidType.Ile, ['I', 'Ile']],
    [AminoacidType.Gln, ['Q', 'Gln']],
    [AminoacidType.His, ['H', 'His']],
    [AminoacidType.Pro, ['P', 'Pro']],
    [AminoacidType.Leu, ['L', 'Leu']],
    [AminoacidType.Phe, ['F', 'Phe']],
    [AminoacidType.Stop, ['-', 'Stop']],
    [AminoacidType.Tyr, ['Y', 'Tyr']],
    [AminoacidType.Trp, ['W', 'Trp']],
    [AminoacidType.Cys, ['C', 'Cys']],
]);

/**
 * @param sequence string that contains RNA or DNA sequence.
 * @param start position from where to start decoding (default 0).
 * @returns Array with amino acids.
 */
export function rnaToAminoacids(sequence: string, start: number = 0) {
    if (sequence.length < 3) {
        throw new Error('Invalid sequence');
    }

    let aminoacids = new Array<AminoacidType>;
    sequence = sequence.toUpperCase().replaceAll('T', 'U');

    for (let i = start; i < sequence.length; i += 3) {
        const codon = sequence.substring(i, i + 3);

        if (codon.length < 3) {
            continue;
        }

        const aminoacid = aminoacidsTable.get(codon);

        if (aminoacid !== undefined) {
            aminoacids.push(aminoacid);
        }
        else {
            throw new Error(`Invalid codon ${codon} at ${i} position`);
        }

    }
    return aminoacids;
}
