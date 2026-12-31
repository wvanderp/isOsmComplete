import { CountryCodes } from '../types';

const taginfoServers = {
    CN: 'https://taginfo.geofabrik.de/asia:china',
    DE: 'https://taginfo.geofabrik.de/europe:germany',
    EU: 'https://taginfo.geofabrik.de/europe/',
    FR: 'https://taginfo.geofabrik.de/europe:france',
    GB: 'https://taginfo.geofabrik.de/europe:united-kingdom',
    IT: 'https://taginfo.geofabrik.de/europe:italy',
    JP: 'https://taginfo.geofabrik.de/asia:japan',
    London: 'https://taginfo.geofabrik.de/europe:united-kingdom:england:greater-london',
    NL: 'https://taginfo.geofabrik.de/europe:netherlands/',
    RU: 'https://taginfo.geofabrik.de/russia',
    US: 'https://taginfo.geofabrik.de/north-america:us/',
    VN: 'https://taginfo.geofabrik.de/asia:vietnam',
    Worldwide: 'https://taginfo.geofabrik.de/'
} as { [key in CountryCodes | 'London']: string };

export default taginfoServers;
