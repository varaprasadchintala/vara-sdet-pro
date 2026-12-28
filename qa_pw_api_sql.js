window.QA_DATA.push(
  // ================= PLAYWRIGHT (15 REAL-TIME SCENARIOS) =================
  {
    cat: "Playwright",
    q: "1. How does Playwright eliminate Flakiness without Thread.sleep()?",
    a: "Playwright executes 5 Actionability Checks before every action (Attached, Visible, Stable/Animation finished, Receives Events/Not covered, Enabled) over a persistent WebSocket connection, plus Web-First Assertions that auto-retry until timeout.",
    code: "await page.getByRole('button', { name: 'Submit' }).click();\nawait expect(page.getByText('Order Placed')).toBeVisible({ timeout: 10000 });"
  },
  {
    cat: "Playwright",
    q: "2. How to bypass UI Login across 100+ tests using storageState?",
    a: "Run a setup test once to login and save cookies + localStorage to 'auth.json'. Configure storageState: 'playwright/.auth/user.json' in playwright.config.ts so all tests start already logged in.",
    code: "await page.context().storageState({ path: 'playwright/.auth/user.json' });"
  },
  {
    cat: "Playwright",
    q: "3. How to Mock API Responses & Abort Images/Ads using page.route()?",
    a: "page.route() intercepts network calls at browser context level. Use route.fulfill() to simulate 500 server errors or empty states without backend changes, or route.abort() to block images.",
    code: "await page.route('**/api/orders', route => route.fulfill({\n  status: 500,\n  contentType: 'application/json',\n  body: JSON.stringify({ error: 'Internal Server Error' })\n}));"
  },
  {
    cat: "Playwright",
    q: "4. Debugging CI/CD Failures with Playwright Trace Viewer?",
    a: "Set trace: 'retain-on-failure' in playwright.config.ts. Download trace.zip from CI and run 'npx playwright show-trace trace.zip' to inspect DOM snapshots before/after every action, console logs, and network waterfall.",
    code: "use: { trace: 'retain-on-failure', screenshot: 'only-on-failure', video: 'retain-on-failure' }"
  },
  {
    cat: "Playwright",
    q: "5. Handling Multiple Tabs / Popups & Iframes in Playwright?",
    a: "• Iframes: page.frameLocator('#pay-frame').getByRole('button', { name: 'Pay' }).click()\n• New Tab: Use Promise.all([context.waitForEvent('page'), clickAction]) to avoid race conditions.",
    code: "const [newTab] = await Promise.all([\n  context.waitForEvent('page'),\n  page.getByText('Open Invoice').click()\n]);\nawait newTab.waitForLoadState();"
  },
  {
    cat: "Playwright",
    q: "6. How to handle File Upload & File Download verification in Playwright?",
    a: "• Upload: locator.setInputFiles('path/file.pdf') — works even on hidden <input type='file'>.\n• Download: Promise.all([page.waitForEvent('download'), clickBtn]), then call download.saveAs().",
    code: "const [download] = await Promise.all([\n  page.waitForEvent('download'),\n  page.getByText('Download CSV').click()\n]);\nawait download.saveAs('./downloads/' + download.suggestedFilename());"
  },
  {
    cat: "Playwright",
    q: "7. Shadow DOM Handling in Playwright vs Selenium?",
    a: "Playwright pierces Open Shadow DOM automatically by default with CSS and getBy* locators—no getShadowRoot() boilerplate needed!",
    code: "await page.locator('#shadow-host input#username').fill('vara');"
  },
  {
    cat: "Playwright",
    q: "8. How to create Custom Fixtures in Playwright (test.extend)?",
    a: "Use test.extend() to inject initialized Page Objects or authenticated API contexts directly into test functions, replacing messy @BeforeEach setup blocks.",
    code: "export const test = base.extend<{ loginPage: LoginPage }>({\n  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); }\n});"
  },
  {
    cat: "Playwright",
    q: "9. Multi-User / Role Testing in a Single Test using BrowserContext?",
    a: "Create two isolated BrowserContexts (e.g., adminContext & userContext) in the same test to verify real-time chat, approvals, or permissions simultaneously.",
    code: "const adminCtx = await browser.newContext({ storageState: 'admin.json' });\nconst userCtx = await browser.newContext({ storageState: 'user.json' });"
  },
  {
    cat: "Playwright",
    q: "10. Pure API Testing using Playwright's APIRequestContext (request fixture)?",
    a: "Use the built-in 'request' fixture to send GET/POST/PUT/DELETE requests, validate status/JSON, and share auth cookies with UI tests.",
    code: "const res = await request.post('/api/v1/items', { data: { name: 'Laptop' } });\nexpect(res.status()).toBe(201);\nconst body = await res.json();"
  },
  {
    cat: "Playwright",
    q: "11. Locator Chaining, Filtering (.filter) & Nth Element Selection?",
    a: "Narrow down dynamic lists/tables cleanly using .filter({ hasText: '...' }) or .filter({ has: page.locator(...) }).",
    code: "const row = page.getByRole('row').filter({ hasText: 'ORD-505' });\nawait row.getByRole('button', { name: 'Cancel' }).click();"
  },
  {
    cat: "Playwright",
    q: "12. Visual Regression Testing in Playwright (toHaveScreenshot)?",
    a: "Playwright compares pixel-by-pixel screenshots against baseline images and supports maxDiffPixels tolerance and masking dynamic elements (like timestamps).",
    code: "await expect(page).toHaveScreenshot('dashboard.png', { mask: [page.locator('.clock')] });"
  },
  {
    cat: "Playwright",
    q: "13. Parallel Execution, Workers & Sharding in CI/CD?",
    a: "Tests across files run in parallel across configurable workers. For huge suites, split across multiple CI machines using --shard=1/4, --shard=2/4.",
    code: "npx playwright test --workers=4 --shard=1/3"
  },
  {
    cat: "Playwright",
    q: "14. Handling Browser Dialogs (Alert, Confirm, Prompt)?",
    a: "Register page.on('dialog', dialog => dialog.accept('text')) BEFORE triggering the action that opens the dialog.",
    code: "page.once('dialog', async dialog => { await dialog.accept(); });\nawait page.getByRole('button', { name: 'Delete' }).click();"
  },
  {
    cat: "Playwright",
    q: "15. Soft Assertions in Playwright (expect.soft)?",
    a: "expect.soft() records assertion failures without stopping test execution immediately, reporting all failures at the end of the test.",
    code: "await expect.soft(page.locator('#title')).toHaveText('Home');\nawait expect.soft(page.locator('#user')).toHaveText('Vara');"
  },

  // ================= TYPESCRIPT (5 REAL-TIME SCENARIOS) =================
  {
    cat: "TypeScript",
    q: "1. Why TypeScript over JavaScript for Enterprise Playwright Frameworks?",
    a: "Static type-checking catches null/typo bugs at compile time before running tests, strong IntelliSense for Page Objects, Interfaces for API payloads, and private/readonly modifiers.",
    code: "export class CartPage {\n  readonly page: Page;\n  private readonly checkoutBtn: Locator;\n  constructor(page: Page) { this.page = page; this.checkoutBtn = page.locator('#chk'); }\n}"
  },
  {
    cat: "TypeScript",
    q: "2. interface vs type & Union Types in TypeScript?",
    a: "• interface: Best for object contracts and Page Objects (supports extends).\n• type: Best for union types ('DEV' | 'QA' | 'PROD'), intersections (&), and tuples.",
    code: "type Env = 'DEV' | 'QA' | 'PROD';\ninterface ApiConfig { baseUrl: string; env: Env; timeout?: number; }"
  },
  {
    cat: "TypeScript",
    q: "3. What happens if you miss 'await' on a Playwright Promise?",
    a: "The function returns an unresolved Promise and moves to the next line immediately, causing race conditions or false-positive passing assertions. Prevent with ESLint no-floating-promises.",
    code: "async function getTitle(page: Page): Promise<string> {\n  return await page.title();\n}"
  },
  {
    cat: "TypeScript",
    q: "4. Generics (<T>) in Reusable API / Helper Utilities?",
    a: "Generics let you write a single type-safe function that returns any expected response interface without losing autocomplete.",
    code: "async function getJson<T>(res: APIResponse): Promise<T> {\n  return (await res.json()) as T;\n}"
  },
  {
    cat: "TypeScript",
    q: "5. Optional Chaining (?.) & Nullish Coalescing (??) in Test Data?",
    a: "• ?. safely accesses nested properties without crashing if parent is null/undefined.\n• ?? provides a fallback default value only when left side is null or undefined.",
    code: "const city = user?.address?.city ?? 'Hyderabad';"
  },

  // ================= API TESTING / REST ASSURED (10 REAL-TIME) =================
  {
    cat: "API",
    q: "1. OAuth 2.0 Token Generation & Request Chaining in RestAssured?",
    a: "Send POST to /oauth/token, extract access_token via jsonPath().getString(), and pass it into subsequent requests via .auth().oauth2(token) or RequestSpecBuilder.",
    code: "String token = given().formParam(\"grant_type\", \"client_credentials\")\n  .post(\"/token\").jsonPath().getString(\"access_token\");\ngiven().auth().oauth2(token).get(\"/api/orders\").then().statusCode(200);"
  },
  {
    cat: "API",
    q: "2. RequestSpecBuilder & ResponseSpecBuilder in Enterprise Frameworks?",
    a: "Eliminates duplicate baseURI, headers, auth, and contentType across 100+ API tests by centralizing common request/response expectations.",
    code: "RequestSpecification reqSpec = new RequestSpecBuilder()\n  .setBaseUri(\"https://qa.com\").setContentType(ContentType.JSON).build();"
  },
  {
    cat: "API",
    q: "3. Serialization & Deserialization using Java POJOs (Jackson)?",
    a: "• Serialization: Convert Java POJO object into JSON request body automatically.\n• Deserialization: Map JSON response into Java POJO via .as(OrderResponse.class) for type-safe assertions.",
    code: "OrderRes res = given().body(orderPojo).post(\"/orders\").as(OrderRes.class);\nAssert.assertEquals(res.getStatus(), \"CONFIRMED\");"
  },
  {
    cat: "API",
    q: "4. JSON Schema Validation in RestAssured?",
    a: "Validates response structure, required keys, and data types against a .json schema file using JsonSchemaValidator.matchesJsonSchemaInClasspath().",
