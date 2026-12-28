window.QA_DATA = window.QA_DATA || [];

window.QA_DATA.push(
  {
    id: "api_adv_1",
    category: "API",
    q: "Why do you use RequestSpecification and Jackson ObjectMapper in RestAssured?",
    a: `RequestSpecification centralizes base URI, headers, and Bearer tokens across tests. Jackson ObjectMapper converts Java POJOs into JSON payloads (Serialization) and JSON responses back into POJOs (Deserialization) so we avoid fragile hardcoded JSON strings.`
  },
  {
    id: "api_adv_2",
    category: "API",
    q: "Difference between queryParam, pathParam, and formParam in RestAssured?",
    a: `pathParam identifies a specific resource inside the URL path like /users/{id}. queryParam filters results after ? like /products?search=top, while formParam sends URL-encoded form key-value pairs.`
  },
  {
    id: "api_adv_3",
    category: "API",
    q: "How do you chain two APIs in RestAssured (extract token/orderId from POST and pass to GET/DELETE)?",
    a: `We extract the field from the first response using response.jsonPath().getString("token") or .extract().path("id"), store it in our shared TestContext, and pass it into the next request's header("Authorization", "Bearer " + token) or pathParam("id", orderId).`
  },
  {
    id: "api_adv_4",
    category: "API",
    q: "How do you validate JSON Schema in RestAssured?",
    a: `We add the json-schema-validator dependency, store the expected JSON schema file under src/test/resources/schemas/, and assert .then().body(JsonSchemaValidator.matchesJsonSchemaInClasspath("product-schema.json")) to catch missing keys or wrong data types.`
  },
  {
    id: "api_adv_5",
    category: "API",
    q: "How did you fix JsonPathException: Lexing failed on line: 1, column: 1, while reading '<'?",
    a: `That error occurs when an API endpoint returns an HTML error page (starting with <html>) instead of JSON, or when response.asString() is passed into JsonPath incorrectly. We first verified Content-Type and HTTP status code, logged response.body().asString(), and parsed valid JSON payloads cleanly.`
  },
  {
    id: "api_adv_6",
    category: "API",
    q: "Explain the difference between HTTP status codes 400, 401, 403, 404, 409, and 500.",
    a: `400 Bad Request means invalid payload or syntax; 401 Unauthorized means missing or expired auth token; 403 Forbidden means authenticated user lacks role permissions; 404 Not Found means invalid endpoint or resource ID; 409 Conflict means duplicate record; and 500 Internal Server Error means an unhandled backend exception.`
  },
  {
    id: "api_adv_7",
    category: "API",
    q: "How do you upload a file (multipart/form-data) in RestAssured?",
    a: `We use .multiPart("file", new File("src/test/resources/meter.csv"), "text/csv") inside the given() specification instead of ContentType.JSON.`
  },
  {
    id: "api_adv_8",
    category: "API",
    q: "How do you handle SSL certificate errors in QA environments in RestAssured?",
    a: `In staging/QA servers with self-signed certificates, we configure RestAssured.useRelaxedHTTPSValidation() or .relaxedHTTPSValidation() inside our RequestSpecification.`
  },
  {
    id: "api_adv_9",
    category: "API",
    q: "Difference between PUT, PATCH, and POST HTTP methods?",
    a: `POST creates a new resource on the server (non-idempotent). PUT replaces the entire existing resource payload (idempotent), whereas PATCH updates only specific partial fields without overwriting the rest of the object.`
  },
  {
    id: "api_adv_10",
    category: "API",
    q: "How do you write automated API tests in Postman using pm.test and variable precedence?",
    a: `In Postman's Post-response script tab, we write pm.test("Status is 200", () => pm.response.to.have.status(200)) and save tokens via pm.environment.set("token", pm.response.json().token). Postman resolves variables from narrowest to broadest scope: Local -> Data -> Environment -> Collection -> Global.`
  },
  {
    id: "sql_adv_1",
    category: "SQL",
    q: "How do you validate backend database records after UI or API actions in Java?",
    a: `After creating an order or meter reading, we connect via Java JDBC using DriverManager.getConnection and execute a parameterized PreparedStatement (SELECT / INNER JOIN) to verify the status and totals in the relational database match our UI/API output.`
  },
  {
    id: "sql_adv_2",
    category: "SQL",
    q: "Why do you use PreparedStatement instead of Statement in JDBC?",
    a: `PreparedStatement pre-compiles the SQL query for faster execution and uses ? placeholders to bind parameters safely, preventing SQL injection attacks and syntax errors from special characters.`
  },
  {
    id: "sql_adv_3",
    category: "SQL",
    q: "Difference between INNER JOIN and LEFT JOIN when validating test data?",
    a: `INNER JOIN returns only rows where matching keys exist in both tables (e.g., users who placed orders). LEFT JOIN returns all rows from the left table even when no matching row exists in the right table, showing NULL for unmatched columns.`
  },
  {
    id: "sql_adv_4",
    category: "SQL",
    q: "Difference between WHERE and HAVING clauses in SQL?",
    a: `WHERE filters individual rows before any grouping occurs and cannot use aggregate functions. HAVING filters grouped records after GROUP BY has executed (e.g., HAVING COUNT(*) > 1 to find duplicate records).`
  },
  {
    id: "sql_adv_5",
    category: "SQL",
    q: "How do you find duplicate rows in a database table using SQL?",
    a: `We group by the target column and filter counts greater than 1: SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1.`
  },
  {
    id: "sql_adv_6",
    category: "SQL",
    q: "How do you find the 2nd highest salary or order amount in SQL?",
    a: `Using a subquery: SELECT MAX(amount) FROM orders WHERE amount < (SELECT MAX(amount) FROM orders); or using window functions: SELECT amount FROM (SELECT amount, DENSE_RANK() OVER (ORDER BY amount DESC) rnk FROM orders) t WHERE rnk = 2.`
  },
  {
    id: "sql_adv_7",
    category: "SQL",
    q: "Difference between DELETE, TRUNCATE, and DROP in SQL?",
    a: `DELETE removes specific filtered rows with a WHERE clause and can be rolled back. TRUNCATE removes all rows from a table quickly without logging individual row deletions and resets auto-increment counters, while DROP deletes the entire table structure and data permanently.`
  },
  {
    id: "sql_adv_8",
    category: "SQL",
    q: "Difference between UNION and UNION ALL in SQL?",
    a: `UNION combines result sets from two SELECT queries and removes duplicate rows (slower due to sorting), whereas UNION ALL combines all rows including duplicates and executes faster.`
  },
  {
    id: "cicd_adv_1",
    category: "CI/CD & Git",
    q: "What real issues did you fix when running Selenium inside Docker on GitHub Actions?",
    a: `Tests passed locally but failed in selenium/standalone-chrome due to non-root folder permissions and shared-memory limits. We fixed it by passing container options: --user root --shm-size=2g, installing Maven in the workflow step, and running Chrome with --headless=new and --window-size=1920,1080.`
  },
  {
    id: "cicd_adv_2",
    category: "CI/CD & Git",
    q: "Why is --shm-size=2g critical when running Chrome inside Docker?",
    a: `Docker defaults /dev/shm (shared memory) to just 64MB, which causes Chrome tabs to crash with 'Aw, Snap!' or session disconnected errors during heavy DOM rendering. Setting --shm-size=2g prevents container browser crashes.`
  },
  {
    id: "cicd_adv_3",
    category: "CI/CD & Git",
    q: "Why do we put if: always() on the report upload step in GitHub Actions?",
    a: `By default, GitHub Actions skips subsequent steps if mvn test fails. Adding if: always() guarantees that Cucumber HTML reports, ExtentReports, logs/automation.log, and failure screenshots are still uploaded as artifacts for debugging.`
  },
  {
    id: "cicd_adv_4",
    category: "CI/CD & Git",
    q: "How can you speed up Maven builds inside GitHub Actions CI?",
    a: `We add actions/cache@v4 caching ~/.m2/repository keyed on pom.xml hash so Maven doesn't re-download all Selenium, Cucumber, and RestAssured JARs from Maven Central on every run.`
  },
  {
    id: "cicd_adv_5",
    category: "CI/CD & Git",
    q: "How do you resolve a Git merge conflict when two engineers edit the same Page Object?",
    a: `We run git pull, inspect the conflict markers alongside the teammate to keep both valid locators and methods, remove the conflict markers, run a quick smoke verification, and push cleanly.`
  },
  {
    id: "cicd_adv_6",
    category: "CI/CD & Git",
    q: "Difference between git fetch, git pull, git merge, and git rebase?",
    a: `git fetch downloads remote commits without modifying your local working files. git pull runs fetch + merge together. git merge combines branches preserving full commit history with a merge commit, while git rebase replays your local commits cleanly on top of the latest main branch.`
  },
  {
    id: "cicd_adv_7",
    category: "CI/CD & Git",
    q: "What is git stash and git cherry-pick, and when do you use them in automation?",
    a: `git stash temporarily shelves uncommitted local changes so you can switch branches cleanly for an urgent hotfix. git cherry-pick applies one specific commit (such as a critical locator fix) from a feature branch onto a release branch without merging everything.`
  }
);
