import axios from 'axios';
import { parse } from 'csv-parse';
import { Readable } from 'node:stream';

const chargingPointsUrl = 'https://www.data.gouv.fr/api/1/datasets/r/eb76d20a-8501-400e-b336-d85724de5435';

/**
 * Counts the charging stations in the consolidated IRVE dataset.
 *
 * The dataset has one row per charging point, while OSM maps stations, so rows are grouped by
 * station identifier. The file is over 100 MB, so it is streamed instead of loaded into memory.
 */
export async function countChargingStations(): Promise<number> {
    const { data } = await axios.get<Readable>(chargingPointsUrl, { responseType: 'stream' });
    const parser = parse({ bom: true, columns: true });
    data.on('error', (error) => parser.destroy(error));

    const stations = new Set<string>();
    for await (const row of data.pipe(parser) as AsyncIterable<Record<string, string>>) {
        const station = row.id_station_itinerance;
        if (station === undefined) {
            throw new Error('The charging station dataset has no id_station_itinerance column');
        }
        if (station !== '') {
            stations.add(station);
        }
    }

    if (stations.size === 0) {
        throw new Error('The charging station dataset is empty');
    }

    return stations.size;
}
