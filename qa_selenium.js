window.QA_DATA.push(
  {
    cat: "Selenium",
    q: "1. How do you handle Open & Closed Shadow DOM elements in Selenium 4?",
    a: "In Selenium 4, locate the shadow host element and call getShadowRoot(), then chain findElement(By.cssSelector()). Note: XPath does NOT work inside Shadow DOM. For Closed Shadow DOM, use JS injection or Tab key navigation.",
    code: "SearchContext shadow = driver.findElement(By.cssSelector(\"#shadow-host\")).getShadowRoot();\nshadow.findElement(By.cssSelector(\"input#username\")).sendKeys(\"vara\");"
  },
  {
    cat: "Selenium",
    q: "2. ElementClickInterceptedException even after elementToBeClickable — Real-time fixes?",
    a: "Occurs when a sticky header, floating chat widget, or loading spinner covers the element.\n1. Scroll element to center of screen using scrollIntoView({block:'center'}).\n2. Wait for spinner invisibility (invisibilityOfElementLocated).\n3. Use Actions moveToElement().click() or JSExecutor click as fallback.",
    code: "js.executeScript(\"arguments[0].scrollIntoView({block:'center'});\", el);\nwait.until(ExpectedConditions.invisibilityOfElementLocated(By.cssSelector(\".loader\")));\nel.click();"
  },
  {
    cat: "Selenium",
    q: "3. StaleElementReferenceException in React/Angular Apps — Root Cause & Fix?",
    a: "Occurs when DOM refreshes/re-renders between finding an element and clicking it.\nFixes:\n1. Use By locators dynamically instead of storing WebElements globally.\n2. Wrap wait inside ExpectedConditions.refreshed().\n3. Use a retry loop (3 attempts) catching StaleElementReferenceException.",
    code: "wait.until(ExpectedConditions.refreshed(\n  ExpectedConditions.elementToBeClickable(By.xpath(\"//button[text()='Save']\"))\n)).click();"
  },
  {
    cat: "Selenium",
    q: "4. How do you automate OTP / Two-Factor Authentication (2FA) in QA?",
    a: "Never automate real SMS/Email UI.\n1. Ask Dev team to set a static bypass OTP (e.g., 123456) for test accounts in QA.\n2. Fetch OTP directly from QA Database using JDBC.\n3. Read email OTP via Mailosaur / JavaMail IMAP API.",
    code: "String otp = DBUtil.executeQuery(\"SELECT otp FROM user_otp WHERE mobile='9999999999'\");\ndriver.findElement(By.id(\"otp\")).sendKeys(otp);"
  },
  {
    cat: "Selenium",
    q: "5. Why is ThreadLocal<WebDriver> mandatory for Parallel Execution?",
    a: "If WebDriver is 'static', parallel threads overwrite the same browser session causing random failures. ThreadLocal gives each thread its own isolated WebDriver copy. Always call tlDriver.remove() in @AfterMethod to avoid memory leaks.",
    code: "private static ThreadLocal<WebDriver> tlDriver = new ThreadLocal<>();\npublic static WebDriver getDriver() { return tlDriver.get(); }\npublic static void unload() { tlDriver.get().quit(); tlDriver.remove(); }"
  },
  {
    cat: "Selenium",
    q: "6. How to verify File Download in Headless Chrome / Jenkins CI-CD?",
    a: "Set 'download.default_directory' in ChromeOptions prefs, click download, and poll that folder using FluentWait until the file exists and does NOT end with '.crdownload' (Chrome temp file).",
    code: "Map<String, Object> prefs = new HashMap<>();\nprefs.put(\"download.default_directory\", downloadPath);\noptions.setExperimentalOption(\"prefs\", prefs);"
  },
  {
    cat: "Selenium",
    q: "7. How to handle File Upload when <input type='file'> is hidden (display:none)?",
    a: "Do NOT click the button (it opens OS dialog which Selenium cannot control). Make the hidden <input type='file'> visible via JSExecutor and pass the full file path using sendKeys().",
    code: "js.executeScript(\"arguments[0].style.display='block';\", fileInput);\nfileInput.sendKeys(System.getProperty(\"user.dir\") + \"/testdata/resume.pdf\");"
  },
  {
    cat: "Selenium",
    q: "8. Dynamic Web Table with Pagination (Search Order ID across 50 pages)?",
    a: "Use a while(true) loop with findElements().size() > 0 (avoids NoSuchElementException). If found, click sibling action via XPath; else check if 'Next' button is enabled, click it, and repeat.",
    code: "while (true) {\n  List<WebElement> rows = driver.findElements(By.xpath(\"//td[text()='ORD-902']\"));\n  if (!rows.isEmpty()) { rows.get(0).findElement(By.xpath(\"./following-sibling::td/button\")).click(); break; }\n  WebElement next = driver.findElement(By.id(\"nextBtn\"));\n  if (!next.isEnabled()) break; next.click();\n}"
  },
  {
    cat: "Selenium",
    q: "9. Why should Implicit Wait NEVER be mixed with Explicit Wait?",
    a: "Implicit wait applies to every findElement() inside Explicit Wait's polling loop. If Implicit = 10s and Explicit = 15s, checking invisibility of an element takes 10s per poll, stretching total wait to 20s+. Always keep Implicit Wait = 0.",
    code: "driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(0));"
  },
  {
    cat: "Selenium",
    q: "10. Difference between Implicit, Explicit, and Fluent Wait?",
    a: "• Implicit: Global wait for all findElement() calls (default poll 500ms).\n• Explicit (WebDriverWait): Waits for a specific condition on one element (visibilityOf, elementToBeClickable).\n• FluentWait: Explicit wait with custom polling interval and .ignoring(Exception.class).",
    code: "Wait<WebDriver> wait = new FluentWait<>(driver)\n  .withTimeout(Duration.ofSeconds(20)).pollingEvery(Duration.ofSeconds(2))\n  .ignoring(NoSuchElementException.class);"
  },
  {
    cat: "Selenium",
    q: "11. How to handle Basic Authentication Popup (Browser Username/Password)?",
    a: "Browser auth popups are NOT HTML alerts (switchTo().alert() fails).\n1. Use Selenium 4 HasAuthentication interface.\n2. Or pass credentials in URL: https://qa.com",
    code: "((HasAuthentication) driver).register(UsernameAndPassword.of(\"admin\", \"pass123\"));\ndriver.get(\"https://qa.com\");"
  },
  {
    cat: "Selenium",
    q: "12. Real-time uses of Chrome DevTools Protocol (CDP) in Selenium 4?",
    a: "1. Capture browser console JS errors & network 500 API failures.\n2. Mock Geolocation (Lat/Long).\n3. Emulate slow 3G/4G network speeds.\n4. Block ads/analytics URLs to speed up tests.",
    code: "DevTools devTools = ((ChromeDriver) driver).getDevTools();\ndevTools.createSession();\ndevTools.send(Network.enable(Optional.empty(), Optional.empty(), Optional.empty()));"
  },
  {
    cat: "Selenium",
    q: "13. How to find Broken Links & Broken Images on a Web Page?",
    a: "• Links: Collect all <a> hrefs, open HttpURLConnection, check responseCode >= 400.\n• Images: Check naturalWidth == 0 via JavaScriptExecutor.",
    code: "HttpURLConnection conn = (HttpURLConnection) new URL(url).openConnection();\nconn.setConnectTimeout(5000); conn.connect();\nif (conn.getResponseCode() >= 400) System.out.println(\"Broken: \" + url);"
  },
  {
    cat: "Selenium",
    q: "14. How to handle Auto-Suggest Dropdowns that disappear when inspecting?",
    a: "Open DevTools -> Sources tab -> type in input to open dropdown -> press F8 (Pause script execution). DOM freezes so you can inspect the dropdown list items easily.",
    code: "List<WebElement> opts = wait.until(ExpectedConditions.visibilityOfAllElementsLocatedBy(By.cssSelector(\"ul.sug li\")));\nfor (WebElement o : opts) if (o.getText().equalsIgnoreCase(\"Hyderabad\")) { o.click(); break; }"
  },
  {
    cat: "Selenium",
    q: "15. How to handle SVG Elements & HTML5 Canvas Charts?",
    a: "SVG uses a separate XML namespace, so standard //svg fails. Use //*[name()='svg']//*[local-name()='path']. For Canvas, click by X/Y offset using Actions.",
    code: "driver.findElement(By.xpath(\"//*[name()='svg' and @id='edit-icon']\")).click();"
  },
  {
    cat: "Selenium",
    q: "16. How to perform Drag & Drop when Actions.dragAndDrop() fails on HTML5?",
    a: "HTML5 drag-and-drop often ignores standard dragAndDrop(). Use clickAndHold(src).pause(300).moveToElement(dest).pause(300).release().perform(), or dispatch HTML5 JS drag events.",
    code: "new Actions(driver).clickAndHold(src).pause(Duration.ofMillis(300))\n  .moveToElement(dest).release().build().perform();"
  },
  {
    cat: "Selenium",
    q: "17. How to handle Infinite Scrolling pages (Amazon / LinkedIn)?",
    a: "Compare document.body.scrollHeight before and after scrolling to bottom via JSExecutor; stop loop when oldHeight == newHeight.",
    code: "long lastH = (long) js.executeScript(\"return document.body.scrollHeight\");\nwhile (true) {\n  js.executeScript(\"window.scrollTo(0, document.body.scrollHeight);\");\n  Thread.sleep(1500);\n  long newH = (long) js.executeScript(\"return document.body.scrollHeight\");\n  if (newH == lastH) break; lastH = newH;\n}"
  },
  {
    cat: "Selenium",
    q: "18. How to bypass Login across tests using Cookies?",
    a: "Login once (via UI or API), save cookies via driver.manage().getCookies(), and inject them into another session via addCookie() + driver.navigate().refresh().",
    code: "Set<Cookie> cookies = driver.manage().getCookies();\nfor (Cookie c : cookies) driver.manage().addCookie(c);\ndriver.navigate().refresh();"
  },
  {
    cat: "Selenium",
    q: "19. Difference between driver.close(), driver.quit() & Calling methods after quit()?",
    a: "• close(): Closes only the active tab/window.\n• quit(): Closes all tabs and kills the WebDriver process.\n• Calling any command after quit() throws NoSuchSessionException: Session ID is null.",
    code: "driver.quit(); // Always in @AfterMethod"
  },
  {
    cat: "Selenium",
    q: "20. What causes SessionNotCreatedException & InvalidSelectorException?",
    a: "• SessionNotCreatedException: Browser updated while driver binary is older (fixed by Selenium 4.6+ Selenium Manager) or user-data-dir lock.\n• InvalidSelectorException: XPath syntax typo or compound classes in By.className(\"btn primary\").",
    code: "// Wrong: By.className(\"btn primary\")\n// Right: By.cssSelector(\".btn.primary\")"
  },
  {
    cat: "Selenium",
