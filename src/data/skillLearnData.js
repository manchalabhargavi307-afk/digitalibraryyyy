// Structured data for SkillLearn: Programming Languages & Upcoming Skills

export const programmingLanguageTracks = [
  {
    id: 'python',
    name: 'Python',
    shortTag: 'PY',
    tagline: 'Data Science, AI & Rapid Scripting',
    level: 'Core Language',
    runtimeNote: 'Executes natively in browser via Pyodide WebAssembly (Python 3.12).',
    cheatSheet: [
      {
        title: 'List & Dict Comprehensions',
        code: `squares = [x**2 for x in range(10) if x % 2 == 0]\nword_len = {w: len(w) for w in ["data", "cloud", "ai"]}`,
        note: 'Concise, Pythonic transformations over iterables.'
      },
      {
        title: 'Functions, *args & Type Hints',
        code: `def normalize(vals: list[float]) -> list[float]:\n    lo, hi = min(vals), max(vals)\n    return [(v - lo) / (hi - lo) for v in vals]`,
        note: 'Type annotations improve readability and IDE tooling.'
      },
      {
        title: 'Unpacking, Zip & Enumerate',
        code: `for idx, (name, score) in enumerate(zip(names, scores), start=1):\n    print(f"{idx}. {name}: {score:.2f}")`,
        note: 'Avoid manual index counters with enumerate() and zip().'
      },
      {
        title: 'Context Managers & Error Handling',
        code: `try:\n    result = 100 / divisor\nexcept ZeroDivisionError as err:\n    print(f"Handled: {err}")`,
        note: 'Use try/except and with-blocks for safe resource cleanup.'
      }
    ],
    challenges: [
      {
        id: 'py-ch-1',
        title: 'Moving Average Anomaly Detector',
        difficulty: 'Easy',
        prompt: 'Given a list of hourly CPU metrics, compute a 3-point moving average and flag indices where CPU exceeds the moving average by more than 20%.',
        hint: 'Slice windows with metrics[i-2:i+1] and compare metrics[i] > avg * 1.2.',
        starterSnippet: `metrics = [42, 45, 44, 78, 46, 48, 91, 50]\n# Compute 3-point moving average & detect spikes`,
        playgroundCode: `# SkillLearn Python Challenge: Moving Average Anomaly Detector
metrics = [42, 45, 44, 78, 46, 48, 91, 50]

def detect_spikes(series, window=3, threshold=1.20):
    anomalies = []
    for i in range(window - 1, len(series)):
        win = series[i - window + 1 : i + 1]
        avg = sum(win) / len(win)
        if series[i] > avg * threshold:
            anomalies.append((i, series[i], round(avg, 2)))
    return anomalies

spikes = detect_spikes(metrics)
print("CPU Metrics:", metrics)
print("Detected Spikes (index, value, moving_avg):", spikes)
`
      },
      {
        id: 'py-ch-2',
        title: 'Top-K Frequent Tags Counter',
        difficulty: 'Medium',
        prompt: 'Count the frequency of topic tags across student submissions and return the top 3 most frequent tags sorted by count descending.',
        hint: 'Use collections.Counter(tags).most_common(k) or sort a frequency dictionary.',
        starterSnippet: `from collections import Counter\ntags = ["python", "sql", "ai", "python", "cloud", "ai", "python"]`,
        playgroundCode: `# SkillLearn Python Challenge: Top-K Frequent Tags
from collections import Counter

tags = ["python", "sql", "ai", "python", "cloud", "ai", "python", "docker", "sql", "ai", "mlops"]

def top_k_tags(items, k=3):
    counts = Counter(items)
    return counts.most_common(k)

print("All Tag Counts:", dict(Counter(tags)))
print("Top 3 Tags:", top_k_tags(tags, 3))
`
      },
      {
        id: 'py-ch-3',
        title: 'Matrix Cosine Similarity (NumPy)',
        difficulty: 'Hard',
        prompt: 'Compute the cosine similarity between a query embedding vector and a matrix of document embeddings using NumPy.',
        hint: 'cosine(a, b) = np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)).',
        starterSnippet: `import numpy as np\nquery = np.array([0.8, 0.2, 0.5])\ndocs = np.array([[0.9, 0.1, 0.4], [0.1, 0.9, 0.2]])`,
        playgroundCode: `# SkillLearn Python Challenge: Vector Cosine Similarity with NumPy
import numpy as np

query = np.array([0.8, 0.2, 0.5])
docs = np.array([
    [0.9, 0.1, 0.4],  # Doc 0: AI & Data Science
    [0.1, 0.9, 0.2],  # Doc 1: Frontend Styling
    [0.7, 0.3, 0.6],  # Doc 2: Machine Learning
])

def rank_documents(q, matrix):
    dots = matrix @ q
    norms = np.linalg.norm(matrix, axis=1) * np.linalg.norm(q)
    scores = dots / norms
    ranked = sorted(enumerate(scores), key=lambda x: x[1], reverse=True)
    return ranked

for doc_id, score in rank_documents(query, docs):
    print(f"Doc {doc_id}: cosine_similarity = {score:.4f}")
`
      }
    ]
  },
  {
    id: 'sql',
    name: 'SQL',
    shortTag: 'SQL',
    tagline: 'Relational Queries, Window Functions & Analytics',
    level: 'Core Language',
    runtimeNote: 'Executes real SQLite SQL queries inside Pyodide via Python sqlite3.',
    cheatSheet: [
      {
        title: 'Filtering, Grouping & HAVING',
        code: `SELECT dept, AVG(gpa) AS avg_gpa\nFROM students\nWHERE year >= 2\nGROUP BY dept\nHAVING AVG(gpa) >= 8.5;`,
        note: 'WHERE filters rows before grouping; HAVING filters aggregated groups.'
      },
      {
        title: 'INNER & LEFT JOINs',
        code: `SELECT s.name, p.project_title\nFROM students s\nLEFT JOIN projects p ON s.id = p.student_id;`,
        note: 'LEFT JOIN preserves all students even without matching projects.'
      },
      {
        title: 'Window Functions (RANK / ROW_NUMBER)',
        code: `SELECT name, dept, gpa,\n       RANK() OVER (PARTITION BY dept ORDER BY gpa DESC) AS dept_rank\nFROM students;`,
        note: 'Compute rankings and running totals without collapsing rows.'
      },
      {
        title: 'Common Table Expressions (CTEs)',
        code: `WITH top_performers AS (\n  SELECT * FROM students WHERE gpa >= 9.0\n)\nSELECT dept, COUNT(*) FROM top_performers GROUP BY dept;`,
        note: 'CTEs break complex analytical queries into readable stages.'
      }
    ],
    challenges: [
      {
        id: 'sql-ch-1',
        title: 'Department Average GPA Leaderboard',
        difficulty: 'Easy',
        prompt: 'Write a SQL query to compute the student count and rounded average GPA per department, sorted by average GPA descending.',
        hint: 'Use GROUP BY dept, COUNT(*), ROUND(AVG(gpa), 2), and ORDER BY avg_gpa DESC.',
        starterSnippet: `SELECT dept, COUNT(*) AS total, ROUND(AVG(gpa), 2) AS avg_gpa\nFROM students\nGROUP BY dept\nORDER BY avg_gpa DESC;`,
        playgroundCode: `# SkillLearn SQL Challenge: Department GPA Leaderboard (Live SQLite in Pyodide)
import sqlite3
import pandas as pd

conn = sqlite3.connect(":memory:")
conn.executescript("""
CREATE TABLE students (id INT, name TEXT, dept TEXT, gpa REAL);
INSERT INTO students VALUES
  (1, 'Bhargavi', 'Data Science', 9.4),
  (2, 'Aarav', 'Data Science', 8.8),
  (3, 'Divya', 'Cloud Computing', 9.1),
  (4, 'Chirag', 'Cloud Computing', 8.5),
  (5, 'Eshwar', 'AI & ML', 9.2);
""")

query = """
SELECT dept,
       COUNT(*) AS student_count,
       ROUND(AVG(gpa), 2) AS avg_gpa
FROM students
GROUP BY dept
ORDER BY avg_gpa DESC;
"""

df = pd.read_sql_query(query, conn)
print("=== SQL Query Result ===")
print(df.to_string(index=False))
`
      },
      {
        id: 'sql-ch-2',
        title: 'Rank Top Student Per Department (Window Function)',
        difficulty: 'Medium',
        prompt: 'Use a window function (RANK or ROW_NUMBER) with PARTITION BY dept to find the #1 GPA student in each department.',
        hint: 'Wrap RANK() OVER (PARTITION BY dept ORDER BY gpa DESC) in a CTE and filter WHERE rnk = 1.',
        starterSnippet: `WITH ranked AS (\n  SELECT name, dept, gpa,\n         RANK() OVER (PARTITION BY dept ORDER BY gpa DESC) AS rnk\n  FROM students\n)\nSELECT * FROM ranked WHERE rnk = 1;`,
        playgroundCode: `# SkillLearn SQL Challenge: Window Function Top Student Per Dept (Live SQLite)
import sqlite3
import pandas as pd

conn = sqlite3.connect(":memory:")
conn.executescript("""
CREATE TABLE students (id INT, name TEXT, dept TEXT, gpa REAL);
INSERT INTO students VALUES
  (1, 'Bhargavi', 'Data Science', 9.4),
  (2, 'Aarav', 'Data Science', 8.8),
  (3, 'Divya', 'Cloud Computing', 9.1),
  (4, 'Chirag', 'Cloud Computing', 8.5),
  (5, 'Eshwar', 'AI & ML', 9.2),
  (6, 'Kiran', 'AI & ML', 8.9);
""")

query = """
WITH ranked AS (
  SELECT name, dept, gpa,
         RANK() OVER (PARTITION BY dept ORDER BY gpa DESC) AS dept_rank
  FROM students
)
SELECT name, dept, gpa, dept_rank
FROM ranked
WHERE dept_rank = 1
ORDER BY gpa DESC;
"""

df = pd.read_sql_query(query, conn)
print("=== Top Student Per Department ===")
print(df.to_string(index=False))
`
      },
      {
        id: 'sql-ch-3',
        title: 'Monthly Cloud Spend Running Total',
        difficulty: 'Hard',
        prompt: 'Calculate the cumulative (running) cloud billing total across months using SUM() OVER (ORDER BY month).',
        hint: 'Use SUM(cost_usd) OVER (ORDER BY month ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW).',
        starterSnippet: `SELECT month, cost_usd,\n       SUM(cost_usd) OVER (ORDER BY month) AS cumulative_usd\nFROM cloud_billing;`,
        playgroundCode: `# SkillLearn SQL Challenge: Cumulative Cloud Spend (Live SQLite)
import sqlite3
import pandas as pd

conn = sqlite3.connect(":memory:")
conn.executescript("""
CREATE TABLE cloud_billing (month TEXT, service TEXT, cost_usd REAL);
INSERT INTO cloud_billing VALUES
  ('2026-01', 'EC2', 420.50),
  ('2026-02', 'EC2', 465.00),
  ('2026-03', 'EC2', 510.25),
  ('2026-04', 'EC2', 490.00);
""")

query = """
SELECT month,
       cost_usd,
       ROUND(SUM(cost_usd) OVER (ORDER BY month), 2) AS cumulative_usd
FROM cloud_billing;
"""

df = pd.read_sql_query(query, conn)
print("=== Cumulative Cloud Spend ===")
print(df.to_string(index=False))
`
      }
    ]
  },
  {
    id: 'java',
    name: 'Java',
    shortTag: 'JAVA',
    tagline: 'Enterprise Backend, OOP & Data Structures',
    level: 'Backend & DSA',
    runtimeNote: 'Opens in our browser runner with Java reference code + executable Pyodide test harness.',
    cheatSheet: [
      {
        title: 'Records & Immutable Data Models (Java 17+)',
        code: `public record Student(String name, String roll, double gpa) {}\nvar s = new Student("Bhargavi", "24102A030088", 9.4);`,
        note: 'Records auto-generate constructors, getters, equals, hashCode, and toString.'
      },
      {
        title: 'Collections & HashMap Frequency',
        code: `Map<String, Integer> freq = new HashMap<>();\nfor (String w : words) {\n    freq.merge(w, 1, Integer::sum);\n}`,
        note: 'Map.merge() cleanly increments counts without boilerplate null checks.'
      },
      {
        title: 'Streams API Filter & Collect',
        code: `List<String> honorRoll = students.stream()\n    .filter(s -> s.gpa() >= 9.0)\n    .map(Student::name)\n    .toList();`,
        note: 'Declarative pipeline processing over lists and collections.'
      },
      {
        title: 'PriorityQueue (Min/Max Heap)',
        code: `PriorityQueue<Integer> minHeap = new PriorityQueue<>();\nPriorityQueue<Integer> maxHeap = new PriorityQueue<>(Comparator.reverseOrder());`,
        note: 'Essential for Top-K, Dijkstra, and scheduling interview problems.'
      }
    ],
    challenges: [
      {
        id: 'java-ch-1',
        title: 'Two-Sum with HashMap (O(n))',
        difficulty: 'Easy',
        prompt: 'Given an integer array nums and target, return indices of the two numbers adding up to target in O(n) time.',
        hint: 'Store seen values in a HashMap<Integer, Integer> mapping value -> index.',
        starterSnippet: `public int[] twoSum(int[] nums, int target) {\n    Map<Integer, Integer> seen = new HashMap<>();\n    for (int i = 0; i < nums.length; i++) {\n        int need = target - nums[i];\n        if (seen.containsKey(need)) return new int[]{seen.get(need), i};\n        seen.put(nums[i], i);\n    }\n    return new int[]{};\n}`,
        playgroundCode: `# SkillLearn Java Challenge: Two-Sum O(n)
# --- Java Reference Implementation ---
# public int[] twoSum(int[] nums, int target) {
#     Map<Integer, Integer> seen = new HashMap<>();
#     for (int i = 0; i < nums.length; i++) {
#         int need = target - nums[i];
#         if (seen.containsKey(need)) return new int[]{seen.get(need), i};
#         seen.put(nums[i], i);
#     }
#     return new int[]{};
# }

# --- Interactive Pyodide Verification Harness ---
def two_sum(nums, target):
    seen = {}
    for i, val in enumerate(nums):
        need = target - val
        if need in seen:
            return [seen[need], i]
        seen[val] = i
    return []

tests = [
    ([2, 7, 11, 15], 9, [0, 1]),
    ([3, 2, 4], 6, [1, 2]),
    ([1, 5, 8, 3], 11, [2, 3]),
]

for nums, target, expected in tests:
    got = two_sum(nums, target)
    print(f"nums={nums}, target={target} -> {got} | pass={got == expected}")
`
      },
      {
        id: 'java-ch-2',
        title: 'Balanced Parentheses Stack Validator',
        difficulty: 'Medium',
        prompt: 'Validate whether an expression containing (), {}, and [] has properly nested and matched brackets using Deque<Character>.',
        hint: 'Push opening brackets onto an ArrayDeque; on closing brackets, pop and verify the matching pair.',
        starterSnippet: `Deque<Character> stack = new ArrayDeque<>();\n// Push opening symbols and match closing symbols`,
        playgroundCode: `# SkillLearn Java Challenge: Balanced Brackets Stack Validator
# --- Java Reference (ArrayDeque) ---
# Deque<Character> stack = new ArrayDeque<>();
# Map<Character, Character> pairs = Map.of(')', '(', ']', '[', '}', '{');

# --- Interactive Pyodide Verification Harness ---
def is_valid_brackets(expr: str) -> bool:
    stack = []
    pairs = {')': '(', ']': '[', '}': '{'}
    for ch in expr:
        if ch in '([{':
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return len(stack) == 0

for sample in ["{[()]}", "([)]", "((a+b)*[c-d])", "{[}"]:
    print(f"{sample:15} -> valid={is_valid_brackets(sample)}")
`
      },
      {
        id: 'java-ch-3',
        title: 'LRU Cache Design (O(1) Get & Put)',
        difficulty: 'Hard',
        prompt: 'Design a Least Recently Used (LRU) cache supporting O(1) get and put using Java LinkedHashMap with accessOrder=true.',
        hint: 'Override removeEldestEntry(Map.Entry) in LinkedHashMap or use OrderedDict.move_to_end() in Python.',
        starterSnippet: `class LRUCache extends LinkedHashMap<Integer, Integer> {\n    private final int cap;\n    LRUCache(int cap) { super(cap, 0.75f, true); this.cap = cap; }\n}`,
        playgroundCode: `# SkillLearn Java Challenge: O(1) LRU Cache Simulation
# Java uses: LinkedHashMap(capacity, 0.75f, true) + removeEldestEntry()
from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache = OrderedDict()

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.capacity:
            evicted = self.cache.popitem(last=False)
            print(f"  Evicted LRU entry: {evicted}")

lru = LRUCache(2)
lru.put(1, 100)
lru.put(2, 200)
print("get(1):", lru.get(1))
lru.put(3, 300)  # Evicts key 2
print("get(2):", lru.get(2))
print("Current cache state:", list(lru.cache.items()))
`
      }
    ]
  },
  {
    id: 'go',
    name: 'Go',
    shortTag: 'GO',
    tagline: 'Cloud-Native Microservices, CLI & Concurrency',
    level: 'Cloud & Systems',
    runtimeNote: 'Opens in our browser runner with Go reference code + executable Pyodide simulation harness.',
    cheatSheet: [
      {
        title: 'Structs & Methods',
        code: `type Service struct {\n    Name string\n    Replicas int\n}\nfunc (s *Service) Scale(n int) { s.Replicas = n }`,
        note: 'Pointer receivers (*Service) mutate struct state in place.'
      },
      {
        title: 'Explicit Error Handling',
        code: `data, err := os.ReadFile("config.yaml")\nif err != nil {\n    return fmt.Errorf("read config: %w", err)\n}`,
        note: 'Go treats errors as explicit return values rather than exceptions.'
      },
      {
        title: 'Goroutines & Channels',
        code: `ch := make(chan string, 2)\ngo func() { ch <- "pod-ready" }()\nmsg := <-ch`,
        note: 'Share memory by communicating over typed channels.'
      },
      {
        title: 'HTTP Handler & JSON Encoding',
        code: `http.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {\n    json.NewEncoder(w).Encode(map[string]string{"status": "ok"})\n})`,
        note: 'Standard library net/http powers production microservices.'
      }
    ],
    challenges: [
      {
        id: 'go-ch-1',
        title: 'Concurrent Worker Pool Simulator',
        difficulty: 'Medium',
        prompt: 'Implement a bounded worker pool that distributes 8 microservice health-check jobs across 3 concurrent workers and collects results.',
        hint: 'In Go: spawn 3 goroutines reading from jobs chan and writing to results chan, synchronized via sync.WaitGroup.',
        starterSnippet: `jobs := make(chan int, 8)\nresults := make(chan string, 8)\nfor w := 1; w <= 3; w++ {\n    go worker(w, jobs, results)\n}`,
        playgroundCode: `# SkillLearn Go Challenge: Bounded Worker Pool Pattern
# --- Go Reference ---
# for w := 1; w <= 3; w++ { go worker(w, jobs, results) }
# --- Interactive Pyodide Simulation ---
from concurrent.futures import ThreadPoolExecutor

services = ["auth-api", "billing-svc", "ingest-worker", "search-idx", "ml-predict", "notify-svc"]

def health_check(svc_name):
    latency_ms = 12 + (len(svc_name) * 3)
    return {"service": svc_name, "status": "200 OK", "latency_ms": latency_ms}

with ThreadPoolExecutor(max_workers=3) as pool:
    results = list(pool.map(health_check, services))

for r in results:
    print(f"[{r['status']}] {r['service']:15} ({r['latency_ms']} ms)")
`
      },
      {
        id: 'go-ch-2',
        title: 'Token Bucket Rate Limiter',
        difficulty: 'Medium',
        prompt: 'Build a token-bucket rate limiter that allows bursts up to capacity=3 and refills tokens over time for an API Gateway.',
        hint: 'Track available tokens and last refill timestamp; allow request only when tokens >= 1.',
        starterSnippet: `type Limiter struct {\n    tokens float64\n    capacity float64\n    refillRate float64\n}`,
        playgroundCode: `# SkillLearn Go Challenge: Token Bucket API Rate Limiter
# --- Go Pattern: time.Ticker or timestamp refill math ---
class TokenBucket:
    def __init__(self, capacity: int, refill_per_sec: float):
        self.capacity = capacity
        self.tokens = float(capacity)
        self.refill_per_sec = refill_per_sec

    def allow(self, elapsed_sec: float = 0.0) -> bool:
        self.tokens = min(self.capacity, self.tokens + elapsed_sec * self.refill_per_sec)
        if self.tokens >= 1.0:
            self.tokens -= 1.0
            return True
        return False

limiter = TokenBucket(capacity=3, refill_per_sec=1.0)
events = [0.0, 0.0, 0.0, 0.0, 1.2, 0.0]  # elapsed seconds since previous request

for idx, dt in enumerate(events, start=1):
    allowed = limiter.allow(dt)
    print(f"Req #{idx} (dt={dt:.1f}s): {'ALLOWED (200)' if allowed else 'THROTTLED (429)'} | tokens_left={limiter.tokens:.2f}")
`
      },
      {
        id: 'go-ch-3',
        title: 'Consistent Hash Ring Key Router',
        difficulty: 'Hard',
        prompt: 'Map incoming cache keys to cloud shard nodes using a sorted hash ring so adding/removing a node minimizes key movement.',
        hint: 'Hash node names onto a ring and use binary search (sort.Search / bisect) to find the clockwise successor.',
        starterSnippet: `idx := sort.Search(len(ring.keys), func(i int) bool { return ring.keys[i] >= hash })`,
        playgroundCode: `# SkillLearn Go Challenge: Consistent Hash Ring Router
import hashlib
import bisect

class HashRing:
    def __init__(self, nodes):
        self.ring = []
        self.node_map = {}
        for node in nodes:
            h = self._hash(node)
            self.ring.append(h)
            self.node_map[h] = node
        self.ring.sort()

    def _hash(self, key: str) -> int:
        return int(hashlib.md5(key.encode()).hexdigest(), 16)

    def get_node(self, key: str) -> str:
        h = self._hash(key)
        idx = bisect.bisect(self.ring, h) % len(self.ring)
        return self.node_map[self.ring[idx]]

ring = HashRing(["cache-node-a", "cache-node-b", "cache-node-c"])
for k in ["user:101", "session:982", "dataset:iris", "model:v2", "metrics:cpu"]:
    print(f"Key '{k:14}' -> routed to {ring.get_node(k)}")
`
      }
    ]
  }
];

