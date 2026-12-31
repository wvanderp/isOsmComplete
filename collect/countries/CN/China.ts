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
            // All stations open for passengers or freight, merged by name from the two official lists of China Railway:
            // - passenger: https://kyfw.12306.cn/otn/resources/js/framework/station_name.js (3434, without 6 in Laos)
            // - freight: POST {"q":"","ljdm":"","limit":20000} to https://ec.95306.cn/api/zd/vizm/queryZms (3638, without 12 border points marked 境)
            5647, // 1425 stations are on both lists
            'https://ec.95306.cn/',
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
            'https://docs.google.com/spreadsheets/d/1a4biyQQ92xn1R0ptwXtmp3GKQtm6HnBr7P2vXptXA9k/edit', // `Coal Plants by Country (Units)` on https://globalenergymonitor.org/projects/global-coal-plant-tracker
            "Coal is a big part of China's energy production. Reducing carbon emissions means reducing coal power plants. Can OSM help with that?",
            ['⚡'],
            '2026-12-31',
            taginfoServer
        )
    ]
);
