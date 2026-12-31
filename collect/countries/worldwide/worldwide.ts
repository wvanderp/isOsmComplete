import appendCountry from '../../utils/appendData';
import { brandWikidata } from '../../utils/osmTags';
import { overpassComparisonMultiple, overpassComparisonRaw } from '../../utils/overpassComparisons';
import taginfoComparisons, { taginfoComparisonKeyOnly, taginfoComparisonMultipleTags } from '../../utils/taginfoComparisons';
import openBenches from './OpenBenches';

export default appendCountry(
    'Worldwide',
    [
        taginfoComparisonKeyOnly(
            'Match Google on building',
            'building',
            1600000000 + 1800000000, // 1.6B from the google i/o 2022 keynote, plus 1.8B from google open buildings dataset
            'https://sites.research.google/gr/open-buildings/',
            'Google just casually dropped a dataset of 1.8 billion building footprints in the global south. This might be in addition to the 1.6 billion building footprints they already had in 2022. So can osm ever catch up to Google on mapping buildings?',
            ['🏠'],
            '2026-05-25'
        ),
        overpassComparisonMultiple(
            'Stolpersteine',
            [['memorial:type', 'stolperstein'], ['memorial', 'stolperstein']],
            'or',
            116000,
            'https://www.stolpersteine.eu/en/information/facts-and-figures',
            'Stolpersteine are monuments to the victims of World War Two. They should be in OSM.',
            [],
            '2026-12-31'
        ),
        overpassComparisonMultiple(
            'IKEA stores',
            [[brandWikidata, 'Q54078'], ['shop', 'furniture']],
            'and',
            526,
            'https://www.ikea.com/global/en/our-business/how-we-work/',
            'IKEA is a furniture store. They have {{expected}} stores in 64 countries. Are they all in OSM?',
            ['🛒'],
            '2026-12-31'
        ),
        taginfoComparisons(
            '7-Eleven stores',
            brandWikidata,
            'Q259340',
            87829,
            'https://www.7andi.com/en/ir/file/library/ks/pdf/2026_1106kse_01.pdf', // https://www.7andi.com/en/ir/library/ and then the latest presentation (August 2026)
            'A 7-Eleven is always nearby because there are {{expected}} of them in 18 countries. Is your closest 7-Eleven in OSM?',
            ['🛒', '🍔'],
            '2026-12-31'
        ),
        taginfoComparisons(
            'Subway stores',
            brandWikidata,
            'Q244457',
            35000,
            'https://newsroom.subway.com/', // "more than 35,000 restaurants" in the About section
            'Subway and McDonald\'s are the two largest fast-food chains in the world. Who has more stores?',
            ['🍔', '🛒'],
            '2026-12-31'
        ),
        taginfoComparisons(
            'Starbucks',
            brandWikidata,
            'Q37158',
            41607,
            'https://www.sec.gov/Archives/edgar/data/0000829224/000082922426000154/sbux-09272026xearningsrele.htm', // https://investor.starbucks.com
            'Starbucks seems to be everywhere. But can you find them all in OSM?',
            ['🛒', '🍔'],
            '2026-12-31'
        ),
        taginfoComparisonMultipleTags(
            'McDonald\'s',
            brandWikidata,
            ['Q38076', 'Q12061542'],
            46554,
            'https://www.sec.gov/Archives/edgar/data/63908/000006390826000083/mcd-20260930.htm', // https://corporate.mcdonalds.com/corpmcd/investors/financial-information.html
            'McDonald\'s is the largest fast-food chain in the world. Their corporate website says that the company has {{expected}} stores in the world. Are they all in OSM?',
            ['🍔', '🛒'],
            '2026-12-31'
        ),
        taginfoComparisons(
            'KFC',
            brandWikidata,
            'Q524757',
            35421,
            'https://www.sec.gov/Archives/edgar/data/0001041061/000104106126000195/a8kex9919302026.htm', // from https://investors.yum.com/news-events/financial-releases/
            'KFC expanded out of Kentucky in 1964. They now have {{expected}} stores in 135 countries. Are they all in OSM?',
            ['🍔', '🛒'],
            '2026-12-31'
        ),
        taginfoComparisons(
            'Taco Bell',
            brandWikidata,
            'Q752941',
            9102,
            'https://www.sec.gov/Archives/edgar/data/0001041061/000104106126000195/a8kex9919302026.htm', // from https://investors.yum.com/news-events/financial-releases/
            'Taco Bell is a fast-food chain. They have {{expected}} stores in 30 countries. Are they all in OSM?',
            ['🍔', '🛒'],
            '2026-12-31'
        ),
        taginfoComparisons(
            'Pizza Hut',
            brandWikidata,
            'Q191615',
            19985,
            'https://www.sec.gov/Archives/edgar/data/0001041061/000104106126000149/a8kex9917302026.htm', // Q2 2026, the last count before Yum! sold Pizza Hut in August and September 2026
            'Pizza Hut is a fast-food chain. They have {{expected}} stores in 100 countries. Are they all in OSM?',
            ['🍔', '🛒'],
            '2026-12-31'
        ),
        taginfoComparisons(
            'Burger King',
            brandWikidata,
            'Q177054',
            20030,
            'https://www.sec.gov/Archives/edgar/data/1618756/000161875626000056/qsr-20260930.htm', // https://www.rbi.com/English/investors/annual-reports/default.aspx
            'Burger King is a fast-food chain. They have {{expected}} stores in 100 countries. Are they all in OSM?',
            ['🍔', '🛒'],
            '2026-12-31'
        ),
        overpassComparisonMultiple(
            'Tesla superchargers',
            [['amenity', 'charging_station'], ['brand:wikidata', 'Q478214']],
            'and',
            8904,
            'https://assets-ir.tesla.com/tesla-contents/IR/TSLA-Q3-2026-Update.pdf', // https://ir.tesla.com/#quarterly-disclosure (search for `Supercharger stations`)
            'When you want to charge your Tesla but the middle screen is dead and you don\'t have the app, you can find a supercharger in OSM. Or can you?',
            ['🔋', '🚗'],
            '2026-12-31'
        ),
        taginfoComparisons(
            'Data centers',
            'telecom',
            'data_center',
            11700,
            'https://brightlio.com/data-center-stats/', // https://www.statista.com/statistics/1228433/data-centers-worldwide-by-country/ has a similar number
            'Data centers are the backbone of the internet. There are {{expected}} of them in the world. Are they all in OSM?',
            ['🌐'],
            '2026-12-31'
        ),
        taginfoComparisons(
            'UNESCO World Heritage Sites',
            'heritage:operator',
            'whc',
            1273,
            'https://whc.unesco.org/en/list/',
            'UNESCO World Heritage Sites are places of special cultural or physical significance. They have marked {{expected}} of them. Can you find them all in OSM?',
            ['🌳', '🏛️'],
            '2026-12-31'
        ),
        overpassComparisonRaw(
            'US Overseas Military Bases',
            `
                [out:json][timeout:180];
                (
                    nwr["landuse"="military"]["operator"~"^(United States|US)"];
                    nwr["military"]["operator"~"^(United States|US)"];
                )->.all_bases;
        
                area["ISO3166-1"="US"]->.us;
        
                (
                    node.all_bases(area.us);
                    way.all_bases(area.us);
                    relation.all_bases(area.us);
                )->.bases_in_us;
        
                ( .all_bases; - .bases_in_us; );
        
                out count;
                `,
            750,
            'https://quincyinst.org/research/drawdown-improving-u-s-and-global-security-through-military-base-closures-abroad/#executive-summary',
            'The US provides freedom anywhere in the world. Let\'s make a map of all {{expected}} locations where freedom can be received.',
            ['🪖'],
            '2025-01-25'
        ),
        overpassComparisonRaw(
            'UN Member States',
            `
                [out:json][timeout:180];
                relation["boundary"="administrative"]["admin_level"="2"];
                out count;
                `,
            193,
            'https://www.un.org/en/about-us/member-states',
            'The UN says there are {{expected}} countries in the world. How many has OSM bothered to draw a border around?',
            ['🌍'],
            '2026-12-31'
        ),
        openBenches
    ]
);
