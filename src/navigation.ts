import type { Family } from "./lib/tone";
import { TOPIC_CATALOG } from "./topics/catalog";

export type SubjectId = "protocols" | "journeys" | "hardware" | "addresses" | "security" | "web" | "history";

export interface Subject {
  id: SubjectId;
  title: string;
}

export interface NavigationEntry {
  title: string;
  to: string;
}

export interface Protocol {
  code: string;
  family: Family;
  name: string;
  description: string;
  to: string;
}

export const SUBJECTS: readonly Subject[] = [
  { id: "protocols", title: "Protocols" },
  { id: "journeys", title: "Journeys" },
  { id: "hardware", title: "Hardware" },
  { id: "addresses", title: "Addresses" },
  { id: "security", title: "Security" },
  { id: "web", title: "The web" },
  { id: "history", title: "History" },
];

/** Protocols whose lesson has a page of its own. Every other lesson lives under /explore/. */
const OWN_PAGES: Record<string, string> = { https: "/", dns: "/dns/", tcp: "/tcp/" };

/** Pages outside the topic catalog that belong to a subject. */
const EXTRA_ENTRIES: Partial<Record<SubjectId, NavigationEntry[]>> = {
  journeys: [{ title: "Open a website", to: "/" }],
  hardware: [
    { title: "World cable map", to: "/cables/" },
    { title: "Sea cables", to: "/submarine-cables/" },
  ],
};

export const explorePath = (slug: string) => `/explore/${slug}/`;

const protocol = (code: string, slug: string, family: Family, name: string, description: string): Protocol => ({
  code,
  family,
  name,
  description,
  to: OWN_PAGES[slug] ?? explorePath(slug),
});

