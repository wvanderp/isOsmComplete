import axios from 'axios';
import { Readable } from 'node:stream';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { countChargingStations } from '../../../../collect/countries/FR/chargingStations';

vi.mock('axios');
const get = vi.mocked(axios.get);
afterEach(() => vi.resetAllMocks());

describe('French charging stations', () => {
    it('counts stations instead of charging points', async () => {
        get.mockResolvedValue({ data: Readable.from([
            '\u{FEFF}id_station_itinerance,id_pdc_itinerance\nFRA,FRA1\nFR',
            'A,FRA2\nFRB,FRB1\n,FRC1\n'
        ]) });
        expect(await countChargingStations()).toBe(2);
    });

    it('rejects a dataset without station identifiers', async () => {
        get.mockResolvedValue({ data: Readable.from(['id\n1\n']) });
        await expect(countChargingStations()).rejects.toThrow('id_station_itinerance');
    });

    it('rejects when the download breaks off', async () => {
        get.mockResolvedValue({ data: Readable.from((async function* download() {
            yield 'id_station_itinerance\nFRA\n';
            throw new Error('connection lost');
        })()) });
        await expect(countChargingStations()).rejects.toThrow('connection lost');
    });
});
