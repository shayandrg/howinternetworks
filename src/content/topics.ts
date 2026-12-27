// The steps, words and moves of every topic. Moves follow the roads in public/scenes/<slug>.json.
export default [
 {
  "slug": "send-an-email",
  "menu": "Journeys",
  "title": "Send an email",
  "line": "An email hops between post offices until it waits in the right box.",
  "facts": [
   {
    "label": "Sending",
    "value": "SMTP"
   },
   {
    "label": "Reading",
    "value": "IMAP"
   },
   {
    "label": "Finding the server",
    "value": "DNS, MX record"
   }
  ],
  "sources": [
   {
    "label": "RFC 5321",
    "url": "https://www.rfc-editor.org/rfc/rfc5321"
   },
   {
    "label": "RFC 9051",
    "url": "https://www.rfc-editor.org/rfc/rfc9051"
   }
  ],
  "steps": [
   {
    "name": "Write",
    "caption": "Alice presses Send",
    "moves": [],
    "glow": [
     "home"
    ]
   },
   {
    "name": "Hand over",
    "caption": "Her app gives it to her mail server",
    "moves": [
     {
      "label": "Email",
      "tone": "apps",
      "path": [
       "home",
       "provider",
       "out"
      ]
     }
    ],
    "glow": [
     "out"
    ]
   },
   {
    "name": "Find",
    "caption": "Her server looks up where Bob’s mail lives",
    "moves": [],
    "glow": [
     "out",
     "in"
    ]
   },
   {
    "name": "Deliver",
    "caption": "Server passes it to server, sealed",
    "moves": [
     {
      "label": "Email",
      "tone": "security",
      "path": [
       "out",
       "in"
      ]
     }
    ],
    "glow": [
     "in"
    ]
   },
   {
    "name": "Wait",
    "caption": "It waits until Bob looks",
    "moves": [],
    "glow": [
     "in"
    ]
   },
   {
    "name": "Read",
    "caption": "Bob’s phone asks, and there it is",
    "moves": [
     {
      "label": "Any mail?",
      "tone": "names",
      "path": [
       "bob",
       "in"
      ]
     },
     {
      "label": "Email",
      "tone": "apps",
      "path": [
       "in",
       "bob"
      ]
     }
    ],
    "glow": [
     "bob"
    ]
   }
  ]
 },
 {
  "slug": "video-call",
  "menu": "Journeys",
  "title": "Video call",
  "line": "A server introduces you, then video takes the shortest road.",
  "facts": [
   {
    "label": "Built on",
    "value": "WebRTC"
   },
   {
    "label": "Carried by",
    "value": "UDP"
   },
   {
    "label": "Feels natural",
    "value": "Under 150 ms each way"
   }
  ],
  "sources": [
   {
    "label": "RFC 8825",
    "url": "https://www.rfc-editor.org/rfc/rfc8825"
   },
   {
    "label": "RFC 8445",
    "url": "https://www.rfc-editor.org/rfc/rfc8445"
   }
  ],
  "steps": [
   {
    "name": "Call",
    "caption": "You press Call",
    "moves": [
     {
      "label": "Call",
      "tone": "names",
      "path": [
       "home",
       "provider",
       "meet"
      ]
     }
    ],
    "glow": [
     "home",
     "meet"
    ]
   },
   {
    "name": "Ring",
    "caption": "The server rings your friend",
    "moves": [
     {
      "label": "Ring",
      "tone": "names",
      "path": [
       "meet",
       "far",
       "friend"
      ]
     }
    ],
    "glow": [
     "friend"
    ]
   },
   {
    "name": "Exchange",
    "caption": "Each side learns where the other is",
    "moves": [
     {
      "label": "Address",
      "tone": "routing",
      "path": [
       "friend",
       "far",
       "meet"
      ]
     },
     {
      "label": "Address",
      "tone": "routing",
      "path": [
       "meet",
       "provider",
       "home"
      ]
     }
    ],
    "glow": [
     "meet"
    ]
   },
   {
    "name": "Seal",
    "caption": "Both agree on a secret key",
    "moves": [
     {
      "label": "Key",
      "tone": "security",
      "path": [
       "home",
       "provider",
       "meet",
       "far",
       "friend"
      ]
     }
    ],
    "glow": [
     "home",
     "friend"
    ]
   },
   {
    "name": "Talk",
    "caption": "Face and voice, fifty small packets a second",
    "moves": [
     {
      "label": "Video",
      "tone": "apps",
      "path": [
       "home",
       "provider",
       "meet",
       "far",
       "friend"
      ]
     },
     {
      "label": "Video",
      "tone": "apps",
      "path": [
       "friend",
       "far",
       "meet",
       "provider",
       "home"
      ]
     }
    ],
    "glow": [
     "home",
     "friend"
    ]
   },
   {
    "name": "Lose one",
    "caption": "A lost packet is skipped, never resent",
    "moves": [
     {
      "label": "Lost",
      "tone": "lost",
      "path": [
       "home",
       "provider",
       "meet"
      ]
     }
    ],
    "glow": []
   }
  ]
 },
 {
  "slug": "stream-a-film",
  "menu": "Journeys",
  "title": "Stream a film",
  "line": "The film is cut into short pieces and kept close to you.",
  "facts": [
   {
    "label": "Piece length",
    "value": "2 to 10 seconds"
   },
   {
    "label": "Quality",
    "value": "Chosen piece by piece"
   },
   {
    "label": "Carried by",
    "value": "HTTPS"
   }
  ],
  "sources": [
   {
    "label": "RFC 8216",
    "url": "https://www.rfc-editor.org/rfc/rfc8216"
   }
  ],
  "steps": [
   {
    "name": "Prepare",
    "caption": "The film is cut into pieces, in many qualities",
    "moves": [],
    "glow": [
     "reel",
     "origin"
    ]
   },
   {
    "name": "Spread",
    "caption": "Copies go out to cities at night",
    "moves": [
     {
      "label": "Pieces",
      "tone": "apps",
      "path": [
       "origin",
       "edge"
      ]
     }
    ],
    "glow": [
     "edge"
    ]
   },
   {
    "name": "Ask",
    "caption": "Your TV asks for the list of pieces",
    "moves": [
     {
      "label": "List?",
      "tone": "names",
      "path": [
       "tv",
       "provider",
       "edge"
      ]
     }
    ],
    "glow": [
     "tv"
    ]
   },
   {
    "name": "Play",
    "caption": "Pieces arrive faster than you watch",
    "moves": [
     {
      "label": "Piece 1",
      "tone": "apps",
      "path": [
       "edge",
       "provider",
       "tv"
      ]
     },
     {
      "label": "Piece 2",
      "tone": "apps",
      "path": [
       "edge",
       "provider",
       "tv"
      ]
     }
    ],
    "glow": [
     "tv"
    ]
   },
   {
    "name": "Adapt",
    "caption": "Slow line? The next piece is smaller",
    "moves": [
     {
      "label": "Small piece",
      "tone": "transport",
      "path": [
       "edge",
       "provider",
       "tv"
      ]
     }
    ],
    "glow": [
     "tv"
    ]
   },
   {
    "name": "Enjoy",
    "caption": "The film never stopped",
    "moves": [],
    "glow": [
     "tv"
    ]
   }
  ]
 },
 {
  "slug": "exchange-points",
  "menu": "Hardware",
  "title": "Exchange points",
  "line": "One room where networks plug into each other directly.",
  "facts": [
   {
    "label": "Inside",
    "value": "One very fast switch"
   },
   {
    "label": "Speaks",
    "value": "BGP"
   },
   {
    "label": "Why",
    "value": "Shorter and cheaper roads"
   }
  ],
  "sources": [
   {
    "label": "Euro-IX",
    "url": "https://www.euro-ix.net/"
   },
   {
    "label": "RFC 7947",
    "url": "https://www.rfc-editor.org/rfc/rfc7947"
   }
  ],
  "steps": [
   {
    "name": "Meet",
    "caption": "Many networks bring a cable to one place",
    "moves": [],
    "glow": [
     "a",
     "b",
     "c",
     "d",
     "ix"
    ]
   },
   {
    "name": "Introduce",
    "caption": "Each one says which addresses it holds",
    "moves": [
     {
      "label": "Mine",
      "tone": "routing",
      "path": [
       "a",
       "ix",
       "c"
      ]
     },
     {
      "label": "Mine",
      "tone": "routing",
      "path": [
       "c",
       "ix",
       "a"
      ]
     }
    ],
    "glow": [
     "ix"
    ]
   },
   {
    "name": "Swap",
    "caption": "Traffic crosses the room, not the country",
    "moves": [
     {
      "label": "Film",
      "tone": "apps",
      "path": [
       "c",
       "ix",
       "a"
      ]
     }
    ],
    "glow": [
     "a",
     "c"
    ]
   },
   {
    "name": "Everyone",
    "caption": "One cable reaches everybody here",
    "moves": [
     {
      "label": "Data",
      "tone": "apps",
      "path": [
       "b",
       "ix",
       "d"
      ]
     },
     {
      "label": "Data",
      "tone": "apps",
      "path": [
       "d",
       "ix",
       "b"
      ]
     }
    ],
    "glow": [
     "b",
     "d"
    ]
   },
   {
    "name": "Save",
    "caption": "No one in the middle to pay",
    "moves": [],
    "glow": [
     "ix"
    ]
   }
  ]
 },
 {
  "slug": "cdns",
  "menu": "Hardware",
  "title": "CDNs",
  "line": "Popular pages are copied close to the people who read them.",
  "facts": [
   {
    "label": "Stands for",
    "value": "Content delivery network"
   },
   {
    "label": "Near",
    "value": "A few ms"
   },
   {
    "label": "Far",
    "value": "Often over 100 ms"
   }
  ],
  "sources": [
   {
    "label": "RFC 9111",
    "url": "https://www.rfc-editor.org/rfc/rfc9111"
   }
  ],
  "steps": [
   {
    "name": "Far away",
    "caption": "The original sits across an ocean",
    "moves": [],
    "glow": [
     "origin"
    ]
   },
   {
    "name": "First visit",
    "caption": "The nearby copy does not have it yet",
    "moves": [
     {
      "label": "Page?",
      "tone": "names",
      "path": [
       "home",
       "provider",
       "edge",
       "origin"
      ]
     }
    ],
    "glow": [
     "edge"
    ]
   },
   {
    "name": "Fetch once",
    "caption": "It crosses the sea one time",
    "moves": [
     {
      "label": "Page",
      "tone": "apps",
      "path": [
       "origin",
       "edge",
       "provider",
       "home"
      ]
     }
    ],
    "glow": [
     "edge"
    ]
   },
   {
    "name": "Next visit",
    "caption": "Now the answer comes from your city",
    "moves": [
     {
      "label": "Page?",
      "tone": "names",
      "path": [
       "home",
       "provider",
       "edge"
      ]
     },
     {
      "label": "Page",
      "tone": "apps",
      "path": [
       "edge",
       "provider",
       "home"
      ]
     }
    ],
    "glow": [
     "edge",
     "home"
    ]
   },
   {
    "name": "Refresh",
    "caption": "After a while it checks for a newer one",
    "moves": [
     {
      "label": "Changed?",
      "tone": "names",
      "path": [
       "edge",
       "origin"
      ]
     },
     {
      "label": "No",
      "tone": "apps",
      "path": [
       "origin",
       "edge"
      ]
     }
    ],
    "glow": [
     "origin"
    ]
   }
  ]
 },
 {
  "slug": "data-centres",
  "menu": "Hardware",
  "title": "Data centres",
  "line": "A building that keeps thousands of computers powered, cool and connected.",
  "facts": [
   {
    "label": "Batteries last",
    "value": "A few minutes"
   },
   {
    "label": "Generators start in",
    "value": "Under a minute"
   },
   {
    "label": "Biggest worry",
    "value": "Heat"
   }
  ],
  "sources": [
   {
    "label": "Uptime Institute",
    "url": "https://uptimeinstitute.com/tiers"
   }
  ],
  "steps": [
   {
    "name": "Machines",
    "caption": "Rows of computers, day and night",
    "moves": [],
    "glow": [
     "hall"
    ]
   },
   {
    "name": "Connect",
    "caption": "Fibre enters by two separate roads",
    "moves": [
     {
      "label": "Request",
      "tone": "names",
      "path": [
       "fibre",
       "hall"
      ]
     },
     {
      "label": "Page",
      "tone": "apps",
      "path": [
       "hall",
       "fibre"
      ]
     }
    ],
    "glow": [
     "fibre"
    ]
   },
   {
    "name": "Cool",
    "caption": "Heat is carried out all the time",
    "moves": [
     {
      "label": "Heat",
      "tone": "lost",
      "path": [
       "hall",
       "cool"
      ]
     },
     {
      "label": "Cold air",
      "tone": "routing",
      "path": [
       "cool",
       "hall"
      ]
     }
    ],
    "glow": [
     "cool"
    ]
   },
   {
    "name": "Power cut",
    "caption": "Batteries take over at once",
    "moves": [
     {
      "label": "Power",
      "tone": "transport",
      "path": [
       "battery",
       "hall"
      ]
     }
    ],
    "glow": [
     "battery"
    ]
   },
   {
    "name": "Keep going",
    "caption": "The generator starts and fills them",
    "moves": [
     {
      "label": "Power",
      "tone": "transport",
      "path": [
       "power",
       "battery",
       "hall"
      ]
     }
    ],
    "glow": [
     "power"
    ]
   }
  ]
 },
 {
  "slug": "last-mile",
  "menu": "Hardware",
  "title": "Last mile",
  "line": "The final stretch of cable, from your street to your sofa.",
  "facts": [
   {
    "label": "Fibre",
    "value": "Light, fastest"
   },
   {
    "label": "Cable and copper",
    "value": "Older wires, slower"
   },
   {
    "label": "One fibre",
    "value": "Often shared by 32 homes"
   }
  ],
  "sources": [
   {
    "label": "ITU-T G.984.1",
    "url": "https://www.itu.int/rec/T-REC-G.984.1"
   }
  ],
  "steps": [
   {
    "name": "Exchange",
    "caption": "Your provider’s building in town",
    "moves": [],
    "glow": [
     "exchange"
    ]
   },
   {
    "name": "Out",
    "caption": "One fibre leaves for your area",
    "moves": [
     {
      "label": "Light",
      "tone": "routing",
      "path": [
       "exchange",
       "street"
      ]
     }
    ],
    "glow": [
     "street"
    ]
   },
   {
    "name": "Split",
    "caption": "A cabinet splits it between homes",
    "moves": [],
    "glow": [
     "street"
    ]
   },
   {
    "name": "Along",
    "caption": "By pole or under the pavement",
    "moves": [
     {
      "label": "Light",
      "tone": "routing",
      "path": [
       "street",
       "pole",
       "home"
      ]
     }
    ],
    "glow": [
     "pole"
    ]
   },
   {
    "name": "Home",
    "caption": "A small box turns light into Wi-Fi",
    "moves": [],
    "glow": [
     "home"
    ]
   },
   {
    "name": "Back",
    "caption": "Your clicks take the same road",
    "moves": [
     {
      "label": "Click",
      "tone": "names",
      "path": [
       "home",
       "pole",
       "street",
       "exchange"
      ]
     }
    ],
    "glow": [
     "exchange"
    ]
   }
  ]
 },
 {
  "slug": "wifi-radio",
  "menu": "Hardware",
  "title": "Wi-Fi radio",
  "line": "Your router is a small radio station that also listens.",
  "facts": [
   {
    "label": "2.4 GHz",
    "value": "Reaches far, slower"
   },
   {
    "label": "5 GHz",
    "value": "Faster, hates walls"
   },
   {
    "label": "Turn taking",
    "value": "One speaks at a time"
   }
  ],
  "sources": [
   {
    "label": "IEEE 802.11",
    "url": "https://www.ieee802.org/11/"
   }
  ],
  "steps": [
   {
    "name": "Announce",
    "caption": "The router says its name ten times a second",
    "moves": [
     {
      "label": "Hello",
      "tone": "routing",
      "path": [
       "ap",
       "phone"
      ]
     },
     {
      "label": "Hello",
      "tone": "routing",
      "path": [
       "ap",
       "home"
      ]
     }
    ],
    "glow": [
     "ap"
    ]
   },
   {
    "name": "Take turns",
    "caption": "Devices listen first, then speak",
    "moves": [
     {
      "label": "Data",
      "tone": "apps",
      "path": [
       "home",
       "ap"
      ]
     }
    ],
    "glow": [
     "home"
    ]
   },
   {
    "name": "Wait",
    "caption": "The phone waits for a quiet moment",
    "moves": [
     {
      "label": "Data",
      "tone": "apps",
      "path": [
       "phone",
       "ap"
      ]
     }
    ],
    "glow": [
     "phone"
    ]
   },
   {
    "name": "Wall",
    "caption": "A thick wall swallows the fast band",
    "moves": [
     {
      "label": "Weak",
      "tone": "lost",
      "path": [
       "ap",
       "tv"
      ]
     }
    ],
    "glow": [
     "wall"
    ]
   },
   {
    "name": "Slow down",
    "caption": "So the TV uses the band that reaches",
    "moves": [
     {
      "label": "Film",
      "tone": "transport",
      "path": [
       "ap",
       "tv"
      ]
     }
    ],
    "glow": [
     "tv"
    ]
   },
   {
    "name": "Noise",
    "caption": "A microwave oven shouts over 2.4 GHz",
    "moves": [],
    "glow": [
     "oven"
    ]
   }
  ]
 },
 {
  "slug": "root-servers",
  "menu": "Hardware",
  "title": "Root servers",
  "line": "Thirteen names that every address lookup can start from.",
  "facts": [
   {
    "label": "Names",
    "value": "13, A to M"
   },
   {
    "label": "Machines",
    "value": "Over 1,800, worldwide"
   },
   {
    "label": "Run by",
    "value": "12 organisations"
   }
  ],
  "sources": [
   {
    "label": "Root servers",
    "url": "https://root-servers.org/"
   },
   {
    "label": "RFC 7720",
    "url": "https://www.rfc-editor.org/rfc/rfc7720"
   }
  ],
  "steps": [
   {
    "name": "Ask",
    "caption": "Where is www.example.com?",
    "moves": [
     {
      "label": "Where?",
      "tone": "names",
      "path": [
       "home",
       "resolver"
      ]
     }
    ],
    "glow": [
     "resolver"
    ]
   },
   {
    "name": "Start at the top",
    "caption": "The resolver asks any root server",
    "moves": [
     {
      "label": "Where?",
      "tone": "names",
      "path": [
       "resolver",
       "root-f"
      ]
     }
    ],
    "glow": [
     "root-f"
    ]
   },
   {
    "name": "Point the way",
    "caption": "The root only knows who runs .com",
    "moves": [
     {
      "label": "Ask .com",
      "tone": "names",
      "path": [
       "root-f",
       "resolver"
      ]
     }
    ],
    "glow": [
     "root-f"
    ]
   },
   {
    "name": "Everywhere",
    "caption": "Each letter is many machines, sharing one address",
    "moves": [],
    "glow": [
     "root-a",
     "root-b",
     "root-c",
     "root-d",
     "root-e",
     "root-f",
     "root-g",
     "root-h",
     "root-i",
     "root-j",
     "root-k",
     "root-l",
     "root-m"
    ]
   },
   {
    "name": "Remember",
    "caption": "The resolver keeps the answer for two days",
    "moves": [],
    "glow": [
     "resolver"
    ]
   }
  ]
 },
 {
  "slug": "subnets",
  "menu": "Addresses",
  "title": "Subnets",
  "line": "A block of addresses, cut into smaller blocks.",
  "facts": [
   {
    "label": "/24",
    "value": "256 addresses"
   },
   {
    "label": "/25",
    "value": "128 addresses"
   },
   {
    "label": "/26",
    "value": "64 addresses"
   }
  ],
  "sources": [
   {
    "label": "RFC 4632",
    "url": "https://www.rfc-editor.org/rfc/rfc4632"
   },
   {
    "label": "RFC 950",
    "url": "https://www.rfc-editor.org/rfc/rfc950"
   }
  ],
  "steps": [
   {
    "name": "The block",
    "caption": "192.168.1.0/24 holds 256 addresses",
    "moves": [],
    "glow": [
     "block"
    ]
   },
   {
    "name": "Cut in half",
    "caption": "The office takes the first 128",
    "moves": [],
    "glow": [
     "a"
    ]
   },
   {
    "name": "Cut again",
    "caption": "Cameras get 64, guests get 64",
    "moves": [],
    "glow": [
     "b",
     "c"
    ]
   },
   {
    "name": "Inside",
    "caption": "Same block? Talk directly",
    "moves": [
     {
      "label": "Hi",
      "tone": "apps",
      "path": [
       "a",
       "block"
      ]
     }
    ],
    "glow": [
     "a"
    ]
   },
   {
    "name": "Between",
    "caption": "Another block? Go through the router",
    "moves": [
     {
      "label": "Hi",
      "tone": "apps",
      "path": [
       "a",
       "block",
       "router"
      ]
     },
     {
      "label": "Hi",
      "tone": "apps",
      "path": [
       "router",
       "block",
       "c"
      ]
     }
    ],
    "glow": [
     "router"
    ]
   },
   {
    "name": "Why",
    "caption": "Guests never see the cameras",
    "moves": [
     {
      "label": "Blocked",
      "tone": "lost",
      "path": [
       "c",
       "block"
      ]
     }
    ],
    "glow": [
     "b"
    ]
   }
  ]
 },
 {
  "slug": "nat",
  "menu": "Addresses",
  "title": "NAT",
  "line": "A whole home hides behind one public address.",
  "facts": [
   {
    "label": "Private",
    "value": "192.168.x.x"
   },
   {
    "label": "Public",
    "value": "One for the home"
   },
   {
    "label": "Remembers by",
    "value": "Port number"
   }
  ],
  "sources": [
   {
    "label": "RFC 3022",
    "url": "https://www.rfc-editor.org/rfc/rfc3022"
   },
   {
    "label": "RFC 1918",
    "url": "https://www.rfc-editor.org/rfc/rfc1918"
   }
  ],
  "steps": [
   {
    "name": "Inside",
    "caption": "Home addresses do not work outside",
    "moves": [],
    "glow": [
     "home",
     "phone"
    ]
   },
   {
    "name": "Ask",
    "caption": "The laptop asks for a page",
    "moves": [
     {
      "label": "From .10",
      "tone": "names",
      "path": [
       "home",
       "router"
      ]
     }
    ],
    "glow": [
     "router"
    ]
   },
   {
    "name": "Swap",
    "caption": "The router puts its own address on it",
    "moves": [],
    "glow": [
     "router",
     "table"
    ]
   },
   {
    "name": "Out",
    "caption": "The website sees only the router",
    "moves": [
     {
      "label": "From 192.0.2.7",
      "tone": "names",
      "path": [
       "router",
       "provider",
       "web"
      ]
     }
    ],
    "glow": [
     "web"
    ]
   },
   {
    "name": "Look up",
    "caption": "The answer returns, and the list says who asked",
    "moves": [
     {
      "label": "Page",
      "tone": "apps",
      "path": [
       "web",
       "provider",
       "router"
      ]
     }
    ],
    "glow": [
     "table"
    ]
   },
   {
    "name": "Deliver",
    "caption": "Back to the laptop",
    "moves": [
     {
      "label": "Page",
      "tone": "apps",
      "path": [
       "router",
       "home"
      ]
     }
    ],
    "glow": [
     "home"
    ]
   }
  ]
 },
 {
  "slug": "ports",
  "menu": "Addresses",
  "title": "Ports",
  "line": "One address, many numbered doors.",
  "facts": [
   {
    "label": "Doors",
    "value": "65,535"
   },
   {
    "label": "Web",
    "value": "443"
   },
   {
    "label": "Names",
    "value": "53"
   }
  ],
  "sources": [
   {
    "label": "RFC 6335",
    "url": "https://www.rfc-editor.org/rfc/rfc6335"
   },
   {
    "label": "IANA port list",
    "url": "https://www.iana.org/assignments/service-names-port-numbers"
   }
  ],
  "steps": [
   {
    "name": "One address",
    "caption": "The server has one address and many programs",
    "moves": [],
    "glow": [
     "server"
    ]
   },
   {
    "name": "Knock",
    "caption": "Door 443 is for sealed web pages",
    "moves": [
     {
      "label": "Door 443",
      "tone": "security",
      "path": [
       "home",
       "provider",
       "server"
      ]
     }
    ],
    "glow": [
     "server"
    ]
   },
   {
    "name": "Answer",
    "caption": "The web program answers",
    "moves": [
     {
      "label": "Page",
      "tone": "apps",
      "path": [
       "server",
       "provider",
       "home"
      ]
     }
    ],
    "glow": [
     "home"
    ]
   },
   {
    "name": "Reply door",
    "caption": "Your laptop picked a door too, 52411",
    "moves": [],
    "glow": [
     "home"
    ]
   },
   {
    "name": "Closed",
    "caption": "Door 22 stays shut to strangers",
    "moves": [
     {
      "label": "Door 22",
      "tone": "lost",
      "path": [
       "home",
       "provider",
       "server"
      ]
     }
    ],
    "glow": [
     "server"
    ]
   }
  ]
 },
 {
  "slug": "mac-addresses",
  "menu": "Addresses",
  "title": "MAC addresses",
  "line": "A number for the network chip, used only inside the building.",
  "facts": [
   {
    "label": "Length",
    "value": "6 bytes"
   },
   {
    "label": "First half",
    "value": "Who made it"
   },
   {
    "label": "Reaches",
    "value": "Only the next device"
   }
  ],
  "sources": [
   {
    "label": "RFC 7042",
    "url": "https://www.rfc-editor.org/rfc/rfc7042"
   },
   {
    "label": "IEEE",
    "url": "https://standards.ieee.org/products-programs/regauth/"
   }
  ],
  "steps": [
   {
    "name": "Built in",
    "caption": "Every network chip gets a number",
    "moves": [],
    "glow": [
     "chip"
    ]
   },
   {
    "name": "Send",
    "caption": "The laptop writes the printer’s number on it",
    "moves": [
     {
      "label": "To …53:09",
      "tone": "local",
      "path": [
       "home",
       "switch"
      ]
     }
    ],
    "glow": [
     "home"
    ]
   },
   {
    "name": "Learn",
    "caption": "The switch notes which cable the laptop is on",
    "moves": [],
    "glow": [
     "switch"
    ]
   },
   {
    "name": "Deliver",
    "caption": "Only the printer gets it",
    "moves": [
     {
      "label": "To …53:09",
      "tone": "local",
      "path": [
       "switch",
       "printer"
      ]
     }
    ],
    "glow": [
     "printer"
    ]
   },
   {
    "name": "Outside",
    "caption": "For the internet, it goes to the router",
    "moves": [
     {
      "label": "To …53:02",
      "tone": "local",
      "path": [
       "home",
       "switch",
       "router"
      ]
     }
    ],
    "glow": [
     "router"
    ]
   },
   {
    "name": "Stop",
    "caption": "Beyond the router, the number is dropped",
    "moves": [],
    "glow": [
     "router"
    ]
   }
  ]
 },
 {
  "slug": "keys",
  "menu": "Security",
  "title": "Keys",
  "line": "Two matching keys: one for everyone, one only for you.",
  "facts": [
   {
    "label": "Public",
    "value": "Locks"
   },
   {
    "label": "Private",
    "value": "Opens"
   },
   {
    "label": "Also",
    "value": "Private signs, public checks"
   }
  ],
  "sources": [
   {
    "label": "RFC 8017",
    "url": "https://www.rfc-editor.org/rfc/rfc8017"
   },
   {
    "label": "RFC 7748",
    "url": "https://www.rfc-editor.org/rfc/rfc7748"
   }
  ],
  "steps": [
   {
    "name": "Make two",
    "caption": "Your device makes a matching pair",
    "moves": [],
    "glow": [
     "private",
     "public"
    ]
   },
   {
    "name": "Share one",
    "caption": "Anyone may have the green key",
    "moves": [
     {
      "label": "Green key",
      "tone": "security",
      "path": [
       "home",
       "box",
       "friend"
      ]
     }
    ],
    "glow": [
     "public",
     "friend"
    ]
   },
   {
    "name": "Lock",
    "caption": "Your friend locks a message with it",
    "moves": [],
    "glow": [
     "friend",
     "box"
    ]
   },
   {
    "name": "Send",
    "caption": "On the way, nobody can open it",
    "moves": [
     {
      "label": "Locked",
      "tone": "security",
      "path": [
       "friend",
       "box",
       "home"
      ]
     }
    ],
    "glow": [
     "box"
    ]
   },
   {
    "name": "Open",
    "caption": "Only your red key opens it",
    "moves": [],
    "glow": [
     "private",
     "home"
    ]
   },
   {
    "name": "Never share",
    "caption": "The red key never travels",
    "moves": [],
    "glow": [
     "private"
    ]
   }
  ]
 },
 {
  "slug": "certificates",
  "menu": "Security",
  "title": "Certificates",
  "line": "A signed card that proves a website is who it says.",
  "facts": [
   {
    "label": "Lasts",
    "value": "Often 90 days"
   },
   {
    "label": "Signed by",
    "value": "An authority"
   },
   {
    "label": "Checked by",
    "value": "Your browser"
   }
  ],
  "sources": [
   {
    "label": "RFC 5280",
    "url": "https://www.rfc-editor.org/rfc/rfc5280"
   },
   {
    "label": "RFC 8555",
    "url": "https://www.rfc-editor.org/rfc/rfc8555"
   }
  ],
  "steps": [
   {
    "name": "Ask",
    "caption": "The site asks for a certificate",
    "moves": [
     {
      "label": "Sign me",
      "tone": "names",
      "path": [
       "web",
       "cert",
       "ca"
      ]
     }
    ],
    "glow": [
     "web",
     "ca"
    ]
   },
   {
    "name": "Prove",
    "caption": "It proves that it controls the name",
    "moves": [
     {
      "label": "Proof",
      "tone": "security",
      "path": [
       "ca",
       "cert",
       "web"
      ]
     }
    ],
    "glow": [
     "ca"
    ]
   },
   {
    "name": "Sign",
    "caption": "The authority signs the card",
    "moves": [
     {
      "label": "Certificate",
      "tone": "security",
      "path": [
       "ca",
       "cert",
       "web"
      ]
     }
    ],
    "glow": [
     "cert"
    ]
   },
   {
    "name": "Show",
    "caption": "The site shows it to every visitor",
    "moves": [
     {
      "label": "Certificate",
      "tone": "security",
      "path": [
       "web",
       "home"
      ]
     }
    ],
    "glow": [
     "web"
    ]
   },
   {
    "name": "Check",
    "caption": "Your browser knows that signature",
    "moves": [],
    "glow": [
     "home",
     "ca"
    ]
   },
   {
    "name": "Trust",
    "caption": "Names match, so the padlock appears",
    "moves": [],
    "glow": [
     "home"
    ]
   }
  ]
 },
 {
  "slug": "padlock",
  "menu": "Security",
  "title": "Padlock",
  "line": "What the lock in your browser promises, and what it does not.",
  "facts": [
   {
    "label": "Promises",
    "value": "Private, unchanged, right site"
   },
   {
    "label": "Does not promise",
    "value": "An honest site"
   },
   {
    "label": "Made by",
    "value": "TLS"
   }
  ],
  "sources": [
   {
    "label": "RFC 8446",
    "url": "https://www.rfc-editor.org/rfc/rfc8446"
   }
  ],
  "steps": [
   {
    "name": "Meet",
    "caption": "Browser and server agree on a key",
    "moves": [
     {
      "label": "Hello",
      "tone": "security",
      "path": [
       "home",
       "lock",
       "web"
      ]
     },
     {
      "label": "Hello",
      "tone": "security",
      "path": [
       "web",
       "lock",
       "home"
      ]
     }
    ],
    "glow": [
     "home",
     "web"
    ]
   },
   {
    "name": "Seal",
    "caption": "Everything travels inside a closed tube",
    "moves": [
     {
      "label": "Sealed",
      "tone": "security",
      "path": [
       "home",
       "lock",
       "web"
      ]
     }
    ],
    "glow": [
     "lock"
    ]
   },
   {
    "name": "Listen",
    "caption": "Someone on the Wi-Fi sees noise",
    "moves": [],
    "glow": [
     "watcher"
    ]
   },
   {
    "name": "Still visible",
    "caption": "They can see which site, not which page",
    "moves": [],
    "glow": [
     "watcher",
     "web"
    ]
   },
   {
    "name": "Careful",
    "caption": "A fake shop can have a padlock too",
    "moves": [],
    "glow": [
     "lock"
    ]
   }
  ]
 },
 {
  "slug": "vpns",
  "menu": "Security",
  "title": "VPNs",
  "line": "A closed tube to a server you trust, which speaks for you.",
  "facts": [
   {
    "label": "Hides from",
    "value": "The café and provider"
   },
   {
    "label": "Does not hide from",
    "value": "The VPN itself"
   },
   {
    "label": "Common kinds",
    "value": "WireGuard, IPsec"
   }
  ],
  "sources": [
   {
    "label": "RFC 4301",
    "url": "https://www.rfc-editor.org/rfc/rfc4301"
   },
   {
    "label": "WireGuard",
    "url": "https://www.wireguard.com/protocol/"
   }
  ],
  "steps": [
   {
    "name": "Before",
    "caption": "The café can see where you go",
    "moves": [],
    "glow": [
     "watcher",
     "home"
    ]
   },
   {
    "name": "Dig",
    "caption": "A sealed tube to the VPN server",
    "moves": [
     {
      "label": "Key",
      "tone": "security",
      "path": [
       "home",
       "provider",
       "vpn"
      ]
     },
     {
      "label": "Key",
      "tone": "security",
      "path": [
       "vpn",
       "provider",
       "home"
      ]
     }
    ],
    "glow": [
     "vpn"
    ]
   },
   {
    "name": "Inside",
    "caption": "Your request travels in the tube",
    "moves": [
     {
      "label": "Sealed",
      "tone": "security",
      "path": [
       "home",
       "provider",
       "vpn"
      ]
     }
    ],
    "glow": [
     "provider"
    ]
   },
   {
    "name": "Out",
    "caption": "The VPN asks the website for you",
    "moves": [
     {
      "label": "Page?",
      "tone": "names",
      "path": [
       "vpn",
       "web"
      ]
     }
    ],
    "glow": [
     "web"
    ]
   },
   {
    "name": "Seen as",
    "caption": "The website sees the VPN’s address",
    "moves": [
     {
      "label": "Page",
      "tone": "apps",
      "path": [
       "web",
       "vpn"
      ]
     }
    ],
    "glow": [
     "web",
     "vpn"
    ]
   },
   {
    "name": "Back",
    "caption": "The answer returns through the tube",
    "moves": [
     {
      "label": "Sealed",
      "tone": "security",
      "path": [
       "vpn",
       "provider",
       "home"
      ]
     }
    ],
    "glow": [
     "home"
    ]
   }
  ]
 },
 {
  "slug": "tor",
  "menu": "Security",
  "title": "Tor",
  "line": "Three helpers, and no one knows both you and the site.",
  "facts": [
   {
    "label": "Relays",
    "value": "3 in a row"
   },
   {
    "label": "Run by",
    "value": "Volunteers"
   },
   {
    "label": "Price",
    "value": "Slower"
   }
  ],
  "sources": [
   {
    "label": "Tor Project",
    "url": "https://support.torproject.org/"
   }
  ],
  "steps": [
   {
    "name": "Wrap",
    "caption": "Your message gets three locks, one inside another",
    "moves": [],
    "glow": [
     "onion",
     "home"
    ]
   },
   {
    "name": "Guard",
    "caption": "The first relay opens one, and knows you",
    "moves": [
     {
      "label": "Locked ×3",
      "tone": "security",
      "path": [
       "home",
       "guard"
      ]
     }
    ],
    "glow": [
     "guard"
    ]
   },
   {
    "name": "Middle",
    "caption": "The second knows neither end",
    "moves": [
     {
      "label": "Locked ×2",
      "tone": "security",
      "path": [
       "guard",
       "middle"
      ]
     }
    ],
    "glow": [
     "middle"
    ]
   },
   {
    "name": "Exit",
    "caption": "The third opens the last lock",
    "moves": [
     {
      "label": "Locked ×1",
      "tone": "security",
      "path": [
       "middle",
       "exit"
      ]
     }
    ],
    "glow": [
     "exit"
    ]
   },
   {
    "name": "Visit",
    "caption": "The site sees only the exit",
    "moves": [
     {
      "label": "Page?",
      "tone": "names",
      "path": [
       "exit",
       "web"
      ]
     }
    ],
    "glow": [
     "web"
    ]
   },
   {
    "name": "Return",
    "caption": "The answer is wrapped again on the way back",
    "moves": [
     {
      "label": "Page",
      "tone": "security",
      "path": [
       "web",
       "exit",
       "middle",
       "guard",
       "home"
      ]
     }
    ],
    "glow": [
     "home"
    ]
   }
  ]
 },
 {
  "slug": "ddos",
  "menu": "Security",
  "title": "DDoS",
  "line": "Thousands of hijacked gadgets knock at once, so nobody gets in.",
  "facts": [
   {
    "label": "Stands for",
    "value": "Distributed denial of service"
   },
   {
    "label": "Uses",
    "value": "Hijacked cameras, routers"
   },
   {
    "label": "Answer",
    "value": "Filter and spread"
   }
  ],
  "sources": [
   {
    "label": "RFC 4732",
    "url": "https://www.rfc-editor.org/rfc/rfc4732"
   }
  ],
  "steps": [
   {
    "name": "Hijack",
    "caption": "Badly protected gadgets are taken over",
    "moves": [],
    "glow": [
     "b1",
     "b2",
     "b3",
     "b4",
     "b5"
    ]
   },
   {
    "name": "Flood",
    "caption": "They all knock at the same second",
    "moves": [
     {
      "label": "Junk",
      "tone": "lost",
      "path": [
       "b1",
       "shield"
      ]
     },
     {
      "label": "Junk",
      "tone": "lost",
      "path": [
       "b2",
       "shield"
      ]
     },
     {
      "label": "Junk",
      "tone": "lost",
      "path": [
       "b3",
       "shield"
      ]
     },
     {
      "label": "Junk",
      "tone": "lost",
      "path": [
       "b4",
       "shield"
      ]
     }
    ],
    "glow": [
     "shield"
    ]
   },
   {
    "name": "Jam",
    "caption": "Real visitors cannot get through",
    "moves": [
     {
      "label": "Hello",
      "tone": "names",
      "path": [
       "you",
       "shield"
      ]
     }
    ],
    "glow": [
     "you"
    ]
   },
   {
    "name": "Filter",
    "caption": "A large network soaks up the junk",
    "moves": [],
    "glow": [
     "shield"
    ]
   },
   {
    "name": "Through",
    "caption": "Only real visitors pass",
    "moves": [
     {
      "label": "Hello",
      "tone": "names",
      "path": [
       "you",
       "shield",
       "web"
      ]
     },
     {
      "label": "Page",
      "tone": "apps",
      "path": [
       "web",
       "shield",
       "you"
      ]
     }
    ],
    "glow": [
     "web",
     "you"
    ]
   }
  ]
 },
 {
  "slug": "firewalls",
  "menu": "Security",
  "title": "Firewalls",
  "line": "A gatekeeper with a list of who may pass.",
  "facts": [
   {
    "label": "Looks at",
    "value": "Address, port, direction"
   },
   {
    "label": "Remembers",
    "value": "What you asked for"
   },
   {
    "label": "Default",
    "value": "Closed"
   }
  ],
  "sources": [
   {
    "label": "RFC 2979",
    "url": "https://www.rfc-editor.org/rfc/rfc2979"
   }
  ],
  "steps": [
   {
    "name": "Rule",
    "caption": "Out is fine. In needs an invitation",
    "moves": [],
    "glow": [
     "wall"
    ]
   },
   {
    "name": "Ask",
    "caption": "You ask a website for a page",
    "moves": [
     {
      "label": "Page?",
      "tone": "names",
      "path": [
       "home",
       "wall",
       "web"
      ]
     }
    ],
    "glow": [
     "home"
    ]
   },
   {
    "name": "Remember",
    "caption": "The firewall notes that you asked",
    "moves": [],
    "glow": [
     "wall"
    ]
   },
   {
    "name": "Let in",
    "caption": "The answer may pass",
    "moves": [
     {
      "label": "Page",
      "tone": "apps",
      "path": [
       "web",
       "wall",
       "home"
      ]
     }
    ],
    "glow": [
     "web"
    ]
   },
   {
    "name": "Turn away",
    "caption": "A stranger knocks, and nobody asked",
    "moves": [
     {
      "label": "Let me in",
      "tone": "lost",
      "path": [
       "stranger",
       "wall"
      ]
     }
    ],
    "glow": [
     "stranger"
    ]
   }
  ]
 },
 {
  "slug": "cookies",
  "menu": "The web",
  "title": "Cookies",
  "line": "A small note a site leaves with you, to know you next time.",
  "facts": [
   {
    "label": "Size",
    "value": "About 4 kB each"
   },
   {
    "label": "Sent",
    "value": "With every request"
   },
   {
    "label": "Read by",
    "value": "Only the site that set it"
   }
  ],
  "sources": [
   {
    "label": "RFC 6265",
    "url": "https://www.rfc-editor.org/rfc/rfc6265"
   }
  ],
  "steps": [
   {
    "name": "First visit",
    "caption": "The shop has never seen you",
    "moves": [
     {
      "label": "Page?",
      "tone": "names",
      "path": [
       "home",
       "web"
      ]
     }
    ],
    "glow": [
     "home"
    ]
   },
   {
    "name": "Note",
    "caption": "It sends a page and a small note",
    "moves": [
     {
      "label": "Cookie",
      "tone": "transport",
      "path": [
       "web",
       "home"
      ]
     }
    ],
    "glow": [
     "cookie"
    ]
   },
   {
    "name": "Keep",
    "caption": "Your browser keeps the note",
    "moves": [],
    "glow": [
     "home",
     "cookie"
    ]
   },
   {
    "name": "Show it",
    "caption": "Next time the note goes along",
    "moves": [
     {
      "label": "Page? + cookie",
      "tone": "transport",
      "path": [
       "home",
       "web"
      ]
     }
    ],
    "glow": [
     "web"
    ]
   },
   {
    "name": "Remember",
    "caption": "The shop finds your basket",
    "moves": [
     {
      "label": "8f3a?",
      "tone": "names",
      "path": [
       "web",
       "memory"
      ]
     },
     {
      "label": "Basket",
      "tone": "apps",
      "path": [
       "memory",
       "web"
      ]
     }
    ],
    "glow": [
     "memory"
    ]
   },
   {
    "name": "Welcome",
    "caption": "You are still signed in",
    "moves": [
     {
      "label": "Page",
      "tone": "apps",
      "path": [
       "web",
       "home"
      ]
     }
    ],
    "glow": [
     "home"
    ]
   }
  ]
 },
 {
  "slug": "caching",
  "menu": "The web",
  "title": "Caching",
  "line": "The fastest request is the one you never send.",
  "facts": [
   {
    "label": "Rule",
    "value": "Cache-Control"
   },
   {
    "label": "Check",
    "value": "ETag"
   },
   {
    "label": "Unchanged",
    "value": "304, no body"
   }
  ],
  "sources": [
   {
    "label": "RFC 9111",
    "url": "https://www.rfc-editor.org/rfc/rfc9111"
   },
   {
    "label": "RFC 9110",
    "url": "https://www.rfc-editor.org/rfc/rfc9110"
   }
  ],
  "steps": [
   {
    "name": "First time",
    "caption": "The page comes from far away",
    "moves": [
     {
      "label": "Page?",
      "tone": "names",
      "path": [
       "home",
       "edge",
       "origin"
      ]
     },
     {
      "label": "Page",
      "tone": "apps",
      "path": [
       "origin",
       "edge",
       "home"
      ]
     }
    ],
    "glow": [
     "origin"
    ]
   },
   {
    "name": "Keep",
    "caption": "Your browser puts a copy on its shelf",
    "moves": [
     {
      "label": "Copy",
      "tone": "apps",
      "path": [
       "home",
       "own"
      ]
     }
    ],
    "glow": [
     "own"
    ]
   },
   {
    "name": "Again",
    "caption": "Back so soon? Straight from the shelf",
    "moves": [
     {
      "label": "Copy",
      "tone": "apps",
      "path": [
       "own",
       "home"
      ]
     }
    ],
    "glow": [
     "own",
     "home"
    ]
   },
   {
    "name": "Too old",
    "caption": "After a while it asks: still the same?",
    "moves": [
     {
      "label": "Changed?",
      "tone": "names",
      "path": [
       "home",
       "edge"
      ]
     }
    ],
    "glow": [
     "edge"
    ]
   },
   {
    "name": "No",
    "caption": "A tiny answer: keep yours",
    "moves": [
     {
      "label": "304",
      "tone": "transport",
      "path": [
       "edge",
       "home"
      ]
     }
    ],
    "glow": [
     "home"
    ]
   }
  ]
 },
 {
  "slug": "cors",
  "menu": "The web",
  "title": "CORS",
  "line": "Your browser asks a site before letting another site read it.",
  "facts": [
   {
    "label": "Stands for",
    "value": "Cross-origin resource sharing"
   },
   {
    "label": "Enforced by",
    "value": "The browser"
   },
   {
    "label": "Header",
    "value": "Access-Control-Allow-Origin"
   }
  ],
  "sources": [
   {
    "label": "Fetch standard",
    "url": "https://fetch.spec.whatwg.org/#http-cors-protocol"
   }
  ],
  "steps": [
   {
    "name": "One page",
    "caption": "A shop page wants data from elsewhere",
    "moves": [],
    "glow": [
     "page"
    ]
   },
   {
    "name": "Ask",
    "caption": "The browser asks the weather site first",
    "moves": [
     {
      "label": "May shop read?",
      "tone": "names",
      "path": [
       "page",
       "gate",
       "api"
      ]
     }
    ],
    "glow": [
     "gate"
    ]
   },
   {
    "name": "Yes",
    "caption": "It says yes, so the page may read it",
    "moves": [
     {
      "label": "Yes",
      "tone": "security",
      "path": [
       "api",
       "gate"
      ]
     },
     {
      "label": "Weather",
      "tone": "apps",
      "path": [
       "api",
       "gate",
       "page"
      ]
     }
    ],
    "glow": [
     "api"
    ]
   },
   {
    "name": "Try the bank",
    "caption": "The same page tries your bank",
    "moves": [
     {
      "label": "Balance?",
      "tone": "names",
      "path": [
       "page",
       "gate",
       "bank"
      ]
     }
    ],
    "glow": [
     "bank"
    ]
   },
   {
    "name": "No",
    "caption": "No permission, so the browser hides the answer",
    "moves": [
     {
      "label": "Hidden",
      "tone": "lost",
      "path": [
       "bank",
       "gate"
      ]
     }
    ],
    "glow": [
     "gate"
    ]
   }
  ]
 },
 {
  "slug": "http2-or-3",
  "menu": "The web",
  "title": "HTTP/2 or 3",
  "line": "Same requests, but one lost piece no longer stops the rest.",
  "facts": [
   {
    "label": "HTTP/2",
    "value": "Over TCP"
   },
   {
    "label": "HTTP/3",
    "value": "Over QUIC, on UDP"
   },
   {
    "label": "Gain",
    "value": "Lost pieces hurt less"
   }
  ],
  "sources": [
   {
    "label": "RFC 9113",
    "url": "https://www.rfc-editor.org/rfc/rfc9113"
   },
   {
    "label": "RFC 9114",
    "url": "https://www.rfc-editor.org/rfc/rfc9114"
   }
  ],
  "steps": [
   {
    "name": "Together",
    "caption": "Both send many files over one connection",
    "moves": [
     {
      "label": "Files?",
      "tone": "names",
      "path": [
       "home",
       "lanes",
       "web"
      ]
     }
    ],
    "glow": [
     "lanes"
    ]
   },
   {
    "name": "Lose one",
    "caption": "One piece goes missing on the way",
    "moves": [
     {
      "label": "Lost",
      "tone": "lost",
      "path": [
       "web",
       "lanes"
      ]
     }
    ],
    "glow": [
     "lanes"
    ]
   },
   {
    "name": "HTTP/2 waits",
    "caption": "All files stop until it arrives again",
    "moves": [],
    "glow": [
     "home"
    ]
   },
   {
    "name": "HTTP/3 goes on",
    "caption": "Only that one file waits",
    "moves": [
     {
      "label": "Files",
      "tone": "apps",
      "path": [
       "web",
       "lanes",
       "home"
      ]
     }
    ],
    "glow": [
     "lanes",
     "home"
    ]
   },
   {
    "name": "Quick start",
    "caption": "HTTP/3 also shakes hands in one trip",
    "moves": [
     {
      "label": "Hello",
      "tone": "security",
      "path": [
       "home",
       "lanes",
       "web"
      ]
     },
     {
      "label": "Hello",
      "tone": "security",
      "path": [
       "web",
       "lanes",
       "home"
      ]
     }
    ],
    "glow": [
     "web"
    ]
   }
  ]
 },
 {
  "slug": "rendering",
  "menu": "The web",
  "title": "Rendering",
  "line": "How text from a server becomes a picture on your screen.",
  "facts": [
   {
    "label": "Order",
    "value": "Read, measure, paint"
   },
   {
    "label": "Smooth",
    "value": "60 pictures a second"
   },
   {
    "label": "Slowed by",
    "value": "Large scripts"
   }
  ],
  "sources": [
   {
    "label": "HTML standard",
    "url": "https://html.spec.whatwg.org/"
   }
  ],
  "steps": [
   {
    "name": "Read",
    "caption": "HTML becomes a tree of parts",
    "moves": [],
    "glow": [
     "html"
    ]
   },
   {
    "name": "Style",
    "caption": "CSS says how each part looks",
    "moves": [
     {
      "label": "CSS",
      "tone": "transport",
      "path": [
       "html",
       "layout"
      ]
     }
    ],
    "glow": [
     "layout"
    ]
   },
   {
    "name": "Measure",
    "caption": "Every box gets a size and a place",
    "moves": [],
    "glow": [
     "layout"
    ]
   },
   {
    "name": "Paint",
    "caption": "Colours, words and pictures are filled in",
    "moves": [
     {
      "label": "Boxes",
      "tone": "transport",
      "path": [
       "layout",
       "paint"
      ]
     }
    ],
    "glow": [
     "paint"
    ]
   },
   {
    "name": "Show",
    "caption": "The finished picture reaches the glass",
    "moves": [
     {
      "label": "Picture",
      "tone": "apps",
      "path": [
       "paint",
       "screen"
      ]
     }
    ],
    "glow": [
     "screen"
    ]
   },
   {
    "name": "Again",
    "caption": "You scroll, and it repeats",
    "moves": [],
    "glow": [
     "screen"
    ]
   }
  ]
 },
 {
  "slug": "arpanet",
  "menu": "History",
  "title": "ARPANET",
  "line": "Four computers in 1969, and the first word was half a word.",
  "facts": [
   {
    "label": "First message",
    "value": "29 October 1969"
   },
   {
    "label": "Places in 1969",
    "value": "4"
   },
   {
    "label": "Built by",
    "value": "ARPA and BBN"
   }
  ],
  "sources": [
   {
    "label": "RFC 1",
    "url": "https://www.rfc-editor.org/rfc/rfc1"
   },
   {
    "label": "Computer History Museum",
    "url": "https://www.computerhistory.org/internethistory/1960s/"
   }
  ],
  "steps": [
   {
    "name": "First box",
    "caption": "A refrigerator-sized router reaches Los Angeles",
    "moves": [],
    "glow": [
     "ucla"
    ]
   },
   {
    "name": "Second",
    "caption": "One month later, Stanford gets one",
    "moves": [],
    "glow": [
     "sri"
    ]
   },
   {
    "name": "Type",
    "caption": "They start to type LOGIN",
    "moves": [
     {
      "label": "L",
      "tone": "names",
      "path": [
       "ucla",
       "sri"
      ]
     }
    ],
    "glow": [
     "type"
    ]
   },
   {
    "name": "Again",
    "caption": "The second letter arrives",
    "moves": [
     {
      "label": "O",
      "tone": "names",
      "path": [
       "ucla",
       "sri"
      ]
     }
    ],
    "glow": [
     "sri"
    ]
   },
   {
    "name": "Crash",
    "caption": "Stanford’s computer crashes at the third",
    "moves": [
     {
      "label": "G",
      "tone": "lost",
      "path": [
       "ucla",
       "sri"
      ]
     }
    ],
    "glow": [
     "sri",
     "type"
    ]
   },
   {
    "name": "Four",
    "caption": "By December four places are joined",
    "moves": [
     {
      "label": "Hello",
      "tone": "apps",
      "path": [
       "ucsb",
       "ucla"
      ]
     },
     {
      "label": "Hello",
      "tone": "apps",
      "path": [
       "utah",
       "sri"
      ]
     }
    ],
    "glow": [
     "ucla",
     "sri",
     "ucsb",
     "utah"
    ]
   }
  ]
 },
 {
  "slug": "tcp-ip-1983",
  "menu": "History",
  "title": "TCP/IP, 1983",
  "line": "The day separate networks began to speak one language.",
  "facts": [
   {
    "label": "Switch day",
    "value": "1 January 1983"
   },
   {
    "label": "Before",
    "value": "NCP"
   },
   {
    "label": "Idea by",
    "value": "Vint Cerf and Bob Kahn"
   }
  ],
  "sources": [
   {
    "label": "RFC 801",
    "url": "https://www.rfc-editor.org/rfc/rfc801"
   },
   {
    "label": "RFC 9293",
    "url": "https://www.rfc-editor.org/rfc/rfc9293"
   }
  ],
  "steps": [
   {
    "name": "Islands",
    "caption": "Telephone lines, radio and satellite, each alone",
    "moves": [],
    "glow": [
     "arpa",
     "radio",
     "sat"
    ]
   },
   {
    "name": "Idea",
    "caption": "Put a translator between every two",
    "moves": [],
    "glow": [
     "g1",
     "g2"
    ]
   },
   {
    "name": "One envelope",
    "caption": "Everyone wraps data the same way",
    "moves": [
     {
      "label": "Packet",
      "tone": "routing",
      "path": [
       "arpa",
       "g1",
       "radio"
      ]
     }
    ],
    "glow": [
     "g1"
    ]
   },
   {
    "name": "Test",
    "caption": "1977: one message crosses all three",
    "moves": [
     {
      "label": "Packet",
      "tone": "routing",
      "path": [
       "arpa",
       "g1",
       "radio",
       "g2",
       "sat"
      ]
     }
    ],
    "glow": [
     "g2"
    ]
   },
   {
    "name": "Switch",
    "caption": "On 1 January 1983 everyone changes over",
    "moves": [],
    "glow": [
     "arpa"
    ]
   },
   {
    "name": "Internet",
    "caption": "A network of networks",
    "moves": [
     {
      "label": "Packet",
      "tone": "routing",
      "path": [
       "sat",
       "g2",
       "radio",
       "g1",
       "arpa"
      ]
     }
    ],
    "glow": [
     "arpa",
     "g1",
     "radio",
     "g2",
     "sat"
    ]
   }
  ]
 },
 {
  "slug": "the-web-1989",
  "menu": "History",
  "title": "The web, 1989",
  "line": "One idea at CERN: pages that point to other pages.",
  "facts": [
   {
    "label": "Idea",
    "value": "Tim Berners-Lee, March 1989"
   },
   {
    "label": "First site",
    "value": "info.cern.ch"
   },
   {
    "label": "Free for all",
    "value": "30 April 1993"
   }
  ],
  "sources": [
   {
    "label": "The 1989 proposal",
    "url": "https://www.w3.org/History/1989/proposal.html"
   },
   {
    "label": "The first website",
    "url": "http://info.cern.ch/"
   }
  ],
  "steps": [
   {
    "name": "Problem",
    "caption": "At CERN, notes were lost on many computers",
    "moves": [],
    "glow": [
     "cube"
    ]
   },
   {
    "name": "Idea",
    "caption": "Let one page point to another",
    "moves": [],
    "glow": [
     "pages"
    ]
   },
   {
    "name": "Build",
    "caption": "One black computer becomes the first server",
    "moves": [],
    "glow": [
     "cube"
    ]
   },
   {
    "name": "Click",
    "caption": "Follow a link, and the page comes",
    "moves": [
     {
      "label": "Page?",
      "tone": "names",
      "path": [
       "world",
       "pages",
       "cube"
      ]
     },
     {
      "label": "Page",
      "tone": "apps",
      "path": [
       "cube",
       "pages",
       "world"
      ]
     }
    ],
    "glow": [
     "pages"
    ]
   },
   {
    "name": "Give away",
    "caption": "In 1993 CERN makes it free for everyone",
    "moves": [],
    "glow": [
     "world"
    ]
   }
  ]
 }
];
