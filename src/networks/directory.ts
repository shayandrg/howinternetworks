import data from "./data/examples.json";
import { COUNTRIES, SHORT_NAMES } from "./names";
import { DIRECT_LINKS, type AddressBlock, type Asn, type NetworkName } from "./types";

export const EXAMPLES = data.examples as unknown as AddressBlock[];

const NETWORKS: Record<string, NetworkName> = data.networks;
const TIER_1: ReadonlySet<Asn> = new Set(data.tier1);

export const isTier1 = (asn: Asn) => TIER_1.has(asn);
export const networkName = (asn: Asn) => (asn === DIRECT_LINKS ? "Direct links" : (NETWORKS[asn]?.name ?? `AS${asn}`));
export const shortNetworkName = (asn: Asn) => SHORT_NAMES[asn] ?? networkName(asn);
export const networkCountry = (asn: Asn) => COUNTRIES[NETWORKS[asn]?.country ?? ""] ?? "";
