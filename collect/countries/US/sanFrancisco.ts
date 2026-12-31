import appendCountry from '../../utils/appendData';
import overpassComparison from '../../utils/overpassComparisons';

export default appendCountry(
    'US',
    [
        overpassComparison(
            'Automatic number-plate recognition in San Francisco',
            'surveillance:type',
            'ALPR',
            400,
            'https://www.sanfranciscopolice.org/pol-biannual-surveillance-report-2026',
            'The SFPD has placed 400 ALPRs all over town, but they refuse to say where they are. Maybe we can help them find them?',
            ['👀', '⚖️', '🚗'],
            '2026-12-31',
            3600111968 // San Francisco
        )
    ]
);
