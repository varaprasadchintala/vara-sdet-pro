window.QA_DATA.push(
  // ================= CORE JAVA (15 REAL-TIME SCENARIOS) =================
  {
    cat: "Core Java",
    q: "1. Internal Working of HashMap & Java 8 Treeify Threshold?",
    a: "1. Calls key.hashCode() -> applies hash() -> finds bucket index via (n-1) & hash.\n2. If bucket is empty, inserts Node.\n3. On collision (same index), checks equals(): if true, overwrites value; else appends to LinkedList.\n4. Java 8: If bucket list >= 8 nodes AND table size >= 64, converts LinkedList to Balanced Red-Black Tree (O(log n) lookup).",
    code: "Map<String, String> env = new HashMap<>();\nenv.put(\"url\", \"https://app.com\");"
  },
  {
    cat: "Core Java",
    q: "2. Why is String Immutable in Java? (Security & SCP)",
    a: "1. String Constant Pool (SCP) shares literals across variables—mutability would corrupt other references.\n2. Thread-safe by default.\n3. Hashcode is cached at creation, making String ideal for HashMap keys.\n4. Security for DB URLs, passwords, and classloading.",
    code: "String a = \"SDET\"; String b = \"SDET\"; // Same SCP reference\nString c = new String(\"SDET\"); // New Heap object"
  },
  {
    cat: "Core Java",
    q: "3. How did you implement Singleton Pattern in your Framework?",
    a: "Private constructor + private static volatile instance + public static getInstance() with double-checked locking so ConfigReader or ReportManager is initialized only once in memory.",
    code: "public class ConfigReader {\n  private static volatile ConfigReader instance;\n  private ConfigReader() {}\n  public static ConfigReader getInstance() {\n    if(instance == null) synchronized(ConfigReader.class) { if(instance == null) instance = new ConfigReader(); }\n    return instance;\n  }\n}"
  },
  {
    cat: "Core Java",
    q: "4. How did you apply all 4 OOPs principles in your Automation Framework?",
    a: "• Encapsulation: Private By locators + public action methods in Page classes.\n• Inheritance: Test classes extend BaseTest to inherit setup/teardown.\n• Polymorphism: Overloaded click/wait methods & overridden ITestListener methods.\n• Abstraction: Interfaces like WebDriver, TakesScreenshot, IRetryAnalyzer.",
    code: "public void click(By loc) { driver.findElement(loc).click(); }\npublic void click(By loc, int sec) { waitFor(loc, sec).click(); }"
  },
  {
    cat: "Core Java",
    q: "5. ConcurrentModificationException & Real-Time Fixes?",
    a: "Occurs when structurally modifying an ArrayList or HashMap while iterating over it with a for-each loop.\nFixes: Use Iterator.remove(), list.removeIf(), or ConcurrentHashMap.",
    code: "list.removeIf(item -> item == null || item.isEmpty());"
  },
  {
    cat: "Core Java",
    q: "6. Comparable vs Comparator (Sorting Custom Test Data Objects)?",
    a: "• Comparable (java.lang): Single default sort order inside the class via compareTo().\n• Comparator (java.util): Multiple custom sort logics outside the class via compare() or Lambda.",
    code: "products.sort(Comparator.comparing(Product::getPrice).reversed());"
  },
  {
    cat: "Core Java",
    q: "7. HashMap vs LinkedHashMap vs TreeMap vs ConcurrentHashMap?",
    a: "• HashMap: Unordered, allows 1 null key, not thread-safe.\n• LinkedHashMap: Preserves insertion order (great for API response comparison).\n• TreeMap: Sorted ascending by keys, no null keys.\n• ConcurrentHashMap: Thread-safe segment/bucket locking, no null keys/values.",
    code: "Map<String, Integer> ordered = new LinkedHashMap<>();"
  },
  {
    cat: "Core Java",
    q: "8. Checked vs Unchecked Exceptions & Custom Framework Exception?",
    a: "• Checked (IOException, SQLException): Checked at compile time.\n• Unchecked (NullPointerException, NoSuchElementException): Runtime exceptions.\n• Create custom FrameworkException extending RuntimeException for clean failure logs.",
    code: "public class FrameworkException extends RuntimeException {\n  public FrameworkException(String msg, Throwable t) { super(msg, t); }\n}"
  },
  {
    cat: "Core Java",
    q: "9. final vs finally vs finalize() & try-with-resources?",
    a: "• final: Constant variable, non-overridable method, non-inheritable class.\n• finally: Always executes after try-catch.\n• try-with-resources: Automatically closes AutoCloseable resources (FileInputStream, XSSFWorkbook, Connection).",
    code: "try (FileInputStream fis = new FileInputStream(\"data.xlsx\")) {\n  // Auto-closed even if exception occurs\n}"
  },
  {
    cat: "Core Java",
    q: "10. String vs StringBuilder vs StringBuffer in Dynamic XPath/Payloads?",
    a: "• String: Immutable (creates new object on every '+' concatenation).\n• StringBuilder: Mutable, fastest, non-thread-safe (best inside methods).\n• StringBuffer: Mutable, thread-safe (synchronized).",
    code: "StringBuilder sb = new StringBuilder(\"//div[@id='\");\nsb.append(dynamicId).append(\"']\");"
  },
  {
    cat: "Core Java",
    q: "11. Java 8 Streams & Lambda Expressions in Selenium/API Validation?",
    a: "Used streams to extract text from List<WebElement>, filter non-empty values, sort dropdown options, and validate API JSON lists cleanly.",
    code: "List<String> actual = elements.stream()\n  .map(e -> e.getText().trim())\n  .filter(s -> !s.isEmpty())\n  .collect(Collectors.toList());"
  },
  {
    cat: "Core Java",
    q: "12. Difference between == and .equals() + hashCode() contract?",
    a: "• == compares memory references (addresses).\n• .equals() compares content/values.\n• Contract: If two objects are equal via equals(), they MUST have the same hashCode() (critical when storing custom objects in HashMap/HashSet).",
    code: "String s1 = new String(\"QA\"); String s2 = new String(\"QA\");\nSystem.out.println(s1 == s2); // false\nSystem.out.println(s1.equals(s2)); // true"
  },
  {
    cat: "Core Java",
    q: "13. Abstract Class vs Interface (Java 8+ Default & Static Methods)?",
    a: "• Abstract Class: Can have constructors, instance variables, and partial implementation (used for BasePage).\n• Interface: 100% abstraction contract, supports multiple inheritance, plus default & static methods in Java 8+.",
    code: "public interface Waitable { default void shortPause() { /* ... */ } }"
  },
  {
    cat: "Core Java",
    q: "14. Static Block vs Instance Block vs Constructor Execution Order?",
    a: "1. Static block (once when class loads into JVM).\n2. Instance initializer block (every time new object is created).\n3. Constructor (right after instance block).",
    code: "static { System.out.println(\"1. Loaded Config\"); }"
  },
  {
    cat: "Core Java",
    q: "15. Memory Management: Stack vs Heap & OutOfMemoryError in Automation?",
    a: "• Stack: Stores local variables & method call frames (Thread-safe).\n• Heap: Stores Objects & Strings (shared across threads).\n• OutOfMemoryError happens if large Excel workbooks, Base64 screenshots, or ThreadLocal drivers are not closed/removed.",
    code: "tlDriver.remove(); // Prevents Heap memory leak in parallel runs"
  },

  // ================= TESTNG (10 REAL-TIME SCENARIOS) =================
  {
    cat: "TestNG",
    q: "1. How to retry ONLY failed tests globally without editing @Test annotations?",
    a: "Implement IRetryAnalyzer for retry count logic, then implement IAnnotationTransformer and attach the retryAnalyzer dynamically to every @Test method via testng.xml <listeners>.",
    code: "public void transform(ITestAnnotation ann, Class c, Constructor con, Method m) {\n  ann.setRetryAnalyzer(RetryAnalyzer.class);\n}"
  },
  {
    cat: "TestNG",
    q: "2. Complete TestNG Annotations Execution Order?",
    a: "@BeforeSuite -> @BeforeTest -> @BeforeClass -> @BeforeMethod -> @Test -> @AfterMethod -> @AfterClass -> @AfterTest -> @AfterSuite.\nNote: @BeforeMethod/@AfterMethod run before/after every @Test.",
    code: "@BeforeMethod public void setup() {}\n@AfterMethod public void tearDown() {}"
  },
  {
    cat: "TestNG",
    q: "3. Parallel Execution in TestNG (testng.xml & DataProvider)?",
    a: "Set parallel=\"methods\" or \"tests\" with thread-count=\"4\" in testng.xml. For parallel DataProvider, use @DataProvider(name=\"data\", parallel=true) and control threads via data-provider-thread-count.",
    code: "<suite name=\"Suite\" parallel=\"methods\" thread-count=\"4\" data-provider-thread-count=\"3\">"
  },
  {
    cat: "TestNG",
    q: "4. SoftAssert vs HardAssert — Why must you instantiate SoftAssert inside @Test?",
    a: "• HardAssert stops execution immediately on failure.\n• SoftAssert records all failures and throws them only when assertAll() is called.\n• Always create 'new SoftAssert()' inside each @Test method (never globally) so failures from Test 1 don't leak into Test 2.",
    code: "SoftAssert soft = new SoftAssert();\nsoft.assertEquals(actual, expected);\nsoft.assertAll();"
  },
  {
    cat: "TestNG",
    q: "5. dependsOnMethods vs dependsOnGroups & alwaysRun=true?",
    a: "If parent test fails, dependent tests are SKIPPED. Adding alwaysRun=true forces dependent test to run regardless of parent outcome (useful for cleanup/verification).",
    code: "@Test(dependsOnMethods = \"placeOrder\", alwaysRun = true)\npublic void checkOrderHistory() {}"
  },
  {
    cat: "TestNG",
    q: "6. ITestListener Implementation for ExtentReports & Failure Screenshots?",
    a: "Implement ITestListener: onTestStart() initializes ExtentTest, onTestFailure() captures screenshot and attaches to report, onFinish() calls extent.flush().",
    code: "public void onTestFailure(ITestResult res) {\n  // Capture screenshot & attach to ExtentReports\n}"
  },
  {
    cat: "TestNG",
    q: "7. How to run specific groups & exclude flaky tests via Maven CLI?",
    a: "Configure groups in testng.xml (<include name=\"Smoke\"/><exclude name=\"Flaky\"/>) or pass via Maven command line: mvn test -Dgroups=Smoke.",
    code: "mvn test -DsuiteXmlFile=testng.xml -Dgroups=Regression"
  },
  {
    cat: "TestNG",
