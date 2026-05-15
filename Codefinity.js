
function showTopPage(name, clickedItem) {
  const topPages = {
    "API": "apiTopPage",
    "Tutorials": "tutorialsTopPage",
    "Examples": "examplesTopPage",
    "Community": "communityTopPage"
  };

  document.querySelectorAll(".navItem").forEach(function(nav) {
    nav.classList.remove("active");
  });

  clickedItem.classList.add("active");

  document.querySelectorAll(".topPage").forEach(function(page) {
    page.classList.remove("active");
  });

  if (name === "Docs") {
    document.body.classList.remove("navMode");

    document.querySelectorAll(".docsPage").forEach(function(page) {
      page.classList.remove("active");
    });

    const python = document.getElementById("python");
    if (python) python.classList.add("active");

    document.querySelectorAll(".category").forEach(function(item) {
      item.classList.remove("active");
    });

    const firstCategory = document.querySelector('.category[data-page="python"]');
    if (firstCategory) firstCategory.classList.add("active");

    showToast("✓ Docs opened");
    return;
  }

  const targetId = topPages[name];

  if (targetId) {
    document.body.classList.add("navMode");

    document.querySelectorAll(".docsPage").forEach(function(page) {
      page.classList.remove("active");
    });

    const target = document.getElementById(targetId);
    if (target) target.classList.add("active");

    document.getElementById("main").scrollTo({
      top: 0,
      behavior: "smooth"
    });

    showToast("✓ " + name + " opened");
  }
}

document.querySelectorAll(".navItem").forEach(function(item) {
  item.addEventListener("click", function() {
    showTopPage(item.dataset.nav, item);
  });
});

