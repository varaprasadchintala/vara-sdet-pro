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
    id: "hf_6",
    category: "Hybrid Framework",
    q: "How did you resolve the EdgeDriver CDN DNS failure (msedgedriver.azureedge.net) in Selenium 4?",
    a: `When Microsoft's EdgeDriver CDN was unreachable, Selenium Manager threw NoSuchDriverException (error 11001). We upgraded Selenium to 4.41.0, defaulted our config to ChromeDriver with ChromeOptions, and configured fallback driver options so CI pipelines never stall on external CDN outages.`
  },
  {
    id: "hf_7",
    category: "Hybrid Framework",
    q: "How did you organize src/main/java vs src/test/java in Ecommerce_Hybrid_Framework?",
    a: `We placed reusable core engine classes inside src/main/java (BaseClass, Page Objects, API POJOs/Clients, Excel/DB/Extent utilities, Retry listeners) and execution artifacts inside src/test/java and src/test/resources (Cucumber feature files, Step Definitions, Hooks, TestRunner, testng.xml, config.properties).`
  },
  {
    id: "hf_8",
    category: "Hybrid Framework",
    q: "How did you eliminate SLF4J StaticLoggerBinder warnings and configure structured logging?",
    a: `We added log4j-core, log4j-api, and log4j-slf4j2-impl in pom.xml with a log4j2.xml config routing timestamped thread logs to both Console and logs/automation.log (append=false per run) for quick CI failure debugging.`
  },
  {
    id: "hf_9",
    category: "Hybrid Framework",
    q: "How do you leverage GitHub Copilot and Claude AI responsibly in your daily test automation?",
    a: `We use GitHub Copilot in IntelliJ and VS Code to speed up Page Object boilerplate and POJO creation, and Claude AI to generate negative and boundary edge-case scenarios from user stories—while always reviewing, debugging, and validating every generated locator and assertion before committing.`
  },
  {
    id: "hf_10",
    category: "Hybrid Framework",
    q: "How do you keep sensitive credentials and PII out of Git in your automation framework?",
    a: `We externalize URLs and test accounts into config.properties and GitHub Secrets (read via System.getenv in CI), exclude sensitive files in .gitignore, and use masked synthetic test data compliant with GDPR.`
  },
  {
    id: "sel_1",
    category: "Selenium",
    q: "Difference between @FindBy, @FindBys, and @FindAll in PageFactory?",
    a: `@FindBy locates an element using a single locator for stable buttons. @FindBys enforces an AND condition where every locator in the block must match (e.g., tagName='input' AND xpath), whereas @FindAll acts as an OR condition where any one matching locator works as a backup.`
  },
  {
    id: "sel_2",
    category: "Selenium",
    q: "When does StaleElementReferenceException happen and how do you fix it?",
    a: `It occurs when the DOM refreshes after an AJAX reload or navigation and Selenium's old element reference expires. We fix it by re-locating the element freshly or wrapping the interaction in ExplicitWait.`
  },
  {
    id: "sel_3",
    category: "Selenium",
    q: "How do you handle ElementClickInterceptedException when a banner or footer covers a button?",
    a: `We wait for any overlay spinner to become invisible using ExpectedConditions.invisibilityOfElementLocated, then scroll the element to the center of the viewport via JavascriptExecutor scrollIntoView({block: 'center'}) before clicking.`
  },
  {
    id: "sel_4",
    category: "Selenium",
    q: "Difference between Implicit Wait, Explicit Wait, and Fluent Wait?",
    a: `Implicit Wait sets a global polling timeout for findElement calls. Explicit Wait (WebDriverWait) waits for a specific condition like elementToBeClickable on one element, while Fluent Wait lets us customize polling frequency and ignore exceptions like StaleElementReferenceException.`
  },
  {
    id: "sel_5",
    category: "Selenium",
    q: "Why is mixing Implicit Wait and Explicit Wait dangerous in Selenium?",
    a: `Implicit Wait runs at the remote driver level while Explicit Wait polls from the client side, causing unpredictable wait escalation when combined. In our framework, we rely primarily on Explicit WebDriverWait with PageLoadStrategy.EAGER.`
  },
  {
    id: "sel_6",
    category: "Selenium",
    q: "How do you automate elements inside a Shadow DOM in Selenium 4?",
    a: `Standard XPath cannot pierce Shadow DOM boundaries. In Selenium 4, we locate the shadow host element, call host.getShadowRoot() to get a SearchContext, and locate inner elements using CSS selectors.`
  },
  {
    id: "sel_7",
    category: "Selenium",
    q: "Why do standard XPaths fail on SVG icons and how do you write reliable SVG locators?",
    a: `SVG elements use the XML namespace rather than HTML, so //svg fails. We use //*[local-name()='svg'] or //*[name()='svg'] combined with child paths like //*[local-name()='path' and @id='icon'].`
  },
  {
    id: "sel_8",
    category: "Selenium",
    q: "How do you verify file downloads in headless Chrome where no OS Save dialog appears?",
    a: `We set download.default_directory and download.prompt_for_download=false in ChromeOptions prefs, then poll the target folder with FluentWait until the file appears without a .crdownload extension.`
  },
  {
    id: "sel_9",
    category: "Selenium",
    q: "How do you upload files in Selenium when <input type='file'> is hidden (display:none)?",
    a: `We never use Robot or AutoIT in CI containers. Instead, we unhide the input briefly via JavascriptExecutor (arguments[0].style.display='block') if needed and pass the absolute file path directly using sendKeys().`
  },
  {
    id: "sel_10",
    category: "Selenium",
    q: "How do you handle browser Basic Auth popups in Selenium 4?",
    a: `Browser auth prompts aren't HTML alerts so switchTo().alert() fails. In Selenium 4, we cast driver to HasAuthentication and call ((HasAuthentication) driver).register(UsernameAndPassword.of('user', 'pass')) before navigating.`
  },
  {
    id: "sel_11",
    category: "Selenium",
    q: "How do you handle dynamic web tables with pagination when searching for a specific order ID?",
    a: `We loop through pages while the Next button is enabled, check the current page's rows using dynamic XPath //tr[td[text()='ORD-101']], extract the sibling status cell or click the row action link, and break once found.`
  },
  {
    id: "sel_12",
    category: "Selenium",
    q: "How do you handle custom React/Bootstrap div dropdowns that do not use <select> tags?",
    a: `The Select class throws UnexpectedTagNameException on non-select tags. For custom dropdowns, we click the trigger container, wait for option list visibility, and click the matching item using normalize-space() XPath.`
  },
  {
    id: "sel_13",
    category: "Selenium",
    q: "How do you switch between nested iframes and the main document?",
    a: `We switch to the parent frame first, then to the child frame. Calling driver.switchTo().parentFrame() moves one level up to the parent frame, whereas driver.switchTo().defaultContent() jumps all the way back to the main page.`
  },
  {
    id: "sel_14",
    category: "Selenium",
    q: "Why do headless Chrome tests fail on responsive layouts even after calling window().maximize()?",
    a: `In Linux Docker containers without a display server, maximize() can default to 800x600, collapsing desktop menus into mobile hamburger icons. We pass --window-size=1920,1080 in ChromeOptions to force desktop layout.`
  },
  {
    id: "sel_15",
    category: "Selenium",
    q: "How do you intercept network requests or simulate offline mode in Selenium 4?",    a: `Using Chrome DevTools Protocol (CDP) via ((HasDevTools) driver).getDevTools(), we create a session and send Network.emulateNetworkConditions or Emulation.setGeolocationOverride commands directly to Chromium.`
  }
);

