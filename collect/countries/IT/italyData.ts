import axios from 'axios';
import { parse } from 'csv-parse/sync';

export const gasStationSource = 'https://www.mimit.gov.it/images/exportCSV/anagrafica_impianti_attivi.csv';

export const pharmacySource = 'https://www.dati.salute.gov.it/it/dataset/farmacie/';

type CsvRow = Record<string, string>;

type CsvOptions = {
    fromLine?: number;
    delimiter?: string;
    /** Set to false for files that use quotes as ordinary characters. */
    quote?: '"' | false;
    /** Accept rows with extra fields, for files that do not escape delimiters inside a field. */
    allowExtraFields?: boolean;
    include?: (row: CsvRow) => boolean;
};

export async function countCsvRows(
    url: string,
    { fromLine = 1, delimiter = ';', quote = '"', allowExtraFields = false, include = () => true }: CsvOptions = {}
): Promise<number> {
    const { data } = await axios.get<string>(url);
    const rows = parse(data, {
        delimiter,
        quote,
        relax_column_count_more: allowExtraFields,
        columns: true,
        bom: true,
        skip_empty_lines: true,
        from_line: fromLine
    }) as CsvRow[];

    return rows.filter((row) => include(row)).length;
}

/** The fuel CSV is pipe-separated without any quoting or escaping, and starts with a refresh timestamp before its header. */
export function countGasStations(): Promise<number> {
    return countCsvRows(gasStationSource, { fromLine: 2, delimiter: '|', quote: false, allowExtraFields: true });
}

function validityDate(value: string): string {
    const [day, month, year] = value.split('/');
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(value)) {
        throw new Error(`Invalid pharmacy validity date: ${value}`);
    }
    return `${year}-${month}-${day}`;
}

export async function countPharmacies(today?: string): Promise<number> {
    const now = new Date();
    const collectionDate = today ?? now.toISOString().slice(0, 10);
    const { data } = await axios.get<string>(pharmacySource);
    const download = /href=["']([^"']*\/FRM_FARMA_5_\d{8}\.csv)["']/i.exec(data)?.[1];
    if (!download) {
        throw new Error('Could not find the pharmacy CSV download on the Ministry of Health dataset page');
    }

    const downloadUrl = new URL(download, pharmacySource);
    return countCsvRows(downloadUrl.href, {
        include(row) {
            const start = validityDate(row.data_inizio_validita);
            const end = row.data_fine_validita;
            return start <= collectionDate && (end === '-' || validityDate(end) >= collectionDate);
        }
    });
}