const codes = {
  pyMain: {
    area: "pythonCode",
    file: "main.py",
    html: `<span class="kw">import</span> math
<span class="kw">import</span> random
<span class="kw">import</span> statistics
<span class="kw">from</span> datetime <span class="kw">import</span> datetime

<span class="kw">class</span> <span class="cls">DatasetAnalyzer</span>:
    <span class="kw">def</span> <span class="fn">__init__</span>(self, size):
        self.size = size
        self.values = []
        self.created_at = datetime.now()

    <span class="kw">def</span> <span class="fn">generate</span>(self):
        self.values = [
            random.randint(<span class="num">10</span>, <span class="num">5000</span>)
            <span class="kw">for</span> _ <span class="kw">in</span> range(self.size)
        ]

    <span class="kw">def</span> <span class="fn">normalize</span>(self):
        maximum = max(self.values)
        minimum = min(self.values)

        <span class="kw">return</span> [
            (value - minimum) / (maximum - minimum)
            <span class="kw">for</span> value <span class="kw">in</span> self.values
        ]

    <span class="kw">def</span> <span class="fn">report</span>(self):
        <span class="kw">return</span> {
            <span class="str">"items"</span>: len(self.values),
            <span class="str">"average"</span>: round(statistics.mean(self.values), <span class="num">2</span>),
            <span class="str">"median"</span>: statistics.median(self.values),
            <span class="str">"deviation"</span>: round(statistics.stdev(self.values), <span class="num">2</span>)
        }



<span class="com"># Additional processing utilities</span>

<span class="kw">def</span> <span class="fn">calculate_distribution</span>(values):
    distribution = {}

    <span class="kw">for</span> value <span class="kw">in</span> values:
        bucket = (value // <span class="num">100</span>) * <span class="num">100</span>
        distribution[bucket] = distribution.get(bucket, <span class="num">0</span>) + <span class="num">1</span>

    <span class="kw">return</span> distribution


<span class="kw">def</span> <span class="fn">serialize_report</span>(report):
    lines = []

    <span class="kw">for</span> key, value <span class="kw">in</span> report.items():
        lines.append(f<span class="str">"{key}: {value}"</span>)

    <span class="kw">return</span> <span class="str">"\\n"</span>.join(lines)


<span class="kw">def</span> <span class="fn">main</span>():
    analyzer = DatasetAnalyzer(size=<span class="num">2000</span>)
    analyzer.generate()

    normalized = analyzer.normalize()
    results = analyzer.report()

    print(<span class="str">"First normalized values:"</span>, normalized[:<span class="num">5</span>])
    print(<span class="str">"Report:"</span>, results)

    distribution = calculate_distribution(analyzer.values)
    print(<span class="str">"Distribution:"</span>, distribution)

    exported = serialize_report(results)
    print(exported)


<span class="kw">if</span> __name__ == <span class="str">"__main__"</span>:
    main()`
  },

  pyPerformance: {
    area: "pythonCode",
    file: "performance.py",
    html: `<span class="kw">import</span> time
<span class="kw">from</span> functools <span class="kw">import</span> wraps

<span class="kw">def</span> <span class="fn">timer</span>(label):
    <span class="kw">def</span> <span class="fn">decorator</span>(callback):
        @wraps(callback)
        <span class="kw">def</span> <span class="fn">wrapper</span>(*args, **kwargs):
            start = time.perf_counter()
            result = callback(*args, **kwargs)
            end = time.perf_counter()

            duration = end - start
            print(<span class="str">f"{label}: {duration:.5f}s"</span>)
            <span class="kw">return</span> result

        <span class="kw">return</span> wrapper

    <span class="kw">return</span> decorator


@timer(<span class="str">"optimized_sum"</span>)
<span class="kw">def</span> <span class="fn">optimized_sum</span>(limit):
    <span class="kw">return</span> sum(number * number <span class="kw">for</span> number <span class="kw">in</span> range(limit))


@timer(<span class="str">"classic_loop"</span>)
<span class="kw">def</span> <span class="fn">classic_loop</span>(limit):
    total = <span class="num">0</span>

    <span class="kw">for</span> number <span class="kw">in</span> range(limit):
        total += number * number

    <span class="kw">return</span> total


LIMIT = <span class="num">250000</span>

result_a = optimized_sum(LIMIT)
result_b = classic_loop(LIMIT)

print(result_a == result_b)`
  },

  pyConfig: {
    area: "pythonCode",
    file: "config.json",
    html: `{
  <span class="str">"project"</span>: <span class="str">"Codefinity"</span>,
  <span class="str">"version"</span>: <span class="str">"2.4.1"</span>,
  <span class="str">"runtime"</span>: <span class="str">"python"</span>,
  <span class="str">"environment"</span>: <span class="str">"production"</span>,
  <span class="str">"theme"</span>: <span class="str">"dark-plus"</span>,
  <span class="str">"features"</span>: {
    <span class="str">"syntaxHighlight"</span>: <span class="blue">true</span>,
    <span class="str">"tabNavigation"</span>: <span class="blue">true</span>,
    <span class="str">"autoSave"</span>: <span class="blue">true</span>,
    <span class="str">"smoothNavigation"</span>: <span class="blue">true</span>
  },
  <span class="str">"performance"</span>: {
    <span class="str">"cache"</span>: <span class="blue">true</span>,
    <span class="str">"maxWorkers"</span>: <span class="num">4</span>,
    <span class="str">"timeout"</span>: <span class="num">3000</span>
  }
}`
  },

  jsApp: {
    area: "javascriptCode",
    file: "app.js",
    html: `<span class="kw">const</span> pipeline = [
  <span class="str">"prepare"</span>,
  <span class="str">"compile"</span>,
  <span class="str">"bundle"</span>,
  <span class="str">"deploy"</span>
];

<span class="kw">async function</span> <span class="fn">executeTask</span>(name) {
  <span class="kw">return new</span> <span class="cls">Promise</span>((resolve) =&gt; {
    console.log(<span class="str">\`Running task: \${name}\`</span>);

    setTimeout(() =&gt; {
      resolve({
        task: name,
        status: <span class="str">"completed"</span>,
        finishedAt: Date.now()
      });
    }, <span class="num">300</span>);
  });
}

<span class="kw">async function</span> <span class="fn">runPipeline</span>(tasks) {
  <span class="kw">const</span> results = [];

  <span class="kw">for</span> (<span class="kw">const</span> task <span class="kw">of</span> tasks) {
    <span class="kw">const</span> result = <span class="kw">await</span> executeTask(task);
    results.push(result);
  }

  <span class="kw">return</span> results;
}

async function generateMetrics() {
  const metrics = [];

  for (let index = 0; index < 12; index++) {
    metrics.push({
      id: index + 1,
      memory: Math.floor(Math.random() * 500),
      cpu: Math.floor(Math.random() * 100),
      network: Math.floor(Math.random() * 1000)
    });
  }

  return metrics;
}

async function bootstrap() {
  const pipelineResults = await runPipeline(pipeline);
  const metrics = await generateMetrics();

  console.table(pipelineResults);
  console.table(metrics);
}

bootstrap();`
  },

  jsUtils: {
    area: "javascriptCode",
    file: "utils.js",
    html: `<span class="kw">export function</span> <span class="fn">createLogger</span>(scope) {
  <span class="kw">return function</span> <span class="fn">log</span>(message, level = <span class="str">"info"</span>) {
    <span class="kw">const</span> timestamp = <span class="kw">new</span> Date().toISOString();

    console.log(<span class="str">\`[\${timestamp}] [\${scope}] [\${level}] \${message}\`</span>);
  };
}

<span class="kw">export function</span> <span class="fn">clamp</span>(value, min, max) {
  <span class="kw">return</span> Math.min(Math.max(value, min), max);
}

<span class="kw">export function</span> <span class="fn">formatBytes</span>(bytes) {
  <span class="kw">const</span> units = [<span class="str">"B"</span>, <span class="str">"KB"</span>, <span class="str">"MB"</span>, <span class="str">"GB"</span>];
  <span class="kw">let</span> index = <span class="num">0</span>;

  <span class="kw">while</span> (bytes &gt;= <span class="num">1024</span> && index &lt; units.length - <span class="num">1</span>) {
    bytes /= <span class="num">1024</span>;
    index++;
  }

  <span class="kw">return</span> <span class="str">\`\${bytes.toFixed(2)} \${units[index]}\`</span>;
}`
  },

  jsApi: {
    area: "javascriptCode",
    file: "api.js",
    html: `<span class="kw">const</span> API_URL = <span class="str">"https://api.codefinity.dev"</span>;

<span class="kw">export async function</span> <span class="fn">request</span>(endpoint, options = {}) {
  <span class="kw">const</span> response = <span class="kw">await</span> fetch(<span class="str">\`\${API_URL}\${endpoint}\`</span>, {
    headers: {
      <span class="str">"Content-Type"</span>: <span class="str">"application/json"</span>,
      ...options.headers
    },
    ...options
  });

  <span class="kw">if</span> (!response.ok) {
    <span class="kw">throw new</span> Error(<span class="str">\`Request failed: \${response.status}\`</span>);
  }

  <span class="kw">return</span> response.json();
}

<span class="kw">export function</span> <span class="fn">getArticles</span>(query) {
  <span class="kw">const</span> params = <span class="kw">new</span> URLSearchParams({ q: query });
  <span class="kw">return</span> request(<span class="str">\`/articles?\${params}\`</span>);
}`
  },

  benchPy: {
    area: "performanceCode",
    file: "benchmark.py",
    html: `<span class="kw">import</span> time

<span class="kw">def</span> <span class="fn">benchmark</span>(callback, iterations=<span class="num">10000</span>):
    start = time.perf_counter()

    <span class="kw">for</span> _ <span class="kw">in</span> range(iterations):
        callback()

    end = time.perf_counter()

    <span class="kw">return</span> {
        <span class="str">"iterations"</span>: iterations,
        <span class="str">"duration"</span>: round(end - start, <span class="num">5</span>),
        <span class="str">"average"</span>: round((end - start) / iterations, <span class="num">8</span>)
    }


<span class="kw">def</span> <span class="fn">calculate</span>():
    <span class="kw">return</span> sum(x * x <span class="kw">for</span> x <span class="kw">in</span> range(<span class="num">500</span>))


results = benchmark(calculate, iterations=<span class="num">15000</span>)

print(<span class="str">"Benchmark results"</span>)
print(results)`
  },

  profilerPy: {
    area: "performanceCode",
    file: "profiler.py",
    html: `<span class="kw">import</span> cProfile
<span class="kw">import</span> pstats

<span class="kw">def</span> <span class="fn">expensive_task</span>():
    values = []

    <span class="kw">for</span> number <span class="kw">in</span> range(<span class="num">100000</span>):
        values.append(number ** <span class="num">2</span>)

    filtered = [
        value
        <span class="kw">for</span> value <span class="kw">in</span> values
        <span class="kw">if</span> value % <span class="num">3</span> == <span class="num">0</span>
    ]

    <span class="kw">return</span> sum(filtered)


profiler = cProfile.Profile()
profiler.enable()

expensive_task()

profiler.disable()

stats = pstats.Stats(profiler)
stats.strip_dirs()
stats.sort_stats(<span class="str">"cumtime"</span>)
stats.print_stats(<span class="num">12</span>)`
  },

  reportPy: {
    area: "performanceCode",
    file: "report.py",
    html: `<span class="kw">def</span> <span class="fn">build_report</span>(results):
    lines = [
        <span class="str">"# Performance Report"</span>,
        <span class="str">""</span>,
        <span class="str">f"Total tests: {len(results)}"</span>,
        <span class="str">f"Best score: {min(results)} ms"</span>,
        <span class="str">f"Worst score: {max(results)} ms"</span>,
        <span class="str">f"Average score: {sum(results) / len(results):.2f} ms"</span>,
        <span class="str">""</span>
    ]

    <span class="kw">for</span> index, value <span class="kw">in</span> enumerate(results, start=<span class="num">1</span>):
        lines.append(<span class="str">f"- Run {index}: {value} ms"</span>)

    <span class="kw">return</span> <span class="str">"\\n"</span>.join(lines)


scores = [<span class="num">42</span>, <span class="num">39</span>, <span class="num">44</span>, <span class="num">41</span>, <span class="num">38</span>, <span class="num">40</span>]
additional_scores = [37, 36, 35, 39]

scores.extend(additional_scores)

final_report = build_report(scores)

print(final_report)
print("Average:", sum(scores) / len(scores))`
  },

  sqlQueries: {
    area: "databaseCode",
    file: "queries.sql",
    html: `<span class="kw">SELECT</span>
  users.id,
  users.username,
  users.email,
  <span class="fn">COUNT</span>(projects.id) <span class="kw">AS</span> project_count,
  <span class="fn">MAX</span>(projects.updated_at) <span class="kw">AS</span> last_activity
<span class="kw">FROM</span> users
<span class="kw">LEFT JOIN</span> projects
  <span class="kw">ON</span> projects.user_id = users.id
<span class="kw">WHERE</span> users.active = <span class="blue">true</span>
  <span class="kw">AND</span> users.deleted_at <span class="kw">IS NULL</span>
<span class="kw">GROUP BY</span>
  users.id,
  users.username,
  users.email
<span class="kw">ORDER BY</span> project_count <span class="kw">DESC</span>, last_activity <span class="kw">DESC</span>
<span class="kw">LIMIT</span> <span class="num">20</span>;

<span class="kw">SELECT</span>
  categories.name,
  <span class="fn">SUM</span>(projects.views) <span class="kw">AS</span> total_views
<span class="kw">FROM</span> categories
<span class="kw">INNER JOIN</span> projects
  <span class="kw">ON</span> projects.category_id = categories.id
<span class="kw">GROUP BY</span> categories.name
<span class="kw">ORDER BY</span> total_views <span class="kw">DESC</span>;`
  },

  cacheJs: {
    area: "databaseCode",
    file: "cache.js",
    html: `<span class="kw">const</span> cache = <span class="kw">new</span> Map();

<span class="kw">export function</span> <span class="fn">remember</span>(key, callback, ttl = <span class="num">30000</span>) {
  <span class="kw">const</span> current = cache.get(key);
  <span class="kw">const</span> now = Date.now();

  <span class="kw">if</span> (current && now - current.createdAt &lt; ttl) {
    <span class="kw">return</span> current.value;
  }

  <span class="kw">const</span> value = callback();

  cache.set(key, {
    value,
    createdAt: now
  });

  <span class="kw">return</span> value;
}

<span class="kw">export function</span> <span class="fn">clearCache</span>() {
  cache.clear();
}

export function getCacheStats() {
  return {
    size: cache.size,
    keys: [...cache.keys()]
  };
}

export function deleteCacheKey(key) {
  cache.delete(key);
}`
  },

  schemaPy: {
    area: "databaseCode",
    file: "schema.py",
    html: `<span class="kw">class</span> <span class="cls">UserSchema</span>:
    required_fields = [<span class="str">"username"</span>, <span class="str">"email"</span>, <span class="str">"password"</span>]

    <span class="kw">def</span> <span class="fn">validate</span>(self, data):
        errors = []

        <span class="kw">for</span> field <span class="kw">in</span> self.required_fields:
            <span class="kw">if</span> field <span class="kw">not in</span> data:
                errors.append(<span class="str">f"Missing field: {field}"</span>)

        <span class="kw">if</span> <span class="str">"email"</span> <span class="kw">in</span> data <span class="kw">and</span> <span class="str">"@"</span> <span class="kw">not in</span> data[<span class="str">"email"</span>]:
            errors.append(<span class="str">"Invalid email format"</span>)

        <span class="kw">return</span> {
            <span class="str">"valid"</span>: len(errors) == <span class="num">0</span>,
            <span class="str">"errors"</span>: errors
        }


schema = UserSchema()
print(schema.validate({<span class="str">"username"</span>: <span class="str">"mathis"</span>}))`
  },

  securityPy: {
    area: "securityCode",
    file: "security.py",
    html: `<span class="kw">def</span> <span class="fn">validate_username</span>(value):
    <span class="kw">if not</span> isinstance(value, str):
        <span class="kw">return</span> <span class="blue">False</span>

    <span class="kw">if</span> len(value) &lt; <span class="num">3</span>:
        <span class="kw">return</span> <span class="blue">False</span>

    <span class="kw">return</span> value.replace(<span class="str">"_"</span>, <span class="str">""</span>).isalnum()


<span class="kw">def</span> <span class="fn">sanitize_input</span>(value):
    blocked = [<span class="str">"&lt;script&gt;"</span>, <span class="str">"&lt;/script&gt;"</span>, <span class="str">"DROP TABLE"</span>]

    <span class="kw">for</span> word <span class="kw">in</span> blocked:
        value = value.replace(word, <span class="str">""</span>)

    <span class="kw">return</span> value.strip()


username = sanitize_input(<span class="str">"admin_user"</span>)
print(validate_username(username))`
  },

  authJs: {
    area: "securityCode",
    file: "auth.js",
    html: `<span class="kw">export function</span> <span class="fn">createSession</span>(user) {
  <span class="kw">const</span> token = crypto.randomUUID();

  <span class="kw">return</span> {
    token,
    userId: user.id,
    role: user.role,
    createdAt: Date.now(),
    expiresIn: <span class="num">3600</span>
  };
}

<span class="kw">export function</span> <span class="fn">isAuthenticated</span>(session) {
  <span class="kw">if</span> (!session) <span class="kw">return</span> <span class="blue">false</span>;

  <span class="kw">const</span> now = Date.now();
  <span class="kw">const</span> expiresAt = session.createdAt + session.expiresIn * <span class="num">1000</span>;

  <span class="kw">return</span> now &lt; expiresAt;
}

<span class="kw">export function</span> <span class="fn">canAccess</span>(session, permission) {
  <span class="kw">return</span> session.role.permissions.includes(permission);
}`
  },

  rulesJson: {
    area: "securityCode",
    file: "rules.json",
    html: `{
  <span class="str">"security"</span>: {
    <span class="str">"passwordMinLength"</span>: <span class="num">12</span>,
    <span class="str">"requireTwoFactor"</span>: <span class="blue">true</span>,
    <span class="str">"blockUnsafeScripts"</span>: <span class="blue">true</span>,
    <span class="str">"sessionTimeout"</span>: <span class="num">3600</span>
  },
  <span class="str">"headers"</span>: {
    <span class="str">"contentSecurityPolicy"</span>: <span class="blue">true</span>,
    <span class="str">"xFrameOptions"</span>: <span class="str">"DENY"</span>,
    <span class="str">"referrerPolicy"</span>: <span class="str">"strict-origin"</span>
  }
}`
  }
};

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(function() {
    toast.classList.remove("show");
  }, 1500);
}

