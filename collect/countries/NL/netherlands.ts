import appendCountry from '../../utils/appendData';
import { brandWikidata } from '../../utils/osmTags';
import taginfoServers from '../../utils/tagInfoServers';
import taginfoComparisons, { taginfoComparisonMultipleKeyValuePairs, taginfoComparisonMultipleTags } from '../../utils/taginfoComparisons';
import dutchJudicialSystem from './dutchJudicialSystem';
import geldmaat from './geldmaat';

const taginfoServer = taginfoServers.NL;
const taginfoServerEuropa = taginfoServers.EU;

export default appendCountry(
    'NL',
    [
        taginfoComparisons(
            'Car chargers',
            'amenity',
            'charging_station',
            // normal + fast
            234151 + 7274,
            'https://duurzamemobiliteit.databank.nl/mosaic/nl-nl/elektrisch-vervoer/laad--en-tankinfrastructuur-in-nederland',
            'Electric car charging stations will be more important than ever. The Netherlands has {{expected}} car chargers. Are they all in OSM?',
            ['🔋', '🚗'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisonMultipleTags(
            'Hospitals',
            'amenity',
            ['hospital', 'clinic'],
            293 + 588, // hospitals + clinics
            'https://www.zorgkaartnederland.nl/ziekenhuis', // and https://www.zorgkaartnederland.nl/overige-kliniek
            'The Netherlands has {{expected}} hospitals and clinics. Are they all in OSM?',
            ['🏥'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisons(
            'Wind turbines',
            'generator:source',
            'wind',
            2511 + 670, // land + sea, end of 2025
            'https://opendata.cbs.nl/statline/#/CBS/nl/dataset/82610NED/table',
            'Wind energy is the new hotness. But how hot is the current wind turbine coverage in OSM?',
            ['⚡'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisons(
            'Traffic enforcement camera',
            'highway',
            'speed_camera',
            1019,
            'https://www.cjib.nl/sites/default/files/2025-01/Instroom%20wahv%20per%20flitspaal%20per%20provincie_2024.pdf',
            'Getting a ticket is really annoying! Maybe OSM can help you obey the law extremely locally.',
            ['🚗', '👀'],
            '2025-01-05',
            taginfoServer
        ),
        taginfoComparisonMultipleTags(
            "Albert Heijn's",
            brandWikidata,
            ['Q1653985', 'Q78163765'],
            1288,
            'https://media.aholddelhaize.com/media/um1hqw4v/annual-report-2025.pdf',
            'Albert Heijn is the biggest supermarket chain in the Netherlands. Are they all in OSM?',
            ['🛒'],
            '2026-12-31',
            // use the Europe server because Albert Heijn is also in Belgium
            taginfoServerEuropa
        ),
        taginfoComparisons(
            'Gall & Gall',
            brandWikidata,
            'Q13639185',
            629,
            'https://media.aholddelhaize.com/media/um1hqw4v/annual-report-2025.pdf',
            'Gall & Gall is a liquor store chain in the Netherlands. Are they all in OSM?',
            ['🛒'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisons(
            'Etos',
            brandWikidata,
            'Q2609459',
            506,
            'https://media.aholddelhaize.com/media/um1hqw4v/annual-report-2025.pdf',
            'Etos is a drugstore chain in the Netherlands. Are they all in OSM?',
            ['🛒'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisons(
            'Civil defense siren',
            'emergency',
            'siren',
            4278,
            'https://www.brandweer.nl/onderwerpen/sirenes/', // an other source could be: https://luchtalarmen.nl/info
            'At this critical point in time, civil defense sirens are facing extinction in The Netherlands, they deserve to be mapped.',
            ['🚒'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisons(
            'Mailboxes in the Netherlands',
            'operator:wikidata',
            'Q5921598',
            9791,
            'https://public.tableau.com/views/Post-enpakketmonitor/KWALITEITUPD', // dashboard of the regulator ACM, linked from https://www.acm.nl/nl/publicaties/omzet-pakketmarkt-stijgt-omzet-postmarkt-stabiel
            'Mailboxes are big and orange in the Netherlands. The prefect color for spotting them in OSM!',
            ['📮'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisons(
            'Surveillance cameras in the Netherlands',
            'surveillance:type',
            'camera',
            338751,
            'https://www.tweedekamer.nl/kamerstukken/brieven_regering/detail?id=2024D47535&did=2024D47535',
            'Is the Netherlands turning into a surveillance state? Let\'s make sure that we know if it does!',
            ['👀'],
            '2026-05-25',
            taginfoServer
        ),
        taginfoComparisonMultipleKeyValuePairs(
            'Hydrogen refueling stations',
            [
                ['fuel:h35', 'yes'],
                ['fuel:h50', 'yes'],
                ['fuel:h70', 'yes'],
                ['fuel:LH2', 'no']
            ],
            25, // 2024, the latest year in the source
            'https://duurzamemobiliteit.databank.nl/mosaic/nl-nl/elektrisch-vervoer/laad--en-tankinfrastructuur-in-nederland',
            'Running out of gas is never fun. Especially when that gas is hydrogen. So let\'s make sure that the precious few hydrogen refueling stations are in OSM!',
            ['🚗'],
            '2026-12-31',
            taginfoServer
        ),
        // from other files
        geldmaat,
        ...dutchJudicialSystem
    ]
);
