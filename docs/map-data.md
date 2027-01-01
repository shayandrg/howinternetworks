# Map data

## Networks

The eight saved examples are in `src/networks/data/examples.json`. They come from RouteViews, 24 December 2026.

A live lookup asks RIPEstat directly from the browser (`src/networks/ripe.ts`). Addresses go through `network-info` first, and then [`bgp-state`](https://data.stat.ripe.net/docs/data-api/api-endpoints/bgp-state) gives a timestamped view across the RIS collectors. The graph shows the origin seen most often, merges repeated networks, and keeps the busiest links. Signatures are not checked for live lookups. What a collector sees does not say which physical fibre carried a packet.

Tier 1 networks are a fixed list, because no official one exists.

## Sea cables

`src/cables/data/atlas.json` has the coast, the borders, 99 cables, their landings and 190 cities. Lines are base64 with variable-length integers, which `src/cables/atlas.ts` unpacks.

Routes are approximate. Connections over land are estimates, and cutting a cable is a simulation. `cablestatus.json` links cables to their page on cablestatus.com. No data from there is stored here.
