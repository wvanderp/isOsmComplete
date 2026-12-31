import appendCountry from '../../utils/appendData';
import { taginfoComparisonKeyOnly } from '../../utils/taginfoComparisons';

// Transport Canada, Transportation in Canada 2024: 545 certified + 1481 registered aerodromes.
// The 2025 report no longer publishes this count, and the current Canada Flight Supplement is only sold by subscription.
const aerodromes = 545 + 1481;

export default appendCountry(
    'CA',
    [
        taginfoComparisonKeyOnly(
            'Transport Canada identifier',
            'tclid',
            aerodromes,
            'https://tc.canada.ca/en/corporate-services/transparency/corporate-management-reporting/transportation-canada-annual-reports/transportation-canada-2024/modal-overviews',
            'Canada is a bit special and designed their own codes for airports. Fortunately, there are only a few to add.',
            ['✈️'],
            '2026-12-31'
        )
    ]
);
