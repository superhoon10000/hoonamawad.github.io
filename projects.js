// To add project media, put the image in this folder and set its file name and alt text in covers.
const covers = {
  "buddy": [
    "interview/dashboard.webp",
    "Interview Buddy dashboard with three practice modes"
  ],
  "rays": [
    "raytrace.png",
    "A lidded pot and the reflection of a skull in a mirror"
  ],
  "chess": [
    "media/chess.webp",
    "Chess engine with both black knights developed and White pawns on d4 and e5"
  ],
  "editor": [
    "motion.jpg",
    "Keyframed objects in the scene editor"
  ],
  "dragon": [
    "dragon-0.png",
    "Dragon sprite used in Hello Dragon"
  ],
  "vision": [],
  "nlp": [],
  "models": [],
  "blackjack": [],
  "cards": [],
  "ticketing": [],
  "network": [],
  "blockchain": [],
  "lexer": [],
  "office": [],
  "linux": [],
  "soundwave": [],
  "grid": [
    "media/gridworld.webp",
    "Gridworld policy trace around the blocked center cell to the bonus goal"
  ]
}
const projects = [
  {
    "id": "buddy",
    "title": "Interview Buddy",
    "tags": [
      "Web",
      "AI"
    ],
    "tools": "React, Node.js, Firestore, GitHub Actions",
    "context": "Senior capstone · 2026",
    "repo": "Interview-Buddy",
    "summary": "A technical interview practice platform with AI feedback and skill-based rankings.",
    "details": [
      [
        "My contribution",
        "I authored 39 merged pull requests over five sprints. I connected the Express API to Firestore and built the question selection logic for 1,540 prompts across three practice modes. I also rewrote 147 quiz questions that gave away the answer."
      ],
      [
        "Counting questions without a round trip",
        "Selecting several topics could count the same question twice. I built a local index that counts each match once and checked the results against the backend across 624 filter combinations. A Cloud Function invalidates cached metadata when the catalog changes."
      ],
      [
        "Feedback and rankings",
        "I integrated rubric-based AI grading, added retries for failed evaluations, and tested strong, partial, and incorrect answers with repeatable provider responses. I weighted Elo updates by difficulty and interview length, then used Firestore transactions to keep friend relationships consistent."
      ],
      [
        "History and analytics",
        "I built the history and results views and added date filtering. Analytics now requests session summaries so the dashboard can show long-term trends without fetching every answer."
      ],
      [
        "Testing and deployment",
        "I added a 16-case Firestore access-control test matrix and integration tests for friends and rankings. I built GitHub Actions workflows to deploy the frontend to Firebase Hosting and the API to Google Cloud Run."
      ]
    ]
  },
  {
    "id": "rays",
    "title": "C++ Ray Tracer",
    "tags": [
      "Graphics"
    ],
    "tools": "C++, GLM, BVH",
    "context": "Computer graphics · Fall 2026",
    "summary": "A recursive renderer with reflections, refraction, and a 476.85× speedup on the scene shown.",
    "details": [
      [
        "Finding the nearest surface",
        "I extended a course scene editor with ray–triangle intersection and a bounding volume hierarchy (BVH). The hierarchy groups nearby triangles. When a ray misses a bounding box, the renderer can skip every triangle inside it."
      ],
      [
        "What the slider shows",
        "Ray casting computes direct light at the first surface hit. Ray tracing follows secondary rays. Slide the divider to see the skull appear in the mirror and the shadow extend across the wooden table."
      ],
      [
        "Measuring the speedup",
        "I timed two ways of finding intersections in the ray tracer. Brute force checks triangles individually. The BVH skips whole groups of triangles, reducing the render time from over two and a half hours to under 20 seconds. The 476.85:1 ratio compares those two searches within ray tracing."
      ]
    ]
  },
  {
    "id": "chess",
    "title": "Python Chess Engine",
    "tags": [
      "AI",
      "Games"
    ],
    "tools": "Python, Pygame, Minimax",
    "context": "Artificial intelligence · Spring 2026",
    "repo": "Chess_Engine_481",
    "summary": "A playable chess game with an AI opponent powered by minimax and alpha-beta pruning.",
    "details": [
      [
        "Playing a turn",
        "You play White. Clicking a piece highlights its legal destinations. The engine simulates each candidate on a copy of the board and rejects moves that leave your king in check. It handles castling, automatic queen promotion, checkmate, and stalemate."
      ],
      [
        "Choosing a reply",
        "Black searches three plies by default, scoring both material and piece placement. I used alpha-beta pruning to skip branches that cannot change the decision. Trying captures and castling early reduced the search from 10,459 to 1,530 nodes in a sample middlegame position."
      ]
    ]
  },
  {
    "id": "editor",
    "title": "OpenGL Scene Editor",
    "tags": [
      "Graphics"
    ],
    "tools": "C++, OpenGL, GLSL, GLM",
    "context": "Computer graphics · Fall 2026",
    "summary": "Camera controls, mesh loading, textured materials, and keyframe animation in a 3D editor.",
    "details": [
      [
        "Geometry and cameras",
        "I extended the course editor with orbit, pan, and zoom controls and an OBJ parser for triangle meshes. I worked with vertex positions, faces, normals, and texture coordinates to get models from a text file onto the screen."
      ],
      [
        "Materials",
        "I implemented per-corner UV mapping, bilinear sampling, and Phong lighting. To keep cylindrical textures from stretching across a seam, I adjusted coordinates on triangles that straddle the wrap point."
      ],
      [
        "Keyframes",
        "I animated several objects on a five-second timeline, changing position, rotation, and scale. The clip shows two passes through the scene in the editor."
      ]
    ]
  },
  {
    "id": "voice",
    "title": "Voice-Enabled Document Assistant",
    "tags": [
      "AI"
    ],
    "tools": "Python, Whisper, LangChain, Chroma, pyttsx3",
    "context": "Applied AI · Fall 2026",
    "summary": "Ask a question about a course syllabus and hear an answer with a page reference.",
    "details": [
      [
        "From speech to a source page",
        "I used Whisper to transcribe a microphone recording locally. The assistant searches a Chroma index for related passages from the PDF and sends those passages to a language model with the question."
      ],
      [
        "Checking the answer",
        "I compared answers about office hours, grading, and exams with the original pages. The model gave the correct grade weights but missed a participation rule, even with the relevant passage available."
      ],
      [
        "Spoken replies",
        "I connected the same retrieval pipeline to pyttsx3 for playback and WAV export. I saved the text and page references alongside each result so I could check transcription and retrieval separately."
      ]
    ]
  },
  {
    "id": "grid",
    "title": "Gridworld Policy Iteration",
    "tags": [
      "AI"
    ],
    "tools": "Python, NumPy, Matplotlib",
    "context": "Applied AI · Fall 2026",
    "summary": "A navigation experiment showing when a safer route is worth more than a larger reward.",
    "details": [
      [
        "Choosing a destination",
        "I implemented policy evaluation and improvement in a course-provided grid and viewer. Each step costs one point. The yellow goal pays 15 points and the other goals pay 10. The black square blocks movement."
      ],
      [
        "What changed with uncertainty",
        "With reliable movement, the policy led to the bonus in six steps. At 20% and 50% movement noise, it favored the nearer goal four steps to the right. The plotted paths follow the preferred actions. An actual move can slip sideways."
      ]
    ]
  },
  {
    "id": "bench",
    "title": "C++ Performance Benchmarks",
    "tags": [
      "Systems"
    ],
    "tools": "C++, STL, Linux",
    "context": "Data structures · C++",
    "summary": "I measured how input size and memory use affect five sorting algorithms and three standard library containers.",
    "details": [
      [
        "Sorting a million integers",
        "I compared five sorts on inputs from 1,000 to 1,000,000 integers. I recorded CPU time separately from file I/O and tracked allocation totals. Heap sort was fastest on the largest input in this run."
      ],
      [
        "Changing the operation",
        "In a separate exercise, I timed 150 million appends. A vector took 6 seconds, a deque 20, and a list 28. Inserting at the front reverses the tradeoff because a vector must move existing elements. These timings describe the original runs on their respective machines."
      ]
    ]
  },
  {
    "id": "vision",
    "title": "Computer Vision & OCR",
    "tags": [
      "AI"
    ],
    "tools": "Python, PyTorch, YOLO, Tesseract, Chroma",
    "context": "Applied AI · Fall 2026",
    "summary": "A handwriting model, a receipt reader, and an object detector tested on real images.",
    "details": [
      [
        "When every digit looked like a seven",
        "My first pass classified all four phone photos as 7. Shadows on the paper were showing up as ink. Correcting uneven lighting and preserving thin strokes let the final model recognize all four digits."
      ],
      [
        "Comparing two networks",
        "On 10,000 held-out MNIST examples, my baseline recognized 9,875 digits. A deeper network with batch normalization, dropout, and image augmentation recognized 9,947."
      ],
      [
        "Locating objects",
        "I ran a pretrained YOLOv5su detector on a sample photo. It drew boxes around all three subjects, a person, a dog, and a cat, with no extra detections on that image. I also evaluated a pretrained ResNet-50 classifier across 90 animal categories."
      ],
      [
        "Reading receipts",
        "I checked Tesseract output against hand-transcribed receipts. With the matching reference text available to a retrieval-assisted correction step, exact subtotal matches went from four to five out of seven."
      ]
    ]
  },
  {
    "id": "nlp",
    "title": "News Topic Classification",
    "tags": [
      "AI"
    ],
    "tools": "Python, LangChain, TF-IDF",
    "context": "Applied AI · Fall 2026",
    "summary": "I compared a trained neural network with a zero-shot language model on the same 200 articles.",
    "details": [
      [
        "A matched test",
        "I trained a multilayer perceptron on 120,000 AG News articles using TF-IDF features. I then sampled 50 held-out articles from each of four categories and gave both models the same titles and descriptions."
      ],
      [
        "Where they disagreed",
        "The trained classifier got six more articles right. The language model supplied a short explanation for each prediction and took about 1.10 seconds per article. Stories about tech companies often straddled the business and technology categories."
      ]
    ]
  },
  {
    "id": "models",
    "title": "Data Processing & Machine Learning",
    "tags": [
      "AI",
      "Systems"
    ],
    "tools": "Python, NumPy, scikit-learn",
    "context": "Applied AI · Fall 2026",
    "summary": "Python and NumPy processing benchmarks, gas-property regression, and Iris classification and clustering.",
    "details": [
      [
        "Measuring preprocessing",
        "I compared list-based Python with NumPy on 420,000 rows of gas-property data. In a local timing run, vectorized normalization and outlier filtering took 0.083 seconds versus 1.147 seconds for lists. Loading the CSV was measured separately."
      ],
      [
        "Model experiments",
        "I evaluated regression on a held-out split of gas-property data and compared supervised classification with K-means clustering on Iris flowers."
      ]
    ]
  },
  {
    "id": "blackjack",
    "title": "Blackjack",
    "tags": [
      "Games"
    ],
    "tools": "Ruby, Minitest, Rake",
    "context": "Game design · Fall 2026",
    "summary": "A command-line card game with persistent player balances and multi-deck play.",
    "details": [
      [
        "From wager to settlement",
        "I extended the card library for blackjack scoring and an eight-deck shoe. The game collects bets, deals the dealer’s hidden card, handles hit and stand decisions, and settles each hand."
      ],
      [
        "Persistence",
        "I worked on saving player balances between sessions and diagnosing differences in save paths between Windows and Unix tests."
      ]
    ]
  },
  {
    "id": "cards",
    "title": "Playing Cards Library",
    "tags": [
      "Games"
    ],
    "tools": "Ruby, Minitest",
    "context": "Game design · Fall 2026",
    "summary": "Reusable card, hand, and deck classes for building tabletop games.",
    "details": [
      [
        "Reusable rules",
        "I represented the 52-card deck as rank and suit combinations. The library supports iteration, shuffling, cutting near the center, dealing, and combining decks. Blackjack builds on these operations."
      ]
    ]
  },
  {
    "id": "dragon",
    "title": "Hello Dragon",
    "tags": [
      "Games"
    ],
    "tools": "Ruby, DragonRuby",
    "context": "Game design · Fall 2026",
    "summary": "A 15-second flying game with animated sprites and obstacle collisions.",
    "details": [
      [
        "Movement",
        "I normalized the keyboard input vector so diagonal flight stays at the same speed as horizontal flight. The six-frame sprite turns to match the direction of travel."
      ],
      [
        "Collision and replay",
        "Before each movement, the game saves the last safe position. Hitting a block restores that position. A 900-tick countdown ends the round, and the player can restart with the space bar."
      ]
    ]
  },
  {
    "id": "office",
    "title": "After Hours — Office Quest",
    "tags": [
      "Games",
      "Web"
    ],
    "tools": "JavaScript, React",
    "context": "Interview Buddy · Fall 2026",
    "repo": "Interview-Buddy/pull/150",
    "summary": "A hidden pixel-art interview game inside the Interview Buddy dashboard.",
    "details": [
      [
        "An optional game",
        "I built a keyboard-controlled office where players explore and complete interview challenges. A key sequence on the signed-in dashboard unlocks it."
      ],
      [
        "Keeping progress separate",
        "I loaded the game on demand and isolated it from interview scores, saved sessions, and the regular dashboard."
      ]
    ]
  },
  {
    "id": "ticketing",
    "title": "Movie Theater Ticketing",
    "tags": [
      "Web"
    ],
    "tools": "PHP, MySQL, PDO",
    "context": "Database systems",
    "summary": "A database-backed workflow for buying, viewing, and refunding movie tickets.",
    "details": [
      [
        "Purchase and refund",
        "I connected the PHP purchase and refund flows to relational tables and MySQL stored procedures. I traced how refunding a ticket affected whether that seat could be bought again."
      ],
      [
        "Reproducible data",
        "I worked with schema definitions and seed scripts to populate a test database and inspect ticket records while debugging the purchase flow."
      ]
    ]
  },
  {
    "id": "network",
    "title": "Server Failover Simulation",
    "tags": [
      "Systems"
    ],
    "tools": "Python, UDP sockets, Wireshark",
    "context": "Computer communications · Spring 2026",
    "summary": "A UDP router keeps a text service available as its primary server goes offline and recovers.",
    "details": [
      [
        "Following a request",
        "In our team simulation, the client sends lowercase text and gets an uppercase reply. The router keeps track of pending requests by ID so it can retry a request during a switch. Timestamped logs show which server answered."
      ],
      [
        "Waiting for a stable recovery",
        "The router watches for heartbeat messages. If the primary stops responding, the backup takes over. A short stability window prevents the router from switching back on the first sign of recovery."
      ],
      [
        "Reading HTTP traffic",
        "In a separate Wireshark exercise, we examined five packet captures. I traced a conditional GET from the browser’s If-Modified-Since header to the server’s 304 Not Modified response and checked that the server omitted the document body."
      ]
    ]
  },
  {
    "id": "blockchain",
    "title": "Blockchain & Consensus",
    "tags": [
      "Systems"
    ],
    "tools": "Java, Collections",
    "context": "Blockchain technologies · Fall 2026",
    "summary": "Three Java projects on transaction validation, peer consensus, and competing chains.",
    "details": [
      [
        "ScroogeCoin",
        "I worked on verifying signatures, preventing double spending, checking transaction inputs and outputs, tracking unspent outputs, and selecting valid transactions when dependencies affect their order."
      ],
      [
        "Networks and forks",
        "I implemented a compliant node for a simulated trust network with unreliable peers, then worked on block validation and maintaining separate transaction state across competing branches."
      ]
    ]
  },
  {
    "id": "lexer",
    "title": "C++ Lexical Analyzer",
    "tags": [
      "Systems"
    ],
    "tools": "C++, File I/O",
    "context": "Compilers and languages · Fall 2024",
    "repo": "Compilers-And-Languages-Project-1",
    "summary": "A two-stage program that turns source text into categorized tokens.",
    "details": [
      [
        "Preprocessing and scanning",
        "I removed comments and excess whitespace before scanning the cleaned file. The analyzer distinguishes identifiers, keywords, literals, operators, and separators and writes the token stream to a separate file."
      ]
    ]
  },
  {
    "id": "linux",
    "title": "Linux Game Server",
    "tags": [
      "Systems",
      "Games"
    ],
    "tools": "Ubuntu, SteamCMD, Python",
    "context": "Personal project · 2026",
    "summary": "A dedicated Project Zomboid server with mod synchronization and network diagnostics.",
    "details": [
      [
        "Hosting and maintenance",
        "I set up a dedicated server on an Ubuntu laptop, managed mod lists for separate server configurations, and worked on update and launch automation."
      ],
      [
        "Diagnosing connections",
        "I used socket inspection and packet captures to check UDP traffic during discovery and gameplay and reviewed server logs to narrow down mod conflicts."
      ]
    ]
  },
  {
    "id": "soundwave",
    "title": "Soundwave",
    "tags": [
      "Web"
    ],
    "tools": "React, Node.js, PostgreSQL",
    "context": "Brief team handoff · Fall 2026",
    "repo": "Soundwave-Live-Version",
    "summary": "A short handoff on an existing self-hosted music streaming application.",
    "details": [
      [
        "Scope of involvement",
        "Our team received Soundwave when the application was already mostly complete. We worked with it briefly during the capstone handoff. The original team built the core streaming application."
      ]
    ]
  }
]
