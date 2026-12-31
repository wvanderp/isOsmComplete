import { countGasStations, countPharmacies, gasStationSource, pharmacySource } from './italyData';
import appendCountry, { appendThanks } from '../../utils/appendData';
import taginfoServers from '../../utils/tagInfoServers';
import taginfoComparisons from '../../utils/taginfoComparisons';

const taginfoServer = taginfoServers.IT;

export default appendCountry(
    'IT',
    [
        appendThanks(
            async () => taginfoComparisons(
                'Gas stations in Italy 🇮🇹',
                'amenity',
                'fuel',
                await countGasStations(),
                gasStationSource,
                'Italy has {{expected}} gas stations according to government data. Time to fuel up OSM with complete coverage! ⛽',
                ['🚗'],
                '2026-12-31',
                taginfoServer
            )(),
            'Thanks to [@ivanbranco](https://github.com/ivanbranco) for providing the data from the Italian Ministry of Business and Made in Italy!'
        ),
        appendThanks(
            async () => taginfoComparisons(
                'Pharmacies in Italy 🇮🇹',
                'amenity',
                'pharmacy',
                await countPharmacies(),
                pharmacySource,
                'Italy has {{expected}} pharmacies according to government health data. Is OSM dispensing enough coverage? 💊',
                ['🏥'],
                '2026-12-31',
                taginfoServer
            )(),
            'Thanks to the Italian Ministry of Health for providing the pharmacy data via [dati.salute.gov.it](https://www.dati.salute.gov.it/it/dataset/farmacie/)!'
        )
    ]
);
