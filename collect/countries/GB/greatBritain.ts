import appendCountry from '../../utils/appendData';
import { brandWikidata, operatorWikidata } from '../../utils/osmTags';
import taginfoServers from '../../utils/tagInfoServers';
import taginfoComparisons, { taginfoComparisonMultipleTags } from '../../utils/taginfoComparisons';
import london from './London';

const taginfoServer = taginfoServers.GB;

export default appendCountry(
    'GB',
    [
        taginfoComparisons(
            'Pubs in the UK',
            'amenity',
            'pub',
            44650,
            'https://www.beerandpub.com/news-research/data-statistics/', // see the `UK pub numbers` chart, 2025
            'Are all the locations for Britain\'s favorite pastime in OSM?',
            ['🍺', '🛒'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisons(
            'Royal Mail post boxes',
            brandWikidata,
            'Q638098',
            115000,
            'https://personal.help.royalmail.com/app/answers/detail/a_id/135/~/royal-mails-postbox-network---your-questions-answered',
            'If you have the sudden urge to send a letter, you can find one of the {{expected}} Royal Mail post boxes in the UK. Some of them are in OSM too.',
            ['📮'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisonMultipleTags(
            'Tesco',
            brandWikidata,
            [
                'Q487494',
                'Q98456772',
                'Q25172225'
            ],
            // 814 large stores + 2164 convenience stores, excluding One Stop (29 August 2026)
            814 + 2164,
            // see appendix 4 of the document
            'https://www.tescoplc.com/media/e3xd5ufr/tesco-plc-interim-results-statement-hy27.pdf',
            'Are all the Tesco stores in OSM?',
            ['🛒'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisons(
            'National Car Parks',
            operatorWikidata,
            'Q6971273',
            145, // portfolio after the buyout from administration in October 2026; NCP no longer publishes a count
            'https://www.placemidlands.co.uk/martin-property-group-buys-ncp-out-of-administration/',
            'NCP claims to sprinkle "beautiful" parking spots all over Britain. Fancy using OSM to uncover the one they deem closest to your majestic presence?',
            ['🚗'],
            '2026-12-31',
            taginfoServer
        ),

        ...london
    ]
);
