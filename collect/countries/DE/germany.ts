import appendCountry from '../../utils/appendData';
import { brandWikidata } from '../../utils/osmTags';
import taginfoServers from '../../utils/tagInfoServers';
import taginfoComparisons from '../../utils/taginfoComparisons';

const taginfoServer = taginfoServers.DE;

export default appendCountry(
    'DE',
    [
        taginfoComparisons(
            'REWE',
            brandWikidata,
            'Q16968817',
            3800, // rounded by REWE Group
            'https://www.rewe-group.com/content/uploads/2026/09/Digitale-Expansionsbroschuer-2026.pdf?t=2026091409',
            'Are all the REWE stores in OSM?',
            ['🛒'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisons(
            'PENNY',
            brandWikidata,
            'Q284688',
            2122,
            'https://www.rewe-group.com/content/uploads/2026/05/RZF-Finanzbericht-31.12.2025_final_DE.pdf',
            'Are all the PENNY stores in OSM?',
            ['🛒'],
            '2026-12-31',
            taginfoServer
        )
    ]
);
