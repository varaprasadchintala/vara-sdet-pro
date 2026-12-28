window.QA_DATA = window.QA_DATA || [];

window.QA_DATA.push(
  {
    id: "java_1",
    category: "Core Java",
    q: "Where did you apply OOPs concepts (Encapsulation, Inheritance, Polymorphism, Abstraction) in your framework?",
    a: `We used Inheritance by having all Test classes extend BaseClass to reuse initDriver() and quitDriver(). We used Encapsulation in Page Objects and API POJOs by keeping WebElements and fields private with public action/getter methods. We used Method Overloading in BaseClass.initDriver() and Interface Abstraction with WebDriver, ITestListener, and IRetryAnalyzer.`
  },
  {
    id: "java_2",
    category: "Core Java",
    q: "Difference between ArrayList and LinkedList, and which do you use in automation?",
    a: `ArrayList uses a dynamic resizable array internally, making index-based lookups like list.get(i) O(1) fast, whereas LinkedList uses a doubly-linked list which is faster for frequent middle insertions/deletions. In automation, we use ArrayList 95% of the time when storing web table column values or API response lists.`
  },
  {
    id: "java_3",
    category: "Core Java",
    q: "Difference between HashSet, LinkedHashSet, and TreeSet?",
    a: `All three store only unique elements. HashSet gives fastest O(1) lookup with no guaranteed order, LinkedHashSet preserves the exact insertion order, and TreeSet stores elements in sorted ascending order.`
  },
  {
    id: "java_4",
    category: "Core Java",
    q: "Difference between HashMap, LinkedHashMap, Hashtable, and ConcurrentHashMap?",
    a: `HashMap allows one null key and multiple null values, is non-synchronized (fast), and maintains no order. LinkedHashMap preserves insertion order, Hashtable is legacy thread-safe and allows zero nulls, while ConcurrentHashMap provides segment-level thread safety for parallel test data caching.`
  },
  {
    id: "java_5",
    category: "Core Java",
    q: "Difference between String, StringBuilder, and StringBuffer?",
    a: `String is immutable (stored in the String Constant Pool), so every concatenation creates a new object. StringBuilder is mutable and non-synchronized (fastest for building dynamic SQL queries or JSON payloads in single threads), whereas StringBuffer is mutable and thread-safe.`
  },
  {
    id: "java_6",
    category: "Core Java",
    q: "Difference between == operator and .equals() method in Java?",
    a: `The == operator compares object memory references (whether two variables point to the exact same heap object), whereas .equals() compares the actual content/values inside the objects (like comparing expected vs actual UI text strings).`
  },
  {
    id: "java_7",
    category: "Core Java",
    q: "Difference between final, finally, and finalize() in Java?",
    a: `final is a keyword used to make variables constant, prevent method overriding, or prevent class inheritance. finally is a try-catch block that always executes for cleanup like closing JDBC connections or FileInputStreams, while finalize() is a deprecated Object method before garbage collection.`
  },
  {
    id: "java_8",
    category: "Core Java",
    q: "Difference between Checked (Compile-time) and Unchecked (Runtime) Exceptions with framework examples?",
    a: `Checked exceptions like IOException or SQLException are verified at compile time when reading config.properties or querying JDBC, forcing us to handle them with try-catch or throws. Unchecked exceptions extend RuntimeException—such as NoSuchElementException, StaleElementReferenceException, or NullPointerException—and happen during test execution.`
  },
  {
    id: "java_9",
    category: "Core Java",
    q: "Difference between throw and throws keywords in Java?",
    a: `throw is used inside a method body to explicitly throw a single exception object (e.g., throw new RuntimeException("Failed to load config")). throws is declared in the method signature to warn callers that the method might propagate checked exceptions like IOException.`
  },
  {
    id: "java_10",
    category: "Core Java",
    q: "Difference between Abstract Class and Interface in Java 8+?",
    a: `An interface supports multiple inheritance and defines a pure contract with abstract, default, and static methods (no instance state). An abstract class can have constructors, instance variables, and concrete methods, and a class can extend only one abstract class.`
  },
  {
    id: "java_11",
    category: "Core Java",
    q: "What is the static keyword in Java and where did you use it in your framework?",
    a: `static members belong to the class rather than individual objects, sharing a single memory copy. In our framework, we used static for Properties prop, Logger log, and ThreadLocal<WebDriver> driver in BaseClass so every Page Object and Hook accesses the same driver manager cleanly.`
  },
  {
    id: "java_12",
    category: "Core Java",
    q: "Difference between Method Overloading and Method Overriding?",
    a: `Method Overloading (compile-time polymorphism) occurs within the same class using the same method name with different parameter counts or types. Method Overriding (runtime polymorphism) occurs when a child class redefines a parent class method with the exact same signature.`
  },
  {
    id: "java_13",
    category: "Core Java",
    q: "How does HashMap work internally in Java (put and get)?",
    a: `HashMap computes a hashCode() from the key to find the bucket index in an internal Node array. If multiple keys land in the same bucket (hash collision), it stores them as a LinkedList—and converts that bucket into a balanced Red-Black Tree once collisions exceed 8 nodes in Java 8+ for O(log n) lookup.`
  },
  {
    id: "java_14",
    category: "Core Java",
    q: "What is try-with-resources in Java and where do you use it?",
    a: `Introduced in Java 7, try(Resource r = ...) automatically closes any class implementing AutoCloseable (like FileInputStream, XSSFWorkbook, or JDBC Connection) as soon as the block finishes, eliminating manual finally close boilerplate.`
  },
  {
    id: "java_15",
    category: "Core Java",
    q: "Difference between Comparable and Comparator in Java?",
    a: `Comparable is implemented inside the class itself using compareTo() to define one natural sorting order (e.g., sorting products by ID). Comparator is a separate external class or lambda using compare() to sort objects by multiple custom fields like price or rating.`
  },
  {
    id: "tng_1",
    category: "TestNG",
    q: "Explain the complete TestNG annotation execution order.",
    a: `TestNG executes in strict top-down hierarchy: @BeforeSuite -> @BeforeTest -> @BeforeClass -> @BeforeMethod -> @Test -> @AfterMethod -> @AfterClass -> @AfterTest -> @AfterSuite.`
  },
  {
    id: "tng_2",
    category: "TestNG",
    q: "How does TestNG handle negative, zero, and duplicate priorities?",
    a: `TestNG runs lowest integer priority first: priority = -1 executes before default priority = 0, which executes before priority = 1. If two @Test methods share the same priority, TestNG executes them alphabetically by method name.`
  },
  {
    id: "tng_3",
    category: "TestNG",
    q: "Difference between invocationCount, threadPoolSize, and timeOut in @Test?",
    a: `invocationCount = 5 runs the same @Test method 5 times sequentially. Adding threadPoolSize = 3 runs those 5 invocations across 3 parallel threads, while timeOut = 10000 fails the test if a single execution exceeds 10 seconds.`
  },
  {
    id: "tng_4",
    category: "TestNG",
    q: "How does @DataProvider work and how do you run DataProvider rows in parallel?",
    a: `@DataProvider returns a 2D Object[][] array (or Iterator<Object[]>) feeding multiple test data rows into a single @Test method. Adding @DataProvider(parallel = true) executes all data rows concurrently across threads.`
  },
  {
    id: "tng_5",
    category: "TestNG",
    q: "Difference between @Parameters in testng.xml and @DataProvider?",
    a: `@Parameters injects single environment configuration values (like browser="chrome" or env="qa") from testng.xml into @BeforeMethod or @Test. @DataProvider supplies bulk multi-row test data sets from Excel or JSON to repeat a test across many scenarios.`
  },
  {
    id: "tng_6",
    category: "TestNG",
    q: "Difference between dependsOnMethods and priority in TestNG?",
    a: `priority only controls execution order—if loginTest fails, addToCartTest still runs and fails unnecessarily. With dependsOnMethods = {"loginTest"}, TestNG automatically marks dependent tests as SKIPPED if loginTest fails, saving execution time.`
  },
  {
    id: "tng_7",
    category: "TestNG",
    q: "How do you run only Smoke or Regression tests in TestNG using Groups?",
    a: `We tag methods with @Test(groups = {"Smoke"}) or @Test(groups = {"Regression"}) and configure <groups><run><include name="Smoke"/></run></groups> inside testng.xml (or pass -Dgroups=Smoke via Maven CLI).`
  },
  {
    id: "tng_8",
    category: "TestNG",
    q: "Difference between parallel='methods', parallel='classes', and parallel='tests' in testng.xml?",
    a: `parallel='methods' runs every @Test method in its own thread (fastest). parallel='classes' runs different test classes concurrently while methods inside a class run sequentially, and parallel='tests' runs each <test> XML block in a separate thread (ideal for cross-browser Chrome + Edge runs).`
  },
  {
    id: "tng_9",
    category: "TestNG",
    q: "How do ITestListener and IAnnotationTransformer differ in TestNG?",
    a: `ITestListener hooks into test lifecycle events (onTestStart, onTestFailure for ExtentReports screenshots, onFinish). IAnnotationTransformer modifies @Test annotations dynamically at runtime before execution—we register it in testng.xml <listeners> to attach IRetryAnalyzer to every test.`
  },
  {
    id: "tng_10",
    category: "TestNG",
    q: "How do you skip a test conditionally at runtime in TestNG?",    a: `Besides @Test(enabled = false) at compile time, we throw new SkipException("Skipping because feature flag is disabled") inside the @Test method at runtime so TestNG marks it cleanly as SKIPPED instead of FAILED.`
  }
);

