import appendCountry from '../../utils/appendData';
import { overpassComparisonMultiple } from '../../utils/overpassComparisons';
import taginfoServers from '../../utils/tagInfoServers';
import taginfoComparisons from '../../utils/taginfoComparisons';

const chinaArea = 3600270056;
const taginfoServer = taginfoServers.CN;

export default appendCountry(
    'CN',
    [
        overpassComparisonMultiple(
            'Train stations in China',
            [['railway', 'station'], ['train', 'yes']],
            'and',
            3251, // stations with a passenger train calling on 2026-10-31, from the 12306 timetable
            // eslint-disable-next-line sonarjs/no-clear-text-protocols -- the site has no HTTPS
            'http://www.5gh.org.cn/Report/2026/Railway.html',
            'China transports a lot of people by train. Can they find their stations in OSM?',
            ['🚂'],
            '2026-12-31',
            chinaArea
        ),
        taginfoComparisons(
            'Coal power plants in China',
            'generator:source',
            'coal',
            3335, // operating units of 30 MW or more, July 2026
            'https://greencalculus.com/standards/global-energy-monitor/', // country table of the Global Coal Plant Tracker
            "Coal is a big part of China's energy production. Reducing carbon emissions means reducing coal power plants. Can OSM help with that?",
            ['⚡'],
            '2026-12-31',
            taginfoServer
        )
    ]
);
