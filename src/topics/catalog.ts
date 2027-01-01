import type { SubjectId } from "../navigation";

export interface TopicEntry {
  slug: string;
  subject: Exclude<SubjectId, "protocols">;
  title: string;
}

/** Every topic, in menu order. The steps of each one are in ./content/<subject>.ts. */
// prettier-ignore
export const TOPIC_CATALOG: readonly TopicEntry[] = [
  { slug: "send-an-email", subject: "journeys", title: "Send an email" },
  { slug: "video-call", subject: "journeys", title: "Video call" },
  { slug: "stream-a-film", subject: "journeys", title: "Stream a film" },
  { slug: "exchange-points", subject: "hardware", title: "Exchange points" },
  { slug: "cdns", subject: "hardware", title: "CDNs" },
  { slug: "data-centres", subject: "hardware", title: "Data centres" },
  { slug: "last-mile", subject: "hardware", title: "Last mile" },
  { slug: "wifi-radio", subject: "hardware", title: "Wi-Fi radio" },
  { slug: "root-servers", subject: "hardware", title: "Root servers" },
  { slug: "subnets", subject: "addresses", title: "Subnets" },
  { slug: "nat", subject: "addresses", title: "NAT" },
  { slug: "ports", subject: "addresses", title: "Ports" },
  { slug: "mac-addresses", subject: "addresses", title: "MAC addresses" },
  { slug: "keys", subject: "security", title: "Keys" },
  { slug: "certificates", subject: "security", title: "Certificates" },
  { slug: "padlock", subject: "security", title: "Padlock" },
  { slug: "vpns", subject: "security", title: "VPNs" },
  { slug: "tor", subject: "security", title: "Tor" },
  { slug: "ddos", subject: "security", title: "DDoS" },
  { slug: "firewalls", subject: "security", title: "Firewalls" },
  { slug: "cookies", subject: "web", title: "Cookies" },
  { slug: "caching", subject: "web", title: "Caching" },
  { slug: "cors", subject: "web", title: "CORS" },
  { slug: "http2-or-3", subject: "web", title: "HTTP/2 or 3" },
  { slug: "rendering", subject: "web", title: "Rendering" },
  { slug: "arpanet", subject: "history", title: "ARPANET" },
  { slug: "tcp-ip-1983", subject: "history", title: "TCP/IP, 1983" },
  { slug: "the-web-1989", subject: "history", title: "The web, 1989" },
];
