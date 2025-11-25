import { AminoacidType } from '../decoder';
import './Frame.css'
import { aminoacidsToString, type FrameFormat } from '../util';

function renderProtein(aminoacids: Array<AminoacidType>, start: number, end: number, format: FrameFormat) {
    return (
        <span className='protein'>
            <span className='first-aminoacid'>
                {aminoacidsToString(aminoacids.slice(start, start + 1), format)}
            </span>
            {aminoacidsToString(aminoacids.slice(start + 1, end), format)}
        </span>
    );
};

function sliceToString(aminoacids: Array<AminoacidType>, start: number, end: number, format: FrameFormat) {
    return aminoacidsToString(aminoacids.slice(start, end), format);
}

function findNextProtein(aminoacids: Array<AminoacidType>, current: number) {
    const start = aminoacids.indexOf(AminoacidType.Met, current);
    const end = aminoacids.indexOf(AminoacidType.Stop, start);
    return { start, end };
};

function printAminoacids(aminoacids: Array<AminoacidType>, format: FrameFormat, onlyProteins: boolean) {
    if (onlyProteins) {
        let chunks = [];

        for (let current = 0; current < aminoacids.length;) {
            const {start, end} = findNextProtein(aminoacids, current);

            if (start !== -1 && end !== -1) {
                if (end - start > 1) {
                    chunks.push(
                        renderProtein(aminoacids, start, end, format)
                    );
                    chunks.push(
                        <>                        
                        <br/>
                        <br/>
                        </>
                    )
                }

                current = end;
            }
            else {
                current = aminoacids.length;
            }

        }

        if (chunks.length > 0) {
            // Remove last breakline.
            chunks.pop();
            return chunks;
        }
        else {
            return <>Not found</>;
        }
    }
    else {
        let chunks = [];
        
        for (let current = 0; current < aminoacids.length;) {
            let {start, end} = findNextProtein(aminoacids, current);

            if (start != -1 && end != -1) {
                if (end - start > 1) {
                    chunks.push(
                        sliceToString(aminoacids, current, start, format)
                    );
                    chunks.push(
                        renderProtein(aminoacids, start, end, format)
                    );
                }
                else {
                    end = aminoacids.indexOf(AminoacidType.Met, end);
                    chunks.push(
                        sliceToString(aminoacids, current, end, format)
                    );
                }

                current = end;
            }
            else {
                chunks.push(
                    sliceToString(aminoacids, current, aminoacids.length, format)
                );
                current = aminoacids.length;
            }
        }
        
        return chunks;
    }
}

interface frameProps {
    /** Value indicating frame index (displayed in header). */
    index: string,
    /** Array of aminoacids which are going to be displayed. */
    aminoacids: Array<AminoacidType>,
    /** Amino acids format. */
    format: FrameFormat,
    /** Boolean indicating whether the frame should display only proteins or not. */
    onlyProteins: boolean,
};

/**
 * Component holding formatted aminoacids inside with highlited proteins.
 */
export default function Frame(props: frameProps) {
    return (
        <div className='frame'>
            <>
            <h1>Frame {props.index}</h1>
            {props.aminoacids.length > 0 ? (
                <p>{printAminoacids(props.aminoacids, props.format, props.onlyProteins)}</p>
            ) : (
                <p>No data</p>
            )}
            </>
        </div>
    );
}

