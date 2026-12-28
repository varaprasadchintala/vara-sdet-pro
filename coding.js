window.CODE_DATA.push(
  // ================= 1. LIST & SET (EASY & CLEAN) =================
  {
    cat: "List & Set",
    q: "1. Remove Duplicates from Array/List (Using LinkedHashSet)",
    a: "Simple Logic: Set never allows duplicates. Put all list items into a LinkedHashSet (it removes duplicates AND keeps original order).",
    code: "List<String> list = Arrays.asList(\"Java\", \"Selenium\", \"Java\", \"Playwright\");\nSet<String> unique = new LinkedHashSet<>(list);\nSystem.out.println(unique); // [Java, Selenium, Playwright]"
  },
  {
    cat: "List & Set",
    q: "2. Find ONLY Duplicate Elements in an Array (Using HashSet)",
    a: "Simple Logic: set.add(item) returns 'false' if the item is already inside the Set. So '!set.add(item)' catches duplicates easily.",
    code: "String[] arr = {\"QA\", \"Dev\", \"QA\", \"Prod\", \"Dev\"};\nSet<String> seen = new HashSet<>();\nfor (String s : arr) {\n  if (!seen.add(s)) System.out.println(\"Duplicate: \" + s);\n}"
  },
  {
    cat: "List & Set",
    q: "3. Find Common Elements Between Two Lists (retainAll)",
    a: "Simple Logic: Copy list1 into a new ArrayList and call list1.retainAll(list2). Only matching items remain!",
    code: "List<Integer> l1 = new ArrayList<>(Arrays.asList(1, 2, 3, 4));\nList<Integer> l2 = Arrays.asList(3, 4, 5, 6);\nl1.retainAll(l2);\nSystem.out.println(l1); //"
  },
  {
    cat: "List & Set",
    q: "4. Find Missing Number in Array 1 to N (Using HashSet)",
    a: "Simple Logic: Add all array numbers into a HashSet. Loop from 1 to N and check which number is NOT in the Set.",
    code: "int[] arr = {1, 2, 4, 5};\nSet<Integer> set = new HashSet<>();\nfor (int n : arr) set.add(n);\nfor (int i = 1; i <= 5; i++) {\n  if (!set.contains(i)) System.out.println(\"Missing: \" + i);\n}"
  },
  {
    cat: "List & Set",
    q: "5. Sort a List Ascending & Descending (Collections.sort)",
    a: "Simple Logic: Use Collections.sort(list) for ascending and Collections.reverseOrder() for descending.",
    code: "List<Integer> nums = Arrays.asList(40, 10, 30, 20);\nCollections.sort(nums); // [10, 20, 30, 40]\nCollections.sort(nums, Collections.reverseOrder()); //"
  },
  {
    cat: "List & Set",
    q: "6. Find Second Largest Number (Using TreeSet + List)",
    a: "Simple Logic: TreeSet automatically removes duplicates and sorts numbers ascending. Convert to ArrayList and pick 'size() - 2'.",
    code: "int[] arr = {10, 35, 20, 35, 5};\nTreeSet<Integer> set = new TreeSet<>();\nfor (int n : arr) set.add(n);\nList<Integer> list = new ArrayList<>(set);\nSystem.out.println(\"2nd Largest: \" + list.get(list.size() - 2)); // 20"
  },
  {
    cat: "List & Set",
    q: "7. Reverse a List Without Extra Loop (Collections.reverse)",
    a: "Simple Logic: Collections.reverse(list) reverses any ArrayList in-place in one line.",
    code: "List<String> tools = Arrays.asList(\"Selenium\", \"TestNG\", \"Cucumber\");\nCollections.reverse(tools);\nSystem.out.println(tools); // [Cucumber, TestNG, Selenium]"
  },

  // ================= 2. HASHMAP (MOST ASKED IN SDET) =================
  {
    cat: "HashMap",
    q: "8. Count Character Frequency in a String (HashMap)",
    a: "Simple Logic: Loop each character. Use map.getOrDefault(c, 0) + 1 to count how many times each letter appears.",
    code: "String s = \"automation\";\nMap<Character, Integer> map = new LinkedHashMap<>();\nfor (char c : s.toCharArray()) {\n  map.put(c, map.getOrDefault(c, 0) + 1);\n}\nSystem.out.println(map);"
  },
  {
    cat: "HashMap",
    q: "9. Count Word Frequency in a Sentence (HashMap)",
    a: "Simple Logic: Split sentence by space (' ') into words array, then count each word using map.getOrDefault(w, 0) + 1.",
    code: "String line = \"java selenium java playwright java\";\nMap<String, Integer> map = new HashMap<>();\nfor (String w : line.split(\" \")) {\n  map.put(w, map.getOrDefault(w, 0) + 1);\n}\nSystem.out.println(map); // {java=3, selenium=1, playwright=1}"
  },
  {
    cat: "HashMap",
    q: "10. Find First Non-Repeating Character in String (LinkedHashMap)",
    a: "Simple Logic: LinkedHashMap keeps characters in exact order. Count all chars first, then print the first char whose count == 1.",
    code: "String s = \"swiss\";\nMap<Character, Integer> map = new LinkedHashMap<>();\nfor (char c : s.toCharArray()) map.put(c, map.getOrDefault(c, 0) + 1);\nfor (char c : map.keySet()) {\n  if (map.get(c) == 1) { System.out.println(\"First Unique: \" + c); break; }\n}"
  },
  {
    cat: "HashMap",
    q: "11. Print Only Duplicate Characters with Count > 1 (HashMap)",
    a: "Simple Logic: Count characters in HashMap, then loop keySet() and print keys where map.get(key) > 1.",
    code: "String s = \"programming\";\nMap<Character, Integer> map = new HashMap<>();\nfor (char c : s.toCharArray()) map.put(c, map.getOrDefault(c, 0) + 1);\nfor (char c : map.keySet()) {\n  if (map.get(c) > 1) System.out.println(c + \" = \" + map.get(c));\n}"
  },
  {
    cat: "HashMap",
    q: "12. Two Sum Problem: Find Pair with Given Target Sum (HashMap)",
    a: "Simple Logic: For each number 'n', calculate needed = target - n. If 'needed' is already in map, we found the pair!",
    code: "int[] nums = {2, 7, 11, 15}; int target = 9;\nMap<Integer, Integer> map = new HashMap<>();\nfor (int i = 0; i < nums.length; i++) {\n  int diff = target - nums[i];\n  if (map.containsKey(diff)) System.out.println(\"Indices: \" + map.get(diff) + \", \" + i);\n  map.put(nums[i], i);\n}"
  },
  {
    cat: "HashMap",
    q: "13. Check if Two Strings are Anagrams (Using HashMap / Sort)",
    a: "Simple Logic: Anagrams have same letters in different order (listen & silent). Sort both char arrays and check Arrays.equals().",
    code: "char[] a = \"listen\".toCharArray();\nchar[] b = \"silent\".toCharArray();\nArrays.sort(a); Arrays.sort(b);\nSystem.out.println(Arrays.equals(a, b)); // true"
  },

  // ================= 3. SIMPLE LOOPS & STRINGS =================
  {
    cat: "Loops & Strings",
    q: "14. Reverse a String & Check Palindrome (Simple For Loop)",
    a: "Simple Logic: Start loop from last index (length - 1) down to 0, add each char to 'rev', then check s.equals(rev).",
    code: "String s = \"madam\", rev = \"\";\nfor (int i = s.length() - 1; i >= 0; i--) {\n  rev = rev + s.charAt(i);\n}\nSystem.out.println(s.equals(rev) ? \"Palindrome\" : \"Not Palindrome\");"
  },
  {
    cat: "Loops & Strings",
    q: "15. Reverse Each Word in a Sentence (Simple Loop)",
    a: "Simple Logic: Split sentence into words, reverse each word with a simple loop, and join with space.",
    code: "String str = \"Playwright with Java\";\nfor (String word : str.split(\" \")) {\n  String revWord = \"\";\n  for (int i = word.length() - 1; i >= 0; i--) revWord += word.charAt(i);\n  System.out.print(revWord + \" \");\n}"
  },
  {
    cat: "Loops & Strings",
    q: "16. Separate Letters, Numbers & Special Chars from String",
    a: "Simple Logic: Loop each char and use Character.isDigit(c) and Character.isLetter(c).",
    code: "String s = \"Vara@2026#QA\";\nString letters = \"\", digits = \"\", special = \"\";\nfor (char c : s.toCharArray()) {\n  if (Character.isLetter(c)) letters += c;\n  else if (Character.isDigit(c)) digits += c;\n  else special += c;\n}\nSystem.out.println(letters + \" | \" + digits + \" | \" + special);"
  },
  {
    cat: "Loops & Strings",
    q: "17. Count Vowels and Consonants in a String",
    a: "Simple Logic: Convert string to lowercase, loop each char, check if \"aeiou\".indexOf(c) != -1.",
    code: "String s = \"Automation\".toLowerCase();\nint vowels = 0, cons = 0;\nfor (char c : s.toCharArray()) {\n  if (\"aeiou\".indexOf(c) != -1) vowels++;\n  else if (c >= 'a' && c <= 'z') cons++;\n}\nSystem.out.println(\"Vowels: \" + vowels + \", Consonants: \" + cons);"
  },
  {
    cat: "Loops & Strings",
    q: "18. Swap Two Numbers Without Third Variable",
    a: "Simple Logic: Add both numbers into 'a', then subtract 'b' to get original 'a', then subtract new 'b' from 'a'.",
    code: "int a = 10, b = 20;\na = a + b; // 30\nb = a - b; // 10\na = a - b; // 20\nSystem.out.println(\"a=\" + a + \", b=\" + b);"
  },
  {
    cat: "Loops & Strings",
    q: "19. Fibonacci Series up to N Terms (Simple Loop)",
    a: "Simple Logic: Start with a=0, b=1. Print 'a', calculate next = a + b, then shift a = b and b = next.",
    code: "int a = 0, b = 1;\nfor (int i = 1; i <= 7; i++) {\n  System.out.print(a + \" \");\n  int next = a + b; a = b; b = next;\n}"
  },
  {
    cat: "Loops & Strings",
    q: "20. Check Prime Number (Simple Loop)",
    a: "Simple Logic: A prime number is only divisible by 1 and itself. Check if any number from 2 to n/2 divides 'n' evenly.",
    code: "int n = 17; boolean isPrime = n > 1;\nfor (int i = 2; i <= n / 2; i++) {\n  if (n % i == 0) { isPrime = false; break; }\n}\nSystem.out.println(isPrime ? \"Prime\" : \"Not Prime\");"
  }
);