function runProgress() {
  const progressBar = document.getElementById("progressBar");
  if (!progressBar) return;

  progressBar.classList.remove("loading");
  void progressBar.offsetWidth;
  progressBar.classList.add("loading");

  setTimeout(function() {
    progressBar.classList.remove("loading");
  }, 600);
}

function showPage(pageId, button) {
  document.body.classList.remove("navMode");
  document.querySelectorAll(".topPage").forEach(function(page) { page.classList.remove("active"); });
  document.querySelectorAll(".navItem").forEach(function(nav) { nav.classList.remove("active"); });
  const docsNav = Array.from(document.querySelectorAll(".navItem")).find(function(nav) { return nav.textContent.trim() === "Docs"; });
  if (docsNav) docsNav.classList.add("active");
  const currentPage = document.querySelector(".page.active");
  const nextPage = document.getElementById(pageId);

  if (!nextPage) return;

  runProgress();

  if (currentPage && currentPage !== nextPage) {
    currentPage.classList.add("switching");

    setTimeout(function() {
      document.querySelectorAll(".page").forEach(function(page) {
        page.classList.remove("active");
        page.classList.remove("switching");
      });

      nextPage.classList.add("active");
    }, 120);
  } else {
    document.querySelectorAll(".page").forEach(function(page) {
      page.classList.remove("active");
    });
    nextPage.classList.add("active");
  }

  document.querySelectorAll(".category").forEach(function(item) {
    item.classList.remove("active");
  });

  button.classList.add("active");

  document.getElementById("main").scrollTo({
    top: 0,
    behavior: "smooth"
  });

  showToast("✓ Documentation loaded");
}

