window.QA_DATA = window.QA_DATA || [];

window.QA_DATA.push(
  {
    id: "pw_adv_1",
    category: "Playwright",
    q: "How does Playwright's architecture differ from Selenium WebDriver under the hood?",
    a: `Selenium communicates over HTTP using the W3C WebDriver protocol, opening a separate HTTP request per command through a browser driver binary. Playwright opens a single persistent bi-directional WebSocket connection directly to the browser engine, making execution much faster and enabling native network interception and event listening.`
  },
  {
    id: "pw_adv_2",
    category: "Playwright",
    q: "Explain Browser, BrowserContext, and Page in Playwright and how you use them for multi-user testing.",
    a: `Browser is the launched Chromium, Firefox, or WebKit process. BrowserContext is an isolated incognito-like session with separate cookies and localStorage, and Page is a single tab inside that context. To test an Admin and Customer interaction simultaneously, we open two BrowserContexts in the same test without launching two browsers.`
  },
  {
    id: "pw_adv_3",
    category: "Playwright",
    q: "What actionability checks does Playwright perform automatically before clicking an element?",
    a: `Before executing a click, Playwright automatically checks that the element is attached to the DOM, visible, stable (not animating), receives events (not covered by an overlay), and enabled—eliminating manual ExplicitWait boilerplate.`
  },
  {
    id: "pw_adv_4",
    category: "Playwright",
    q: "Rank Playwright's recommended user-facing locators and explain why you avoid XPath.",
    a: `We prioritize getByRole() first, followed by getByLabel(), getByPlaceholder(), getByText(), and getByTestId(). User-facing locators verify accessibility and never break when developers refactor CSS classes or nested div structures.`
  },
  {
    id: "pw_adv_5",
    category: "Playwright",
    q: "How do you handle dynamic web tables or product cards with multiple matching elements in Playwright?",
    a: `We chain .filter({ hasText: 'Unique ID' }) or .filter({ has: page.getByRole('button', { name: 'Edit' }) }) on the row locator to narrow down the exact row without fragile index loops.`
  },
  {
    id: "pw_adv_6",
    category: "Playwright",
    q: "How did you eliminate repetitive SSO login delays in Yorkshire Water using storageState?",
    a: `We created a global setup project that logs in once via UI or API, saves cookies and localStorage using page.context().storageState({ path: 'auth.json' }), and passed storageState: 'auth.json' into playwright.config.ts so all parallel tests start pre-authenticated.`
  },
  {
    id: "pw_adv_7",
    category: "Playwright",
    q: "How do you mock or abort third-party network calls and simulate 500 server errors using page.route()?",
    a: `We intercept requests with page.route('**/api/meters', route => route.fulfill({ status: 500, body: JSON.stringify({ error: 'Unavailable' }) })) to verify UI error banners, or use route.abort() to block slow third-party analytics scripts.`
  },
  {
    id: "pw_adv_8",
    category: "Playwright",
    q: "How do you handle new browser tabs/popups and JavaScript dialogs in Playwright?",
    a: `For new tabs, we wrap the click inside Promise.all([context.waitForEvent('page'), link.click()]) and interact with the returned newPage object. For dialogs, we register page.on('dialog', dialog => dialog.accept()) before triggering the alert.`
  },
  {
    id: "pw_adv_9",
    category: "Playwright",
    q: "How do you handle file uploads and file downloads in Playwright?",
    a: `For uploads, we call locator.setInputFiles('path/file.pdf') directly on the file input (or use page.waitForEvent('filechooser') for custom buttons). For downloads, we pair Promise.all([page.waitForEvent('download'), downloadBtn.click()]) and save via download.saveAs().`
  },
  {
    id: "pw_adv_10",
    category: "Playwright",
    q: "How do custom fixtures (test.extend) improve your Playwright Page Object Model?",
    a: `Instead of instantiating new LoginPage(page) and CartPage(page) inside every test block, we define custom fixtures via test.extend() so pre-initialized Page Objects are injected directly into test arguments like async ({ loginPage, cartPage }) =>.`
  },
  {
    id: "pw_adv_11",
    category: "Playwright",
    q: "How does Playwright handle iframes and Shadow DOM compared to Selenium?",
    a: `Playwright pierces open Shadow DOM automatically with standard locators without calling getShadowRoot(). For iframes, we use page.frameLocator('#frameId').getByRole(...) directly without switching context back and forth.`
  },
  {
    id: "pw_adv_12",
    category: "Playwright",
    q: "Difference between Web-First Assertions (expect(locator).toHaveText) and generic assertions (expect(value).toBe)?",
    a: `Generic assertions evaluate once immediately and fail if the DOM hasn't updated yet. Web-first assertions like await expect(locator).toHaveText('Success') automatically retry and poll until the condition passes or the timeout expires.`
  },
  {
    id: "pw_adv_13",
    category: "Playwright",
    q: "How do you configure Playwright Trace Viewer, retries, and parallel workers in playwright.config.ts?",
    a: `We set fullyParallel: true, workers: process.env.CI ? 2 : undefined, retries: process.env.CI ? 2 : 0, and trace: 'on-first-retry' with screenshot: 'only-on-failure'. On CI failures, we download trace.zip and inspect the exact DOM snapshot and network timeline.`
  },
  {
    id: "pw_adv_14",
    category: "Playwright",
    q: "How do you perform direct REST API testing inside Playwright without a separate library?",
    a: `We use Playwright's built-in request fixture (await request.post('/api/login', { data: {...} })), assert expect(response.status()).toBe(200), and parse JSON via await response.json().`
  },
  {
    id: "ts_1",
    category: "TypeScript",
    q: "Why do you use TypeScript instead of plain JavaScript in your Playwright framework?",
    a: `TypeScript gives us compile-time type safety, autocomplete for Page Object methods and JSON test data interfaces, and catches typos or missing parameters before tests ever execute.`
  },
  {
    id: "ts_2",
    category: "TypeScript",
    q: "Difference between interface and type in TypeScript, and where do you use them?",
    a: `We use interface to define strongly typed shapes for JSON test data and API response payloads (e.g., interface UserData { email: string; role: string }) because interfaces are easily extendable.`
  },
  {
    id: "ts_3",
    category: "TypeScript",
    q: "What happens if you forget 'await' before a Playwright action or assertion in TypeScript?",
    a: `Every Playwright action returns a Promise. Forgetting await causes the step to fire asynchronously without waiting for completion, leading to race conditions and false passes on assertions.`
  },
  {
    id: "ts_4",
    category: "TypeScript",
    q: "How do readonly properties and access modifiers (private/public) help in Playwright Page Objects?",
    a: `Declaring locators as readonly private properties inside a Page Object prevents test specs from accidentally overwriting locators or bypassing encapsulated page action methods.`
  },
  {
    id: "bdd_adv_1",
    category: "Cucumber",
    q: "How do you structure clean Gherkin scenarios (Declarative vs Imperative style)?",
    a: `We write declarative Gherkin focused on business behavior ("When the user completes checkout with a valid card") rather than imperative UI clicks ("When user types in input box 1 and clicks button 2"), keeping feature files readable for stakeholders and resilient to UI changes.`
  },
  {
    id: "bdd_adv_2",
    category: "Cucumber",
    q: "Explain the execution order of Multiple Hooks (@Before(order = 1) and @After(order = 1)).",
    a: `@Before hooks run in ascending order (order = 0 runs before order = 1, e.g., load config first, then launch browser). @After hooks run in descending order (order = 1 runs before order = 0, e.g., capture screenshot first, then quit browser).`
  },
  {
    id: "bdd_adv_3",
    category: "Cucumber",
    q: "How do you capture and attach screenshots and logs to Cucumber reports on failure?",
    a: `Inside our @After("@UI") hook, we check if (scenario.isFailed()), capture bytes via ((TakesScreenshot) getDriver()).getScreenshotAs(OutputType.BYTES), and call scenario.attach(bytes, "image/png", "Failure Screenshot").`
  },
  {
    id: "bdd_adv_4",
    category: "Cucumber",
    q: "How do you pass tags dynamically from Maven CLI or Jenkins without editing TestRunner.java?",
    a: `We override tags from the command line using mvn test -Dcucumber.filter.tags="@Smoke and not @WIP", allowing CI jobs to run Smoke on PRs and full Regression nightly without code commits.`
  },
  {
    id: "bdd_adv_5",
    category: "Cucumber",
    q: "What is Cucumber PicoContainer and how does it prevent static variable anti-patterns across Step Definitions?",
    a: `When steps are split across LoginSteps, CartSteps, and CheckoutSteps, PicoContainer automatically instantiates and injects a shared TestContext object (holding orderId, API tokens, or response objects) into each step class constructor.`
  },
  {
    id: "bdd_adv_6",
    category: "Cucumber",
    q: "What does dryRun = true do in @CucumberOptions and when do you use it?",
    a: `Setting dryRun = true tells Cucumber to verify that every Gherkin step in your .feature files has a matching Java Step Definition method and print missing code snippets without launching any browser.`
  },
  {
    id: "bdd_adv_7",
    category: "Cucumber",
    q: "Difference between Scenario Outline with Examples and Cucumber DataTable?",
    a: `Scenario Outline re-runs the entire scenario end-to-end once per row in the Examples table. A DataTable passes multi-row or key-value tabular data into a single step (like filling a multi-field registration form) within one browser session.`
  });
