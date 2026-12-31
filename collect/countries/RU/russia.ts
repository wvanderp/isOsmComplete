import appendCountry from '../../utils/appendData';
import { brandWikidata } from '../../utils/osmTags';
import taginfoServers from '../../utils/tagInfoServers';
import taginfoComparisons, { taginfoComparisonMultipleTags } from '../../utils/taginfoComparisons';

const taginfoServer = taginfoServers.RU;

export default appendCountry(
    'RU',
    [
        taginfoComparisons(
            'Pyaterochka',
            brandWikidata,
            'Q1768969',
            26192,
            'https://wineretail.info/torgovlya/2026/10/16/x5-obyavlyaet-o-roste-vyiruchki-na-130-v-3-kv.-2026-g/', // repost of the X5 press release
            'Pyaterochka (Пятёрочка), literally translated to "Five", is a Russian convenience store. There should be {{expected}} of them in OSM.',
            ['🛒'],
            '2026-12-31',
            taginfoServer
        ),
        taginfoComparisonMultipleTags(
            'McDonald\'s leaves Russia',
            brandWikidata,
            ['Q38076', 'Q12061542'],
            0,
            'https://corporate.mcdonalds.com/corpmcd/our-stories/article/mcd-exit-russia.html',
            'Many companies have left Russia due to the very "Special" Military Operation in Ukraine. McDonald\'s is one of them. Are all the McDonald\'s in Russia removed from OSM?',
            ['🍔', '🛒'],
            '2025-01-05',
            taginfoServer
        )
    ]
);