function switchCode(button, codeId) {
  const data = codes[codeId];
  if (!data) return;

  const page = button.closest(".page");
  const codeArea = document.getElementById(data.area);
  const fileName = page.querySelector(".fileName");

  codeArea.innerHTML = data.html;
  fileName.textContent = data.file;

  page.querySelectorAll(".codeTab").forEach(function(tab) {
    tab.classList.remove("active");
  });

  button.classList.add("active");
}

document.querySelectorAll(".category").forEach(function(button) {
  button.addEventListener("click", function() {
    showPage(button.dataset.page, button);
  });
});

document.querySelectorAll(".codeTab").forEach(function(button) {
  button.addEventListener("click", function() {
    switchCode(button, button.dataset.code);
  });
});


document.querySelectorAll(".copyBtn").forEach(function(button) {
  button.addEventListener("click", async function() {
    const page = button.closest(".page");
    const activeCodeArea = page.querySelector(".codeArea");

    if (!activeCodeArea) return;

    const text = activeCodeArea.innerText;

    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied";
      button.classList.add("copied");

      setTimeout(function() {
        button.textContent = "Copy code";
        button.classList.remove("copied");
      }, 1300);
    } catch (error) {
      button.textContent = "Copy failed";

      setTimeout(function() {
        button.textContent = "Copy code";
      }, 1300);
    }
  });
});


