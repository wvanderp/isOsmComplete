import appendCountry from '../../utils/appendData';
import { brandWikidata, healthcare, pharmacy } from '../../utils/osmTags';
import taginfoServers from '../../utils/tagInfoServers';
import taginfoComparisons, { taginfoComparisonKeyOnly, taginfoComparisonMultipleTags } from '../../utils/taginfoComparisons';
import sanFrancisco from './sanFrancisco';

const taginfoServer = taginfoServers.US;

export default appendCountry(
    'US',
    [
        taginfoComparisonKeyOnly(
            'FAA tags ✈️',
            'faa',
            19307, // US facilities in the APT_BASE table, 24 December 2026 cycle
            'https://www.faa.gov/air_traffic/flight_info/aeronav/aero_data/NASR_Subscription/',
            'Do all the airports in the US have an FAA tag?',
            ['✈️'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisons(
            'Walmart',
            brandWikidata,
            'Q483551',
            4608, // only in the US
            'https://corporate.walmart.com/about/location-facts',
            'Walmart is the largest company in the world by revenue. Are all the Walmart stores in the US tagged?',
            ['🛒'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisons(
            'Sam\'s club',
            brandWikidata,
            'Q1972120',
            603, // only in the US
            'https://corporate.walmart.com/about/location-facts',
            'Sam\'s Club is a membership-only retail warehouse club. Are all of Sam\'s Clubhouses in the US tagged?',
            ['🛒'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisons(
            'Dollar General',
            brandWikidata,
            'Q145168', // DG Market, DGX not in Wikidata
            21220, // combining Dollar General, DG Market, DGX and pOpshelf
            'https://www.sec.gov/Archives/edgar/data/29534/000110465926134075/tm2630604d1_ex99.htm',
            'This general store, also known as DG Market, DGX, and pOpshelf, sells everything for $1. How much money would we have if we got a dollar for every Dollar General store on the map?',
            ['🛒'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisonMultipleTags(
            'Dollar Tree & Family Dollar',
            brandWikidata,
            ['Q5289230', 'Q5433101'],
            // Dollar Tree (October 2026) + Family Dollar, which was sold in 2025 and is counted from its store locator:
            // https://www.aol.ca/articles/family-dollar-basically-gone-heres-103000000.html
            9511 + 7061,
            // https://corporate.dollartree.com/investors/financial-information/annual-reports-proxies
            'https://corporate.dollartree.com/_assets/_ae74690d91902e7e7b10313fa24e2142/dollartreeinfo/news/2026-11-24_Dollar_Tree_Inc_Reports_Third_Quarter_313.pdf',
            'Dollar Trees pop out of the ground like... trees. Its sister, Family Dollar, can be compared to rabbits. But are these Family Dollar & Dollar Trees documented?',
            ['🛒'],
            '2026-12-31'
            // using the worldwide taginfo server because they are located in us and canada
        ),
        taginfoComparisons(
            'CVS',
            brandWikidata,
            'Q2078880',
            9000, // rounded by CVS
            // from https://investors.cvshealth.com/investors/financial-information/sec-filings/default.aspx (search for `retail locations`)
            'https://s206.q4cdn.com/752775519/files/content_files/Q3-2026-Form-10-Q.pdf',
            'Having a pharmacy in every corner of the US is a great thing. Does every corner of OSM have a CVS pharmacy?',
            ['🛒', '🏥'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisons(
            'Walgreens',
            brandWikidata,
            'Q1591889',
            8000, // rounded; Walgreens is private since 2025 and no longer publishes store counts
            'https://drugstorenews.com/walgreens-reportedly-closing-fewer-stores-planned',
            'Walgreens is the second largest pharmacy store chain in the US. Are all the Walgreens stores in the US tagged?',
            ['🛒', '🏥'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisons(
            'Pharmacies in the US of A',
            healthcare,
            pharmacy,
            51300, // 18,988 independents are nearly 37% of all retail pharmacies
            'https://ncpa.org/newsroom/news-releases/2026/10/04/ncpa-releases-2026-digest-report',
            'There are a lot of places to pay too much for your medicine in the US. But can you find them in OSM?',
            ['🛒', '🏥'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisons(
            'ShotSpotter',
            'surveillance:type',
            'gunshot_detector',
            25580,
            'https://www.wired.com/story/shotspotter-secret-sensor-locations-leak/',
            'ShotSpotter is a surveillance system that listens for gunshots. The company behind them (SoundThinking) don\'t want you to know where they are. So lets add them to OSM!',
            ['👀', '⚖️'],
            '2025-01-05',
            taginfoServer
        ),
        taginfoComparisons(
            'Flock Safety ALPR',
            'manufacturer:wikidata',
            'Q108485435',
            120000,
            'https://www.livenowfox.com/news/flock-cameras-targeted-vandals-us',
            'Flock Safety operates a network of {{expected}} ALPR cameras across the US, giving law enforcement access to location tracking. These surveillance cameras should be documented in OSM!',
            ['👀', '⚖️', '🚗'],
            '2026-12-31',
            taginfoServer
        ),

        ...sanFrancisco
    ]
);
