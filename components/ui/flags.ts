import { AE, AU, BR, CA, CH, CN, DE, EG, ES, ET, EU, FR, GB, GH, IN, JP, KE, KR, NG, PT, RU, SA, TZ, US, ZA } from "country-flag-icons/react/3x2";

const FLAGS = { AE, AU, BR, CA, CH, CN, DE, EG, ES, ET, EU, FR, GB, GH, IN, JP, KE, KR, NG, PT, RU, SA, TZ, US, ZA };

type Region = keyof typeof FLAGS;

export { FLAGS, type Region };