export const upcomingSkillsRoadmaps = [
  {
    id: 'genai-llms',
    title: 'Generative AI & LLMs',
    category: 'AI Engineering',
    timeline: '8-Week Roadmap',
    description: 'Master transformer foundations, retrieval-augmented generation (RAG), tool-calling agents, and systematic LLM evaluation.',
    milestones: [
      { id: 'gai-1', label: 'Transformer attention, tokenization & context windows' },
      { id: 'gai-2', label: 'Structured outputs, JSON schemas & prompt engineering patterns' },
      { id: 'gai-3', label: 'RAG pipeline with embeddings, chunking & vector similarity search' },
      { id: 'gai-4', label: 'Tool-calling & multi-agent orchestration workflows' },
      { id: 'gai-5', label: 'Parameter-efficient fine-tuning (LoRA/QLoRA) & automated evals' }
    ]
  },
  {
    id: 'mlops',
    title: 'MLOps',
    category: 'Production ML',
    timeline: '6-Week Roadmap',
    description: 'Bridge notebooks to reliable production systems with reproducible pipelines, model registries, containerized serving, and drift monitoring.',
    milestones: [
      { id: 'mlops-1', label: 'Experiment tracking & metric logging with MLflow / W&B' },
      { id: 'mlops-2', label: 'Dataset & model artifact versioning (DVC + Object Storage)' },
      { id: 'mlops-3', label: 'Containerized model inference API with FastAPI & Docker' },
      { id: 'mlops-4', label: 'CI/CD automated training, testing & canary model rollouts' },
      { id: 'mlops-5', label: 'Data drift detection, latency SLAs & automated retraining' }
    ]
  },
  {
    id: 'cloud-native-security',
    title: 'Cloud-Native Security',
    category: 'DevSecOps',
    timeline: '6-Week Roadmap',
    description: 'Harden cloud infrastructure and Kubernetes workloads using Zero-Trust networking, least-privilege IAM, and supply-chain verification.',
    milestones: [
      { id: 'cns-1', label: 'Least-privilege IAM policies, OIDC federation & short-lived tokens' },
      { id: 'cns-2', label: 'Container vulnerability scanning, distroless images & SBOMs' },
      { id: 'cns-3', label: 'Kubernetes RBAC, Pod Security Standards & NetworkPolicies' },
      { id: 'cns-4', label: 'KMS envelope encryption & external secrets management' },
      { id: 'cns-5', label: 'Runtime threat detection, audit logs & compliance guardrails' }
    ]
  },
  {
    id: 'edge-computing',
    title: 'Edge Computing',
    category: 'Distributed Systems',
    timeline: '5-Week Roadmap',
    description: 'Deploy ultra-low-latency AI models and WebAssembly workloads close to users and IoT sensors with offline-first resilience.',
    milestones: [
      { id: 'edge-1', label: 'Edge vs. cloud architecture & latency/bandwidth budgeting' },
      { id: 'edge-2', label: 'Model quantization (INT8/FP16) & ONNX Runtime inference' },
      { id: 'edge-3', label: 'IoT sensor ingestion with MQTT, CoAP & local buffering' },
      { id: 'edge-4', label: 'Edge serverless & WebAssembly (Wasm) functions at CDN PoPs' },
      { id: 'edge-5', label: 'Fleet OTA updates, intermittent sync & edge observability' }
    ]
  }
];
