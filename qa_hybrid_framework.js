window.QA_DATA = window.QA_DATA || [];

window.QA_DATA.push(
  {
    id: "hf_1",
    category: "Hybrid Framework",
    q: "Walk me through your Hybrid Framework architecture (START -> ACT -> CHECK -> SAVE).",
    a: `In our framework, TestRunner triggers Cucumber @Before hooks to launch a thread-safe ThreadLocal Chrome instance from BaseClass with Log4j2 logging. Gherkin steps call Page Objects (@FindBy, @FindBys, @FindAll) for UI flows, while RestAssured with Jackson ObjectMapper, Apache POI Excel, and JDBC SQL verify backend data. Finally, IAnnotationTransformer and IRetryAnalyzer retry failed tests automatically, @After hooks attach failure screenshots, and everything runs inside Docker on GitHub Actions.`
  },
  {
    id: "hf_2",
    category: "Hybrid Framework",
    q: "Why did you wrap WebDriver in ThreadLocal<WebDriver> instead of public static WebDriver?",
    a: `When parallel='methods' runs in testng.xml, a single static WebDriver reference gets overwritten across threads and throws NoSuchSessionException. ThreadLocal gives each thread its own isolated browser instance, and calling driver.remove() inside @AfterMethod prevents memory leaks.`
  },
  {
    id: "hf_3",
    category: "Hybrid Framework",
    q: "How did you make your E2E checkout test idempotent across repeated CI runs?",
    a: `Leftover items in our test account's server-side cart caused total price assertions to fail on subsequent runs. We added a clearCartIfNotEmpty() cleanup step in CartPage right after login so every test starts with a clean zero-item cart.`
  },
  {
    id: "hf_4",
    category: "Hybrid Framework",
    q: "How did you block Google Vignette ad popups from intercepting clicks in your UI tests?",
    a: `Instead of fragile popup-closing try/catch blocks, we injected --host-resolver-rules=MAP *.doubleclick.net 127.0.0.1, MAP *.googlesyndication.com 127.0.0.1 into ChromeOptions so ad iframes are blocked at the DNS layer before rendering.`
  },
  {
    id: "hf_5",
    category: "Hybrid Framework",
    q: "Why did you set PageLoadStrategy.EAGER in BaseClass and what side effect did you handle?",
    a: `Ad-heavy e-commerce pages hung on third-party analytics scripts under NORMAL load strategy. Switching to PageLoadStrategy.EAGER lets Selenium proceed at DOMContentLoaded, paired with ExplicitWait (titleContains / visibilityOf) so assertions never race ahead of late-rendering headers.`
  },
  {
    id: "selenium_1",
    category: "Selenium",
    q: "Difference between @FindBy, @FindBys, and @FindAll in PageFactory?",
    a: `@FindBy locates an element using a single locator for stable buttons. @FindBys enforces an AND condition where every locator in the block must match (e.g., tagName='input' AND xpath), whereas @FindAll acts as an OR condition where any one matching locator works as a backup.`
  },
  {
    id: "selenium_2",
    category: "Selenium",
    q: "When does StaleElementReferenceException happen and how do you fix it?",
    a: `It occurs when the DOM refreshes after an AJAX reload or navigation and Selenium's old element reference expires. We fix it by re-locating the element freshly or wrapping the interaction in ExplicitWait.`
  },
  {
    id: "selenium_3",
    category: "Selenium",
    q: "How do you handle ElementClickInterceptedException when a banner or footer covers a button?",
    a: `We wait for any overlay spinner to become invisible using ExpectedConditions.invisibilityOfElementLocated, then scroll the element to the center of the viewport via JavascriptExecutor scrollIntoView({block: 'center'}) before clicking.`
  },
  {
    id: "selenium_4",
    category: "Selenium",
    q: "Difference between Implicit Wait, Explicit Wait, and Fluent Wait?",
    a: `Implicit Wait sets a global polling timeout for findElement calls. Explicit Wait (WebDriverWait) waits for a specific condition like elementToBeClickable on one element, while Fluent Wait lets us customize polling frequency and ignore exceptions like StaleElementReferenceException.`
  },
  {
    id: "testng_1",
    category: "TestNG",
    q: "How do you re-run failed tests manually and automatically in TestNG?",
    a: `Manually, we execute testng-failed.xml generated inside test-output. Automatically, we register a listener implementing IAnnotationTransformer in testng.xml, which attaches our IRetryAnalyzer class to every @Test method at runtime to retry flaky failures.`
  },
  {
    id: "testng_2",
    category: "TestNG",
    q: "Difference between Hard Assert and Soft Assert in TestNG?",
    a: `Hard Assert stops test execution immediately on the first failure—we use it for critical blockers like Login. Soft Assert collects all mismatches during execution and reports them together at the end when we call softAssert.assertAll().`
  },
  {
    id: "testng_3",
    category: "TestNG",
    q: "How do you pass bulk test data from Excel into a TestNG test?",
    a: `We read .xlsx sheets using Apache POI's DataFormatter (which safely formats numeric and date cells without IllegalStateException) and return a 2D Object[][] array to a TestNG @DataProvider method.`
  },
  {
    id: "cucumber_1",
    category: "Cucumber",
    q: "Difference between Scenario, Scenario Outline, and Background in Cucumber?",
    a: `Scenario runs once with fixed steps, whereas Scenario Outline runs once per row in the Examples table. Background holds common business steps in the .feature file (like navigating to the login page) that run before every scenario.`
  },
  {
    id: "cucumber_2",
    category: "Cucumber",
    q: "Difference between Cucumber Hooks (@Before/@After) and Background?",
    a: `Hooks handle technical setup and teardown in Java—like launching Chrome in @Before and attaching failure screenshots in @After. Background contains client-readable business steps written in Gherkin inside the .feature file.`
  },
  {
    id: "cucumber_3",
    category: "Cucumber",
    q: "How do you avoid launching a browser when running @API scenarios in Cucumber?",
    a: `We use Tagged Hooks like @Before("@UI") and @After("@UI") so Cucumber only initializes WebDriver for UI scenarios and executes @API tagged scenarios in milliseconds without opening a browser.`
  },
  {
    id: "pw_1",
    category: "Playwright",
    q: "Why did you migrate legacy Selenium regression suites to Playwright with TypeScript?",
    a: `In our Yorkshire Water project, Selenium scripts suffered from synchronization flakiness and driver binary management. Playwright gave us built-in auto-waiting, faster WebSocket execution, and native Trace Viewer debugging, cutting execution time and flakiness.`
  },
  {
    id: "pw_2",
    category: "Playwright",
    q: "How do you skip repetitive UI logins in Playwright using storageState?",
    a: `We log in once during a global setup project, save cookies and localStorage via page.context().storageState({ path: 'auth.json' }), and configure storageState: 'auth.json' in playwright.config.ts so all parallel tests start authenticated.`
  },
  {
    id: "pw_3",
    category: "Playwright",
    q: "How do you filter rows in dynamic web tables in Playwright?",
    a: `Instead of fragile row-index loops, we locate table rows with page.locator('table tr') and chain .filter({ hasText: 'Unique ID' }) to target the exact row and click its action button.`
  },
  {
    id: "pw_4",
    category: "Playwright",
    q: "How do you mock backend 500 server errors in Playwright?",
    a: `We intercept network requests using page.route() and call route.fulfill({ status: 500, body: JSON.stringify({ error: 'Down' }) }) to verify how the UI handles server outages without touching the staging backend.`
  },
  {
    id: "api_1",
    category: "API",
    q: "Why do you use RequestSpecification and Jackson ObjectMapper in RestAssured?",
    a: `RequestSpecification centralizes base URI, headers, and Bearer tokens across tests. Jackson ObjectMapper converts Java POJOs into JSON payloads (Serialization) and JSON responses back into POJOs (Deserialization) so we avoid fragile hardcoded JSON strings.`
  },
  {
    id: "api_2",
    category: "API",
    q: "Difference between queryParam, pathParam, and formParam in RestAssured?",
    a: `pathParam identifies a specific resource inside the URL path like /users/{id}. queryParam filters results after ? like /products?search=top, while formParam sends URL-encoded form key-value pairs.`
  },
  {
    id: "sql_1",
    category: "SQL",
    q: "How do you validate backend database records after UI or API actions?",
    a: `After creating an order or meter reading, we connect via Java JDBC using a parameterized PreparedStatement (SELECT / INNER JOIN) to verify the status and totals in the relational database match our UI/API output.`
  },
  {
    id: "sql_2",
    category: "SQL",
    q: "Difference between INNER JOIN and LEFT JOIN when validating test data?",
    a: `INNER JOIN returns only rows where matching keys exist in both tables (e.g., users who placed orders). LEFT JOIN returns all rows from the left table even when no matching row exists in the right table, showing NULL for unmatched columns.`
  },
  {
    id: "cicd_1",
    category: "CI/CD & Git",
    q: "What real issues did you fix when running Selenium inside Docker on GitHub Actions?",
    a: `Tests passed locally but failed in selenium/standalone-chrome due to root folder permissions and container shared-memory limits. We fixed it by passing --user root --shm-size=2g, running Chrome with --headless=new and --window-size=1920,1080, and uploading HTML reports with if: always().`
  },
  {
    id: "cicd_2",
    category: "CI/CD & Git",
    q: "How do you resolve a Git merge conflict when two engineers edit the same Page Object?",
    a: `We run git pull, inspect the conflict markers alongside the teammate to keep both valid locators/methods, remove the conflict markers, run a quick smoke verification, and push cleanly.`
  }
);