document.querySelectorAll(".rightPanel a").forEach(function(link) {
  link.addEventListener("click", function(event) {
    event.preventDefault();

    const target = link.dataset.jump;
    const activePage = document.querySelector(".page.active");

    if (!activePage) return;

    let element = null;

    if (target === "overview") {
      element = activePage.querySelector(".hero");
    }

    if (target === "examples") {
      element = activePage.querySelector(".codeBox");
    }

    if (target === "benchmark") {
      element = activePage.querySelector(".jump-benchmark") || activePage.querySelector(".codeBox");
    }

    if (target === "best") {
      element = activePage.querySelector(".jump-best");
    }

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    document.querySelectorAll(".rightPanel a").forEach(function(item) {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});

window.addEventListener("load", function() {
setTimeout(function() {
    
  }, 850);

  switchCode(document.querySelector('[data-code="pyMain"]'), "pyMain");
  switchCode(document.querySelector('[data-code="jsApp"]'), "jsApp");
  switchCode(document.querySelector('[data-code="benchPy"]'), "benchPy");
  switchCode(document.querySelector('[data-code="sqlQueries"]'), "sqlQueries");
  switchCode(document.querySelector('[data-code="securityPy"]'), "securityPy");
});



const docSearch = document.getElementById("docSearch");

if (docSearch) {
  docSearch.addEventListener("input", function() {
    const query = docSearch.value.toLowerCase().trim();

    document.querySelectorAll(".category").forEach(function(button) {
      const text = button.textContent.toLowerCase();

      if (!query || text.includes(query)) {
        button.classList.remove("searchResultHidden");
      } else {
        button.classList.add("searchResultHidden");
      }
    });

    const pages = document.querySelectorAll(".docsPage");

    pages.forEach(function(page) {
      const pageText = page.innerText.toLowerCase();

      if (!query || pageText.includes(query)) {
        page.classList.remove("searchResultHidden");
      } else {
        page.classList.add("searchResultHidden");
      }
    });

    if (query.length > 0) {
      showToast("Search: " + query);
    }
  });

  docSearch.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
      const query = docSearch.value.toLowerCase().trim();

      document.querySelectorAll(".category").forEach(function(button) {
        const text = button.textContent.toLowerCase();

        if (text.includes(query)) {
          button.click();
        }
      });
    }
  });
}



document.querySelectorAll(".downloadBtn").forEach(function(button) {
  button.addEventListener("click", function() {
    const file = button.dataset.download || "example.zip";

    button.textContent = "Preparing...";
    showToast("Preparing " + file);

    setTimeout(function() {
      button.textContent = "Downloaded";
      showToast("✓ " + file + " ready");

      setTimeout(function() {
        if (button.dataset.download === "community-resources.zip") {
          button.textContent = "Download resources";
        } else {
          button.textContent = "Download example";
        }
      }, 1400);
    }, 550);
  });
});
