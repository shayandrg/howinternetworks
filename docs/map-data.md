# Refreshing map data

## BGP

On Networks, enter an IPv4 address or canonical IPv4 prefix and press Enter or RIS. A blank input refreshes the selected prefix. Queries go directly to RIPEstat. Addresses use network-info first. The [BGP State endpoint](https://data.stat.ripe.net/docs/data-api/api-endpoints/bgp-state) supplies a timestamped view across RIS collectors. Repeat the lookup to refresh. The eight RouteViews examples remain fixed for repeatable lessons.

The display uses the most frequently observed origin for the exact prefix. It collapses consecutive prepends, ranks links to fit the diagram and keeps the remaining AS hops for playback. The Tier 1 classification and familiar names come from the design. A dash means signature status was not checked. Observations from a collector do not establish which physical fibre carried a particular packet.

## Submarine cables

The three map views share the submarine atlas in src/explorers/sea-map.json. Terrestrial infrastructure is excluded pending licensing. Routes and local connections are estimates. Cuts are simulations.

CableStatus links open the matching directory entry externally. No CableStatus records are hosted here.