// prettier-ignore
export const PROTOCOLS: readonly Protocol[] = [
  protocol("Eth", "ethernet", "local", "Ethernet", "MAC addresses, switch learning, and single-link frames"),
  protocol("Wi-Fi", "wifi", "local", "Wi-Fi", "Radio discovery, association, and the 4-way handshake"),
  protocol("WPA3", "wpa3", "local", "WPA3", "Offline-proof SAE password exchange and protected management"),
  protocol("PPPoE", "pppoe", "local", "PPPoE", "Broadband router login, session framing, and 1,492-byte MTU"),
  protocol("DHCP", "dhcp", "local", "DHCP", "Automatically leasing an IP address and network settings"),
  protocol("Portal", "captive-portal", "local", "Captive Portal", "Intercepting plain HTTP checks to show a Wi-Fi login page"),
  protocol("IP", "ip", "routing", "IP", "Addressing devices and forwarding packets hop by hop"),
  protocol("IPv6", "ipv6", "routing", "IPv6", "Self-configured 128-bit addresses without DHCP or NAT"),
  protocol("ICMP", "icmp", "routing", "ICMP", "Error reports and probes powering ping and traceroute"),
  protocol("BGP", "bgp", "routing", "BGP", "How autonomous networks advertise and choose internet routes"),
  protocol("IGMP", "igmp", "routing", "IGMP", "Joining multicast TV channels without flooding idle ports"),
  protocol("TCP", "tcp", "transport", "TCP", "Reliable, ordered byte delivery across IP networks"),
  protocol("UDP", "udp", "transport", "UDP", "Fast, connectionless datagrams without handshakes or retries"),
  protocol("QUIC", "quic", "transport", "QUIC & HTTP/3", "Multiplexed encrypted transport over UDP in one round trip"),
  protocol("SOCKS", "socks5", "transport", "SOCKS5", "Relaying arbitrary TCP and UDP streams via a proxy"),
  protocol("DNS", "dns", "names", "DNS", "How domain names turn into IP addresses"),
  protocol("DoH", "dns-over-https", "names", "DNS over HTTPS", "Sealing DNS lookups inside encrypted HTTPS traffic"),
  protocol("DNSSEC", "dnssec", "names", "DNSSEC", "Cryptographic signatures verifying authentic DNS records"),
  protocol("NTP", "ntp", "names", "NTP", "Synchronizing computer clocks across the network"),
  protocol("TLS", "tls", "security", "TLS", "Encrypting connections and verifying identity on the wire"),
  protocol("SSH", "ssh", "security", "SSH", "Encrypted remote terminal login and authenticated channels"),
  protocol("WGuard", "wireguard", "security", "WireGuard", "Lightweight UDP VPN with single-RTT public-key handshakes"),
  protocol("IPsec", "ipsec", "security", "IPsec", "Encrypting IP packets with IKEv2 negotiation and ESP"),
  protocol("RADIUS", "radius", "security", "RADIUS & 802.1X", "Per-user Wi-Fi login bridging Layer 2 EAPOL and RADIUS"),
  protocol("HTTP", "http", "apps", "HTTP", "Plain-text requests and responses that load web resources"),
  protocol("HTTPS", "https", "apps", "HTTPS", "Web pages delivered inside an encrypted TLS connection"),
  protocol("WSock", "websocket", "apps", "WebSocket", "Full-duplex framed messaging upgraded from HTTP"),
  protocol("Proxy", "http-proxy", "apps", "HTTP Proxy", "Intermediaries fetching HTTP and tunneling HTTPS via CONNECT"),
  protocol("RProxy", "reverse-proxy", "apps", "Reverse Proxy", "Terminating HTTPS at the edge before backend app servers"),
  protocol("SMTP", "smtp", "apps", "SMTP", "Submitting outgoing mail and relaying it between domains"),
  protocol("IMAP", "imap", "apps", "IMAP", "Syncing folders, flags, and new mail on the server"),
  protocol("POP3", "pop3", "apps", "POP3", "Downloading messages to one device and clearing the box"),
  protocol("FTP", "ftp", "apps", "FTP", "Dual-connection file transfer and why encryption replaced it"),
  protocol("SMB", "smb", "apps", "SMB", "Authenticated local file sharing over TCP port 445"),
  protocol("WebRTC", "webrtc", "apps", "WebRTC", "Peer-to-peer browser video calls via ICE, DTLS, and SRTP"),
  protocol("SIP", "sip", "apps", "SIP", "Setting up internet phone calls and routing RTP voice"),
  protocol("RTSP", "rtsp", "apps", "RTSP", "Controlling live IP camera feeds streamed over RTP"),
  protocol("RTMP", "rtmp", "apps", "RTMP", "Chunked live video and audio ingest to streaming servers"),
  protocol("Modbus", "modbus", "apps", "Modbus/TCP", "Reading sensors and commanding factory PLCs over TCP 502"),
];

/** The order we suggest to someone new. */
export const STARTING_POINTS: readonly Protocol[] = ["IP", "DNS", "TCP", "HTTP", "TLS", "HTTPS"].map(
  (code) => PROTOCOLS.find((entry) => entry.code === code)!,
);

/** Lessons from src/content/flows that are shown under /explore/. */
export const isExploreLesson = (slug: string) => PROTOCOLS.some((entry) => entry.to === explorePath(slug));

export const subjectTitle = (id: SubjectId) => SUBJECTS.find((subject) => subject.id === id)!.title;

export function subjectEntries(id: SubjectId): NavigationEntry[] {
  if (id === "protocols") return PROTOCOLS.map(({ code, to }) => ({ title: code, to }));
  const own = TOPIC_CATALOG.filter((topic) => topic.subject === id).map(({ title, slug }) => ({ title, to: explorePath(slug) }));
  return [...(EXTRA_ENTRIES[id] ?? []), ...own];
}

/** Where the rail leads: the first topic of a subject, so that one click always changes the page. */
export function subjectHome(id: SubjectId): string {
  if (id === "protocols") return "/";
  const first = TOPIC_CATALOG.find((topic) => topic.subject === id);
  return first ? explorePath(first.slug) : "/";
}

/** Every page of the site, for prerendering and the sitemap. */
export const ALL_PAGES: readonly string[] = [
  ...new Set(["/", "/cables/", "/cables/path/", "/networks/", "/submarine-cables/", ...PROTOCOLS.map(({ to }) => to), ...TOPIC_CATALOG.map(({ slug }) => explorePath(slug))]),
];
