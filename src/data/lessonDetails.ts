import type { ContentSection } from "./content";

export interface LanguageSpecification {
  version: string;
  runtime: string;
  paradigm: string;
  quirks: string[];
  compilerErrors: string[];
  idioms: string[];
  bestPractices: string[];
}

export const LANGUAGE_SPECS: Record<string, LanguageSpecification> = {
  python: {
    version: "Python 3.12+",
    runtime: "CPython bytecode interpreter with Global Interpreter Lock (GIL) and reference counting GC",
    paradigm: "Multi-paradigm (Dynamic, Object-Oriented, Functional)",
    quirks: [
      "Mutable default arguments (def f(x=[])) are evaluated once at function definition time, leaking state across calls",
      "Identity ('is') checks physical memory address id(), whereas equality ('==') checks value equivalence",
      "Small integers from -5 to 256 are pre-allocated singletons in CPython memory",
      "Variables have function-level scope, not block-level scope (for-loops and if-blocks do not create new scopes)",
      "Floating-point math follows IEEE 754: 0.1 + 0.2 != 0.3 (0.30000000000000004)"
    ],
    compilerErrors: [
      "TypeError: can only concatenate str (not 'int') to str",
      "UnboundLocalError: local variable referenced before assignment",
      "AttributeError: 'NoneType' object has no attribute 'x'",
      "IndexError: list index out of range",
      "KeyError: key not found in dictionary (use dict.get(k) instead)"
    ],
    idioms: [
      "EAFP: 'Easier to Ask for Forgiveness than Permission' using try/except instead of pre-checking",
      "List, dict, and set comprehensions for clean declarative transformations",
      "Context managers (with open(...) as f) for deterministic resource cleanup",
      "Dataclasses (@dataclass(frozen=True)) for clean immutable data modeling"
    ],
    bestPractices: [
      "Follow PEP 8 naming: snake_case for functions/variables, PascalCase for classes",
      "Always use virtual environments (python -m venv .venv) to isolate dependencies",
      "Annotate function signatures with type hints (PEP 484) and verify with Mypy"
    ]
  },
  javascript: {
    version: "ECMAScript 2024+",
    runtime: "V8 Engine with single-threaded Event Loop, Call Stack, Microtasks, and TurboFan JIT",
    paradigm: "Multi-paradigm (Event-Driven, Functional, Prototypal Object-Oriented)",
    quirks: [
      "Loose equality (==) performs aggressive type coercion (e.g. [] == ![] evaluates to true)",
      "Hoisting: var declarations are hoisted and initialized to undefined; let/const are in the Temporal Dead Zone (TDZ)",
      "The 'this' keyword is bound at call time (dynamic binding), whereas arrow functions retain lexical 'this'",
      "Arrays are objects with numeric keys: [10, 2].sort() sorts alphabetically ('10', '2') giving [10, 2]",
      "typeof null === 'object' is a legacy bug preserved for web compatibility"
    ],
    compilerErrors: [
      "TypeError: Cannot read properties of undefined (reading 'x')",
      "ReferenceError: Cannot access 'x' before initialization (TDZ violation)",
      "SyntaxError: Identifier 'x' has already been declared",
      "RangeError: Maximum call stack size exceeded (unbounded recursion)"
    ],
    idioms: [
      "Always use strict equality (===) and strict inequality (!==)",
      "Optional chaining (?.) and nullish coalescing (??) for defensive property access",
      "Immutable array transformations using map(), filter(), reduce(), and flatMap()",
      "Async/await with try/catch instead of nested promise chains"
    ],
    bestPractices: [
      "Prefer const by default; only use let when reassigning a variable",
      "Never mutate function arguments directly; return newly cloned copies",
      "Keep functions pure and avoid polluting the global window/globalThis object"
    ]
  },
  typescript: {
    version: "TypeScript 5.5+",
    runtime: "Transpiles to clean JavaScript; static structural type checking at compile-time with zero runtime overhead",
    paradigm: "Statically Typed Multi-paradigm with Structural Subtyping (Duck Typing)",
    quirks: [
      "Types are erased at runtime: you cannot check 'if (x instanceof MyInterface)'",
      "Structural typing: if an object has the same shape/properties, TypeScript considers it compatible",
      "The 'any' type disables all type checking; prefer 'unknown' for safely unvalidated inputs",
      "Array element access arr[i] returns T, not T | undefined, unless noUncheckedIndexedAccess is enabled"
    ],
    compilerErrors: [
      "TS2322: Type 'string' is not assignable to type 'number'",
      "TS2339: Property 'x' does not exist on type 'User'",
      "TS2345: Argument of type 'null' is not assignable to parameter of type 'string'",
      "TS18048: 'user' is possibly 'undefined'"
    ],
    idioms: [
      "Discriminated unions with a common literal 'kind' or 'type' tag for exhaustive pattern matching",
      "Type narrowing with typeof, instanceof, in, and custom type predicates (arg is Type)",
      "Utility types: Partial<T>, Required<T>, Pick<T, K>, Omit<T, K>, Record<K, V>"
    ],
    bestPractices: [
      "Enable 'strict: true' in tsconfig.json for bulletproof soundness",
      "Use 'interface' for public object shapes and 'type' for unions, tuples, and primitives",
      "Never use 'as any' type casting to silence compiler errors"
    ]
  },
  c: {
    version: "C17 / C23",
    runtime: "Compiled directly to native machine code; manual memory management with zero runtime overhead",
    paradigm: "Procedural / Imperative Systems Programming",
    quirks: [
      "Arrays automatically decay into pointers to their first element when passed to functions",
      "C strings are raw character arrays terminated by a null byte ('\\0'); forgetting '\\0' causes buffer overruns",
      "Memory layout: Text segment (code), Data/BSS (globals), Stack (local frames), Heap (malloc allocations)",
      "Reading uninitialized memory or out-of-bounds array indexes is Undefined Behavior (UB)"
    ],
    compilerErrors: [
      "Segmentation fault (core dumped) - Attempted to access memory address 0x0 or unmapped memory",
      "warning: assignment makes integer from pointer without a cast [-Wint-conversion]",
      "warning: implicit declaration of function 'x' [-Wimplicit-function-declaration]",
      "error: dereferencing pointer to incomplete type 'struct Node'"
    ],
    idioms: [
      "Always check if malloc/calloc returned NULL before using allocated pointers",
      "Always free allocated memory and set ptr = NULL to prevent dangling pointer bugs",
      "Use sizeof(type) or sizeof(*ptr) rather than hardcoded byte counts"
    ],
    bestPractices: [
      "Compile with '-Wall -Wextra -Werror -pedantic -std=c23' to treat warnings as fatal",
      "Use Valgrind or AddressSanitizer (-fsanitize=address) to detect memory leaks and buffer overflows",
      "Prefer snprintf over sprintf and strncpy over strcpy to prevent security vulnerabilities"
    ]
  },
  cpp: {
    version: "C++23",
    runtime: "Native machine code with zero-cost abstractions, deterministic destructors (RAII), and manual/smart pointer memory",
    paradigm: "Multi-paradigm (Systems, Object-Oriented, Generic Metaprogramming)",
    quirks: [
      "RAII: Object destructors run automatically when leaving scope, releasing memory, locks, and file handles",
      "Move semantics (std::move, &&): transfers ownership of heap memory without deep-copying bytes",
      "The Rule of Five: If you implement a destructor, implement copy/move constructors and copy/move assignments",
      "Virtual functions use Vtables (virtual function tables) requiring a pointer dereference at runtime",
      "Base class destructors must be declared 'virtual', otherwise deleting a derived pointer leaks derived memory"
    ],
    compilerErrors: [
      "error: use of deleted function 'unique_ptr(const unique_ptr&)' (Attempted to copy a move-only smart pointer)",
      "error: cannot bind rvalue reference of type 'X&&' to lvalue of type 'X'",
      "error: no matching function for call (template concept constraint violation)",
      "std::bad_alloc: out of memory on heap allocation"
    ],
    idioms: [
      "Rule of Zero: Use standard smart pointers and STL containers so you write zero manual destructors",
      "std::make_unique and std::make_shared for exception-safe smart pointer creation",
      "Modern C++20/23 ranges and views (e.g. data | std::views::filter | std::views::transform)"
    ],
    bestPractices: [
      "Never use raw owning pointers (new/delete); use std::unique_ptr or std::shared_ptr",
      "Pass large read-only objects by const reference (const std::string&), and cheap scalars by value",
      "Constrain templates using C++20 Concepts instead of cryptic SFINAE templates"
    ]
  },
  csharp: {
    version: "C# 12 / .NET 8",
    runtime: "Common Language Runtime (CLR) executing Intermediate Language (IL) with RyuJIT and generational GC",
    paradigm: "Multi-paradigm (Object-Oriented, Functional, Component-Oriented)",
    quirks: [
      "Value types (structs, primitives) live on the stack; reference types (classes, strings) live on the heap",
      "Nullable reference types (string?) generate compiler warnings when potential null dereferences occur",
      "LINQ queries use Deferred Execution: evaluation happens only when iterating or calling ToList()/ToArray()",
      "Span<T> and ReadOnlySpan<T> provide zero-allocation contiguous memory slicing for high performance",
      "Properties with auto-getters/setters (public string Name { get; init; }) provide encapsulated property access"
    ],
    compilerErrors: [
      "CS8602: Dereference of a possibly null reference",
      "CS0103: The name 'x' does not exist in the current context",
      "CS0266: Cannot implicitly convert type 'double' to 'int'",
      "System.InvalidOperationException: Collection was modified; enumeration operation may not execute"
    ],
    idioms: [
      "Pattern matching with 'is' and switch expressions (shape switch { Circle c => ..., _ => ... })",
      "LINQ method syntax (items.Where(...).Select(...).OrderBy(...))",
      "Asynchronous programming with async/await, Task<T>, and CancellationTokens"
    ],
    bestPractices: [
      "Use record types for immutable data transfer objects with built-in value equality",
      "Always pass and honor CancellationToken across asynchronous API boundaries",
      "Leverage dependency injection via IServiceCollection in modern ASP.NET Core applications"
    ]
  },
  rust: {
    version: "Rust 2024 Edition",
    runtime: "Native machine code; compile-time borrow checker guarantees memory safety without a garbage collector",
    paradigm: "Systems Programming, Functional, Fearless Concurrency",
    quirks: [
      "Variables are immutable by default; mutability must be explicitly declared with 'mut'",
      "3 Laws of Ownership: Each value has an owner; only one owner at a time; when owner goes out of scope, value is dropped",
      "Borrowing rule: You can have either one mutable reference (&mut T) OR any number of immutable references (&T), never both",
      "There is no 'null'; missing values are modeled explicitly with the Option<T> enum (Some(T) or None)",
      "Errors are recoverable values with Result<T, E> and propagated with the '?' operator"
    ],
    compilerErrors: [
      "error[E0382]: borrow of moved value: 'x' (Attempted to use variable after ownership was moved)",
      "error[E0502]: cannot borrow 'x' as mutable because it is also borrowed as immutable",
      "error[E0106]: missing lifetime specifier (compiler cannot infer reference lifetime)",
      "error[E0308]: mismatched types: expected 'u32', found 'i32'"
    ],
    idioms: [
      "Exhaustive pattern matching with 'match' and concise unwrapping with 'if let' or 'let else'",
      "Iterator pipelines (iter().map().filter().collect()) compiled to zero-cost assembly",
      "Interior mutability with RefCell<T> or Arc<Mutex<T>> for controlled shared mutation"
    ],
    bestPractices: [
      "Embrace compiler error messages: Rustc explains exactly what went wrong and suggests the fix",
      "Prefer passing borrowed references (&str, &[T]) over owned allocations (String, Vec<T>)",
      "Never use .unwrap() in production library code; handle errors with '?' or unwrap_or_else"
    ]
  },
  go: {
    version: "Go 1.22+",
    runtime: "Compiled native binary with lightweight M:N scheduler, garbage collection, and 2KB initial goroutine stacks",
    paradigm: "Concurrent Systems Programming with Communicating Sequential Processes (CSP)",
    quirks: [
      "No classes or inheritance: Go uses structs and composition via struct embedding",
      "Interfaces are implemented implicitly: If a type has the required methods, it implements the interface automatically",
      "No exceptions: Functions return (result, error) tuples; errors are inspected explicitly with 'if err != nil'",
      "Slices are lightweight headers pointing to underlying arrays; appending past capacity reallocates memory",
      "Pointers exist (& and *), but pointer arithmetic (ptr++) is forbidden for memory safety"
    ],
    compilerErrors: [
      "fatal error: all goroutines are asleep - deadlock! (Channels waiting with no active sender/receiver)",
      "cannot use x (type int) as type int64 in assignment (Go requires explicit type conversions)",
      "declared and not used: 'x' (Unused variables are compile-time errors in Go)",
      "panic: runtime error: index out of range [5] with length 5"
    ],
    idioms: [
      "Do not communicate by sharing memory; share memory by communicating (Goroutines & Channels)",
      "Use 'defer' immediately after acquiring a resource (file, mutex, connection) for guaranteed cleanup",
      "The 'comma-ok' idiom: val, ok := myMap[key] or val, ok := ch.(Type)"
    ],
    bestPractices: [
      "Always pass context.Context as the first parameter to long-running or network functions",
      "Run tests with the race detector enabled: 'go test -race ./...'",
      "Keep interfaces small and consumer-driven (e.g. io.Reader with 1 method)"
    ]
  },
  java: {
    version: "Java 21 LTS / Java 25",
    runtime: "Java Virtual Machine (JVM) executing bytecode with HotSpot JIT, Generational Garbage Collection, and Virtual Threads",
    paradigm: "Class-based Object-Oriented with Functional Streams and Pattern Matching",
    quirks: [
      "Everything lives in a class; primitives (int, boolean) are stack-allocated, all objects are heap-allocated",
      "Generics use Type Erasure: List<String> and List<Integer> share the exact same raw List class at runtime",
      "The String Constant Pool deduplicates string literals, but 'new String(\"x\")' forces a new heap object",
      "Integer caching: Integer.valueOf(100) == Integer.valueOf(100) is true, but 500 == 500 is false due to -128..127 cache",
      "Checked exceptions must be declared in method signatures (throws IOException) or caught"
    ],
    compilerErrors: [
      "java.lang.NullPointerException (Attempted to invoke method on null object reference)",
      "java.lang.ClassCastException: class A cannot be cast to class B",
      "java.util.ConcurrentModificationException (Mutating a collection while iterating over it)",
      "error: variable x might not have been initialized"
    ],
    idioms: [
      "Use modern Java Records (public record User(int id, String name)) for immutable data carriers",
      "Declarative data processing with the Streams API (stream().filter().map().toList())",
      "Virtual Threads (Executors.newVirtualThreadPerTaskExecutor()) for millions of concurrent I/O tasks"
    ],
    bestPractices: [
      "Always use try-with-resources for AutoCloseable resources (database connections, files)",
      "Prefer composition and interfaces over deep class inheritance hierarchies",
      "Use Pattern Matching for switch expressions to eliminate fragile instanceof cascades"
    ]
  },
  php: {
    version: "PHP 8.3+",
    runtime: "Zend Engine with OPcache, Fibers for cooperative multitasking, and JIT compilation",
    paradigm: "Object-Oriented, Procedural, Server-Side Web Execution",
    quirks: [
      "PHP execution is shared-nothing: every HTTP request boots a clean state and shuts down on termination",
      "Type juggling: '0' is considered falsy, and in older PHP '10' == 10 coerced types (use strict_types=1)",
      "Arrays are ordered associative hash maps under the hood (Zend Hash Table)",
      "Superglobals ($_GET, $_POST, $_SESSION) are available globally without explicit import",
      "Constructor property promotion (public function __construct(public string $name)) simplifies class boilerplate"
    ],
    compilerErrors: [
      "Fatal error: Uncaught TypeError: Return value must be of type string, int returned",
      "Parse error: syntax error, unexpected token '=>', expecting ';'",
      "Fatal error: Call to a member function on null",
      "Warning: Undefined array key 'id'"
    ],
    idioms: [
      "Declare declare(strict_types=1); as the first statement in every PHP file",
      "Match expressions (match($x) { 1 => 'one', default => 'other' }) replacing switch statements",
      "Nullsafe operator ($user?->profile?->avatar) for safe nested property access",
      "PDO with prepared statements for SQL injection prevention"
    ],
    bestPractices: [
      "Always enforce strict types and use PHP-FIG PSR standards (PSR-12 formatting)",
      "Use modern dependency management via Composer with autoloader optimization (composer dump-autoload -o)",
      "Never echo unescaped user input; use htmlspecialchars($input, ENT_QUOTES, 'UTF-8')"
    ]
  },
  ruby: {
    version: "Ruby 3.3+",
    runtime: "CRuby / MRI with YJIT (Rust-backed Just-In-Time compiler) and conservative mark-and-sweep GC",
    paradigm: "Pure Object-Oriented (Everything is an Object) with Dynamic Metaprogramming",
    quirks: [
      "Only false and nil are falsy in Ruby; the number 0, empty string '', and empty array [] are all TRUTHY",
      "Parentheses are optional for method calls: puts 'hello' is identical to puts('hello')",
      "Blocks, Procs, and Lambdas: Lambdas enforce argument count and return to the caller; Procs return from the enclosing method",
      "Open classes (Monkey patching): Any built-in class (even String or Integer) can be modified at runtime",
      "Symbols (:name) are immutable, interned identifiers; strings ('name') create mutable heap objects"
    ],
    compilerErrors: [
      "NoMethodError: undefined method 'foo' for nil:NilClass",
      "ArgumentError: wrong number of arguments (given 2, expected 1)",
      "NameError: uninitialized constant User",
      "SyntaxError: unexpected end-of-input, expecting keyword_end"
    ],
    idioms: [
      "Idiomatic enumerable chaining (.select, .map, .reject, .reduce)",
      "Safe navigation operator (&.) for optional method calls (user&.account&.balance)",
      "Memoization using conditional assignment: @user ||= fetch_user",
      "Predicate methods ending in '?' (empty?, valid?) and destructive methods ending in '!' (sort!)"
    ],
    bestPractices: [
      "Follow community RuboCop style guidelines and prefer block syntax { ... } for single lines and do...end for multi-line",
      "Avoid monkey-patching core classes in shared gems; use Ruby Refinements instead",
      "Enable YJIT with '--yjit' in production for 15-30% faster web request latency"
    ]
  },
  swift: {
    version: "Swift 5.10 / Swift 6",
    runtime: "LLVM native compiled binaries with Automatic Reference Counting (ARC) and Strict Concurrency actors",
    paradigm: "Protocol-Oriented, Functional, Strongly-Typed Systems & Application Programming",
    quirks: [
      "Value types vs Reference types: Structs and Enums are value types (copied on assignment with copy-on-write); Classes are reference types",
      "Strong Reference Cycles (retain cycles) between classes cause memory leaks; broken using 'weak' or 'unowned' references",
      "Optionals: Variables cannot be nil unless declared as Optional (T?); forced unwrapping (t!) causes fatal runtime crashes",
      "Guard statements: 'guard let x = opt else { return }' guarantees variable scope for the remainder of the function",
      "Swift 6 Concurrency: Data races are caught at compile-time using Sendable types and Actor isolation"
    ],
    compilerErrors: [
      "Fatal error: Unexpectedly found nil while unwrapping an Optional value",
      "error: cannot convert value of type 'String' to specified type 'Int'",
      "error: mutation of captured var in concurrently-executing code (Swift 6 strict concurrency check)",
      "error: missing argument for parameter 'title' in call"
    ],
    idioms: [
      "Protocol-Oriented Architecture: Define behavior with protocols and provide default implementations via extensions",
      "Pattern matching with 'if let', 'guard let', and switch expressions over algebraic data type Enums",
      "Property wrappers (@State, @Binding, @Published) in SwiftUI for reactive UI synchronization"
    ],
    bestPractices: [
      "Default to 'struct' by default; only use 'class' when you require reference identity or inheritance",
      "Never use force unwrap (!) in production iOS/macOS applications",
      "Adopt Swift structured concurrency (async/await and TaskGroup) instead of legacy completion handlers"
    ]
  },
  kotlin: {
    version: "Kotlin 2.0+ (K2 Compiler)",
    runtime: "Compiles to JVM bytecode (compatible with Java 8-21), Kotlin/JS, and Kotlin/Native (LLVM)",
    paradigm: "Pragmatic Multi-paradigm (Object-Oriented, Functional, Coroutine-based Concurrency)",
    quirks: [
      "Billion-dollar mistake solved: Types are non-nullable by default (String); nullable types (String?) require explicit safe calls (?.)",
      "Smart casting: After an 'if (x is String)' check, the compiler automatically casts x to String without manual casting",
      "Coroutines: Lightweight user-space threads; 100,000 coroutines can run concurrently on a single OS thread without OOM",
      "Data classes automatically generate equals(), hashCode(), toString(), componentN(), and copy() methods",
      "Extension functions allow adding new methods to third-party classes without inheritance (fun String.clean() = ...)"
    ],
    compilerErrors: [
      "NullPointerException (Only when interoperating with legacy Java platforms or using the !! assertion operator)",
      "Type mismatch: inferred type is String? but String was expected",
      "Smart cast to 'User' is impossible, because 'user' is a mutable property that could have been changed by another thread",
      "Unresolved reference: 'x'"
    ],
    idioms: [
      "Scope functions: let, apply, run, also, with for clean context-specific transformations",
      "When expressions with exhaustive branch matching: when (val state = api.load()) { is Success -> ... }",
      "Structured concurrency with CoroutineScope and StateFlow / SharedFlow for reactive reactive event pipelines"
    ],
    bestPractices: [
      "Avoid the double-bang operator (!!); handle nullability gracefully using elvis operator (?:) or '?.'",
      "Use sealed interfaces or sealed classes for exhaustive domain modeling and finite state machines",
      "Prefer read-only 'val' over mutable 'var', and immutable collections (listOf()) over mutable collections"
    ]
  },
  dart: {
    version: "Dart 3.4+",
    runtime: "Dart VM with JIT compilation for instant Flutter Hot Reload and AOT compilation to ARM/x64 native machine code",
    paradigm: "Client-Optimized, Object-Oriented with Sound Null Safety and Pattern Matching",
    quirks: [
      "Sound Null Safety: If a variable is non-nullable, it is mathematically impossible for it to contain null at runtime",
      "Single-threaded execution model: Dart runs on an Event Loop; concurrency is achieved via isolated memory heaps called Isolates",
      "Records and Patterns (introduced in Dart 3): First-class tuples with type-safe destructuring and switch expressions",
      "Class modifiers (base, interface, final, sealed) strictly restrict who can extend or implement a class",
      "Cascading operator (..): Allows executing multiple operations on the same object fluently (button..text = 'x'..onClick())"
    ],
    compilerErrors: [
      "Error: The parameter 'title' can't have a value of 'null' because of its type",
      "Error: A value of type 'String' can't be assigned to a variable of type 'int'",
      "Unhandled exception: Bad state: No element (calling .first on empty list)",
      "Error: The class 'Shape' cannot be extended outside of its library because it is sealed"
    ],
    idioms: [
      "Exhaustive pattern matching with switch expressions for state machines",
      "Streams and StreamController for reactive asynchronous event processing",
      "Factory constructors and named constructors (User.fromJson(Map<String, dynamic> json))"
    ],
    bestPractices: [
      "Enable 'flutter_lints' and ensure 0 warnings across your codebase",
      "Spawn Isolates (Isolate.run()) for CPU-heavy JSON parsing or image processing to avoid dropping 60/120fps frames",
      "Keep widgets stateless and extract reusable presentation logic cleanly"
    ]
  },
  bash: {
    version: "GNU Bash 5.2+",
    runtime: "UNIX Shell command language interpreter executing fork/exec system calls and stream pipelines",
    paradigm: "Imperative, Pipeline-driven Systems Automation & Shell Scripting",
    quirks: [
      "Word splitting and globbing: Variables without double quotes (\"$VAR\") expand into separate arguments on spaces",
      "Exit codes: In Bash, exit code 0 means SUCCESS; any non-zero value (1-255) represents an ERROR",
      "Subshells: Commands inside parentheses (cd /tmp && ls) run in a child process and cannot alter parent environment variables",
      "Everything is a string: Arithmetic requires explicit evaluation using '$((x + y))' or 'expr'",
      "Standard streams: 0 is stdin, 1 is stdout, 2 is stderr; '2>&1' redirects stderr into the stdout stream"
    ],
    compilerErrors: [
      "bash: /bin/script.sh: /bin/bash^M: bad interpreter: No such file or directory (Windows CRLF line endings trap)",
      "bash: command not found: 'x'",
      "syntax error near unexpected token 'fi'",
      "unary operator expected (Occurs when comparing unquoted empty variables in [ $VAR = 'test' ])"
    ],
    idioms: [
      "Shebang with strict unofficial bash mode: set -euo pipefail at the top of every script",
      "Double bracket condition tests: [[ \"$str\" == *\"substr\"* ]] instead of legacy single brackets",
      "Process substitution: diff <(sort file1) <(sort file2) without creating temporary scratch files"
    ],
    bestPractices: [
      "Always quote variable expansions: \"$FILE\" to prevent disastrous word-splitting on paths with spaces",
      "Run ShellCheck (shellcheck script.sh) before deploying scripts to production",
      "Use local variables inside functions (local my_var=\"value\") to prevent global namespace pollution"
    ]
  },
  r: {
    version: "R 4.4+",
    runtime: "GNU R interpreter with vectorized S-expression C internals and Copy-on-Modify memory semantics",
    paradigm: "Vectorized, Functional Statistical Computing and Data Visualization",
    quirks: [
      "1-based indexing: Vectors and matrices start at index 1, not index 0 (v[1] is the first element)",
      "Vectors are fundamental primitives: There are no scalar numbers; a single number 42 is a numeric vector of length 1",
      "Copy-on-modify: Modifying an object creates a shallow or deep copy in RAM unless running in-place memory optimizations",
      "Vector recycling: When performing arithmetic on vectors of different lengths, R silently repeats the shorter vector",
      "Missing data: NA represents missing values; NaN is Not-a-Number, NULL represents an empty object"
    ],
    compilerErrors: [
      "Error: object 'x' not found",
      "Error in x[1, ]: incorrect number of dimensions",
      "Warning message: longer object length is not a multiple of shorter object length",
      "Error: dims [product 4] do not match the length of object [5]"
    ],
    idioms: [
      "Vectorized operations over explicit loops (e.g. x + y or sapply(x, f) instead of slow for-loops)",
      "The tidyverse pipe operator (|> native or %>% magrittr) for legible data transformation workflows",
      "Data frame reshaping with tidyr (pivot_longer / pivot_wider) and aggregations with dplyr"
    ],
    bestPractices: [
      "Preallocate vectors with vector() or numeric(n) instead of growing vectors incrementally in loops",
      "Use ggplot2 for declarative publication-quality statistical graphics",
      "Set reproducible random seeds using set.seed(42) for statistical simulations"
    ]
  },
  sql: {
    version: "PostgreSQL 16 / MySQL 8.4 / ANSI SQL",
    runtime: "Relational Database Engine with Cost-Based Query Optimizer, Buffer Pools, and Write-Ahead Logging (WAL)",
    paradigm: "Declarative Relational Algebra & Set Theory",
    quirks: [
      "The true logical execution order is: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT",
      "You cannot use column aliases created in SELECT inside the WHERE clause because WHERE executes before SELECT",
      "NULL represents an unknown value: 'col = NULL' always yields UNKNOWN (never true); you must use 'IS NULL'",
      "INNER JOIN discards unmatched rows; LEFT OUTER JOIN preserves all rows from the left table with NULLs on the right",
      "Aggregate functions (COUNT, SUM) ignore NULL values, except COUNT(*) which counts physical rows"
    ],
    compilerErrors: [
      "ERROR: column 'x' must appear in the GROUP BY clause or be used in an aggregate function",
      "ERROR: deadlock detected - Process 12345 waits for ShareLock on transaction; Process 67890 waits",
      "ERROR: duplicate key value violates unique constraint 'users_email_key'",
      "ERROR: syntax error at or near 'WHERE' (Order of clauses violated)"
    ],
    idioms: [
      "Common Table Expressions (WITH cte AS (...)) to break complex queries into readable steps",
      "Window functions (ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...)) for analytical reporting",
      "B-Tree indexing on frequently filtered (WHERE) and joined (ON) foreign key columns"
    ],
    bestPractices: [
      "Never select * in production queries; request only the exact columns required",
      "Always use parameterized queries or prepared statements to prevent SQL Injection attacks",
      "Wrap related mutations in explicit ACID transactions (BEGIN; ... COMMIT;) with appropriate isolation"
    ]
  },
  mysql: {
    version: "MySQL 8.4 LTS",
    runtime: "InnoDB Storage Engine with clustered B+tree indexes, Redo/Undo logs, and MVCC transaction engine",
    paradigm: "Relational Database Management System (RDBMS) with ACID compliance",
    quirks: [
      "Primary keys determine physical disk clustering: InnoDB stores table data directly inside the Primary Key B+tree",
      "Secondary indexes store the Primary Key value as their pointer, causing two B+tree traversals (Index Lookup -> Bookmark Lookup)",
      "Implicit type conversion can invalidate indexes: comparing a VARCHAR column to an INTEGER disables the index and causes a full table scan",
      "AUTO_INCREMENT lock modes: In MySQL 8, innodb_autoinc_lock_mode=2 uses lightweight mutexes for concurrent bulk inserts"
    ],
    compilerErrors: [
      "ERROR 1062 (23000): Duplicate entry 'admin@example.com' for key 'users.email_unique'",
      "ERROR 1213 (40001): Deadlock found when trying to get lock; try restarting transaction",
      "ERROR 1054 (42S22): Unknown column 'foo' in 'field list'",
      "ERROR 1452 (23000): Cannot add or update a child row: a foreign key constraint fails"
    ],
    idioms: [
      "EXPLAIN ANALYZE on slow queries to inspect actual execution time and iterator tree costs",
      "Generated columns (STORED or VIRTUAL) indexed for fast JSON document searching",
      "Batched inserts (INSERT INTO tbl VALUES (...), (...)) to minimize round-trip network and fsync overhead"
    ],
    bestPractices: [
      "Always define a compact, auto-incrementing or ULID Primary Key to prevent clustered index fragmentation",
      "Set sql_mode = 'STRICT_TRANS_TABLES,NO_ENGINE_SUBSTITUTION' to prevent silent data truncation",
      "Monitor Slow Query Log with pt-query-digest to identify non-indexed queries"
    ]
  },
  postgresql: {
    version: "PostgreSQL 16+",
    runtime: "Multi-Process Architecture (Postmaster + Worker backends) with MVCC tuple versioning and Write-Ahead Logging",
    paradigm: "Advanced Object-Relational Database with Extensible Types and SQL Standards Compliance",
    quirks: [
      "MVCC Tuple Versioning: An UPDATE creates a brand new tuple on disk and marks the old one dead; dead tuples require VACUUM to reclaim space",
      "TOAST (The Oversized-Attribute Storage Technique): Large columns (>2KB) are compressed and moved out-of-line automatically",
      "JSONB vs JSON: JSON stores raw text preserving whitespace; JSONB parses into decomposed binary format for indexed querying (GIN index)",
      "Strict type adherence: PostgreSQL does not silently coerce mismatched types (e.g. text vs integer throws an error)"
    ],
    compilerErrors: [
      "ERROR: relation 'users' does not exist",
      "ERROR: column 'created_at' does not exist (Case sensitivity quirk: unquoted identifiers are folded to lowercase)",
      "ERROR: canceling statement due to statement timeout",
      "ERROR: duplicate key value violates unique constraint 'users_pkey'"
    ],
    idioms: [
      "UPSERT with ON CONFLICT (id) DO UPDATE SET ... for atomic insert-or-update logic",
      "Lateral Joins (CROSS JOIN LATERAL) to compute correlated subqueries per outer row",
      "GIN indexes on JSONB or array columns (CREATE INDEX ON docs USING gin (data))"
    ],
    bestPractices: [
      "Run EXPLAIN (ANALYZE, BUFFERS) to verify index usage and cache hit rates in shared_buffers",
      "Tune autovacuum settings on high-write tables to prevent table bloat and transaction ID wraparound",
      "Use connection poolers like PgBouncer to manage high-concurrency client connections"
    ]
  },
  mongodb: {
    version: "MongoDB 7.0+",
    runtime: "Distributed Document Database with WiredTiger Storage Engine, Snappy/Zlib compression, and Raft consensus",
    paradigm: "Document-Oriented NoSQL with Flexible BSON Schema and Distributed Sharding",
    quirks: [
      "Document limit: Single BSON documents cannot exceed 16MB; larger datasets must use GridFS or normalized references",
      "ObjectIds: 12-byte identifiers containing 4-byte timestamp, 5-byte random value, and 3-byte incrementing counter",
      "Embedding vs Referencing: Embedding optimizes for atomic 1:1 and 1:few reads; referencing avoids document growth unbounded arrays",
      "WiredTiger uses optimistic concurrency control with document-level locking and in-memory cache"
    ],
    compilerErrors: [
      "MongoServerError: E11000 duplicate key error collection: db.users index: email_1 dup key",
      "BSONObj size exceeds maximum allowed BSON object size",
      "Transaction numbers are only allowed on a replica set member or mongos",
      "Cannot use '$set' and '$inc' on the same field"
    ],
    idioms: [
      "Aggregation Framework pipelines ($match, $project, $group, $lookup, $unwind) for server-side data analytics",
      "Compound indexes matching the ESR rule (Equality, Sort, Range) for maximum query selectivity",
      "Time-Series collections for ultra-efficient IoT and financial metric ingestion"
    ],
    bestPractices: [
      "Always create indexes for all queried and sorted fields; check with explain('executionStats')",
      "Avoid unbounded array growth (antipattern: pushing unlimited logs into a single user document)",
      "Deploy MongoDB as a 3+ node Replica Set with majority write concerns (w: 'majority') for fault tolerance"
    ]
  },
  redis: {
    version: "Redis 7.2+",
    runtime: "Single-threaded event loop with I/O multiplexing (epoll/kqueue) and in-memory data structures",
    paradigm: "In-Memory Key-Value Data Store, Cache, Message Broker & Streaming Engine",
    quirks: [
      "Single-threaded execution guarantees that individual commands are strictly atomic without race conditions",
      "O(N) commands (like KEYS *, FLUSHALL, SMEMBERS on huge sets) block the entire server; use SCAN instead",
      "Persistence trade-offs: RDB takes periodic snapshot dumps; AOF logs every write command with configurable fsync",
      "Eviction policies: When maxmemory is reached, Redis evicts keys according to policy (volatile-lru, allkeys-lru, noeviction)"
    ],
    compilerErrors: [
      "WRONGTYPE Operation against a key holding the wrong kind of value",
      "OOM command not allowed when used memory > 'maxmemory'",
      "CROSSSLOT Keys in request don't hash to the same slot (Redis Cluster quirk)",
      "ERR unknown command 'x'"
    ],
    idioms: [
      "Redis Hashes (HSET/HGETALL) to store structured objects with memory-efficient ziplist/listpack encoding",
      "Distributed locks with Redlock algorithm or SET key val NX PX 10000",
      "Sorted Sets (ZADD/ZRANGEBYSCORE) for real-time leaderboards, rate limiters, and sliding window metrics",
      "Redis Streams (XADD/XREADGROUP) for persistent high-throughput pub/sub event streaming"
    ],
    bestPractices: [
      "Always assign TTL expiration times to cache keys to prevent memory saturation",
      "Never run KEYS * in production; always use SCAN cursor iterations",
      "Use Redis Pipelines to batch multiple network commands into a single TCP round-trip"
    ]
  },
  solidity: {
    version: "Solidity 0.8.25+",
    runtime: "Ethereum Virtual Machine (EVM) 256-bit stack-based sandboxed bytecode environment",
    paradigm: "Contract-Oriented, Statically-Typed Blockchain Smart Contracts",
    quirks: [
      "EVM Storage is extremely expensive: Writing to a storage slot (SSTORE) costs up to 20,000 gas; memory and calldata are far cheaper",
      "Reentrancy attacks: If an external call transfers Ether before updating internal balances, an attacker can re-enter and drain funds",
      "Integer overflow: Solidity 0.8+ reverts automatically on overflow/underflow; unchecked { ... } can be used for gas savings",
      "Storage Layout: Variables are packed into 32-byte slots; ordering variables by size (uint128 + uint128) saves storage slots"
    ],
    compilerErrors: [
      "TypeError: Member 'send' not found or not visible after argument-dependent lookup",
      "ParserError: Expected ';' but got ')'",
      "Warning: Function state mutability can be restricted to view or pure",
      "Execution reverted: Panic(0x11): Arithmetic operation underflowed or overflowed"
    ],
    idioms: [
      "Checks-Effects-Interactions pattern to eliminate reentrancy vulnerabilities before invoking external contracts",
      "Custom errors (error InsufficientBalance(uint256 available, uint256 required); revert ...;) to save gas over require strings",
      "OpenZeppelin production-tested standards for ERC-20, ERC-721, and ReentrancyGuard"
    ],
    bestPractices: [
      "Mark constants and immutable variables ('constant' / 'immutable') so they are embedded directly into bytecode with 0 storage gas",
      "Always test with Foundry or Hardhat with 100% branch coverage and fuzz testing",
      "Audit contract logic with static analysis tools like Slither and Mythril before mainnet deployment"
    ]
  },
  react: {
    version: "React 19 / 18.3",
    runtime: "Virtual DOM reconciliation engine with Fiber architecture, Concurrent Mode, and React Server Components (RSC)",
    paradigm: "Declarative, Component-Driven, Functional UI Architecture",
    quirks: [
      "State updates are asynchronous and batched: Calling setState(x + 1) twice does not increment by 2 (use setState(prev => prev + 1))",
      "Hooks Rules: Hooks must be called at the top level of function components, never inside conditions, loops, or nested functions",
      "Closures capture stale state: If useEffect or useCallback dependencies array is incomplete, functions reference outdated variables",
      "Strict Mode runs render functions and effects twice in development to uncover unexpected side-effects"
    ],
    compilerErrors: [
      "Error: Rendered more hooks than during the previous render",
      "Warning: Can't perform a React state update on an unmounted component",
      "Warning: Each child in a list should have a unique 'key' prop",
      "Error: Invalid hook call. Hooks can only be called inside the body of a function component"
    ],
    idioms: [
      "Custom hooks (useDebounce, useWindowSize, useFetch) to encapsulate and reuse stateful logic",
      "Controlled components with single source of truth state binding",
      "React.Suspense and lazy loading (React.lazy) for component code-splitting and skeleton fallbacks"
    ],
    bestPractices: [
      "Keep component state local; lift state up only when siblings genuinely share it",
      "Never mutate state directly (state.push(item)); always return new array/object copies ([...state, item])",
      "Use stable primitive keys rather than array indices for dynamically reordered lists"
    ]
  },
  nextjs: {
    version: "Next.js 14/15 App Router",
    runtime: "React Server Components (Node.js runtime / Edge) + Client Hydration in the browser",
    paradigm: "Full-Stack React Framework with Server-First Architecture",
    quirks: [
      "Components in the app directory are React Server Components by default; they render on the server and send 0 KB JS",
      "Adding 'use client' does NOT mean client-only; it means the component is rendered on server AND hydrated on client",
      "Server Components can directly access databases, environment variables, and filesystem securely",
      "Browser APIs (window, localStorage, document) do not exist during server execution and throw ReferenceError"
    ],
    compilerErrors: [
      "Error: useState only works in Client Components. Add the 'use client' directive at the top of the file",
      "Error: Dynamic server usage: Route /courses couldn't be rendered statically because it used headers() or cookies()",
      "Text content does not match server-rendered HTML (Hydration Mismatch Error)",
      "Module not found: Can't resolve 'fs' in client component"
    ],
    idioms: [
      "Server Actions ('use server') for form submissions and mutations directly without building separate API routes",
      "Incremental Static Regeneration (revalidate: 3600) to serve cached static HTML and update in the background",
      "Suspense streaming (loading.tsx) to stream slow database queries without blocking the rest of the page"
    ],
    bestPractices: [
      "Keep data fetching in Server Components at the top of the tree; pass data down as serializable props",
      "Push 'use client' down to the smallest interactive leaves (buttons, dropdowns, inputs)",
      "Use next/image, next/font, and dynamic Metadata to guarantee 100/100 Core Web Vitals"
    ]
  },
  vue: {
    version: "Vue.js 3.4+",
    runtime: "ES6 Proxy-based reactivity system with compiler-optimized Virtual DOM and block tree patching",
    paradigm: "Progressive Component-Based Architecture with Composition API",
    quirks: [
      "Reactivity with ref() vs reactive(): ref() wraps primitives or objects and requires .value in script, unwrapped automatically in template",
      "Destructuring reactive() loses reactivity: Destructuring properties from reactive objects breaks tracking unless using toRefs()",
      "Two-way data binding (v-model): syntactic sugar for binding :value and listening to @update:modelValue",
      "NextTick: DOM updates in Vue are buffered asynchronously; use await nextTick() to inspect DOM immediately after state changes"
    ],
    compilerErrors: [
      "Vue: Uncaught TypeError: Cannot set property 'value' of undefined",
      "[Vue warn]: Component inside <Transition> renders non-element root node that cannot be animated",
      "[Vue warn]: Property 'count' was accessed during render but is not defined on instance",
      "Failed to resolve directive: v-model"
    ],
    idioms: [
      "Single File Components (SFC) with '<script setup lang=\"ts\">' for clean composition syntax",
      "Composables (e.g. useMouse(), useUser()) to encapsulate reusable stateful logic",
      "Pinia for type-safe, modular state management replacing legacy Vuex"
    ],
    bestPractices: [
      "Prefer ref() over reactive() by default for consistent explicit assignment and destructuring safety",
      "Always provide unique primitive keys in v-for loops (:key=\"item.id\")",
      "Use defineProps() and defineEmits() with TypeScript type declarations for full type safety"
    ]
  },
  angular: {
    version: "Angular 18+",
    runtime: "Zone.js change detection with zoneless Signal-based fine-grained reactive reconciliation",
    paradigm: "Enterprise Component Architecture with Dependency Injection and TypeScript",
    quirks: [
      "Angular Signals (introduced Angular 16-18): signal(), computed(), and effect() provide fine-grained reactivity without checking entire component trees",
      "Standalone Components: Modern Angular has deprecated NgModules; components import their dependencies directly in @Component({ imports: [...] })",
      "Control flow syntax: Built-in @if, @for, @switch replace structural directives (*ngIf, *ngFor)",
      "Dependency Injection hierarchy: Providers registered at root are singletons; providers in component decorator create per-instance services"
    ],
    compilerErrors: [
      "NG0100: ExpressionChangedAfterItHasBeenCheckedError: Expression has changed after it was checked",
      "NG8001: 'mat-card' is not a known element (Missing component import)",
      "NullInjectorError: No provider for HttpClientService!",
      "NG8002: Can't bind to 'ngModel' since it isn't a known property of 'input'"
    ],
    idioms: [
      "Standalone components with inject() function instead of constructor parameter injection",
      "RxJS Observables and async pipe (| async) for asynchronous streams and HTTP requests",
      "Signals for synchronous local state and computed derived values"
    ],
    bestPractices: [
      "Adopt OnPush change detection (ChangeDetectionStrategy.OnPush) across all components for superior performance",
      "Clean up RxJS subscriptions with takeUntilDestroyed() to prevent memory leaks",
      "Organize features into domain-driven modular folders with lazy-loaded route trees"
    ]
  },
  angularjs: {
    version: "AngularJS 1.8 Legacy",
    runtime: "Client-side MVC framework with dirty-checking $digest loop and $scope inheritance",
    paradigm: "Legacy Declarative Two-Way Data Binding Model",
    quirks: [
      "The $digest loop: Two-way data binding works by iterating over all $watchers until model stabilizes (TTL limit 10 iterations)",
      "$scope.$apply(): Code running outside AngularJS (e.g. setTimeout or jQuery events) must call $scope.$apply() to trigger change detection",
      "Prototypal inheritance trap: If a primitive is bound to $scope.text, child scopes create their own shadowed property (Rule of the Dot: $scope.data.text)",
      "Directives compile vs link: Compile runs once for template transformation; Link runs per instance to bind events and watchers"
    ],
    compilerErrors: [
      "$rootScope:infdig: 10 $digest() iterations reached. Aborting! (Infinite loop in watchers)",
      "$injector:modulerr: Failed to instantiate module app due to: Error: [$injector:nomod]",
      "$compile:ctreq: Controller 'form', required by directive 'ngModel', can't be found!",
      "Error: [ng:areq] Argument 'MainCtrl' is not a function, got undefined"
    ],
    idioms: [
      "Controller As syntax (ng-controller=\"MainController as vm\") to avoid confusing $scope prototypal shadowing",
      "Factory and Service singletons for state sharing and HTTP API abstraction",
      "Migration preparation: Using component-based directive architecture (angular.module().component(...))"
    ],
    bestPractices: [
      "Minimize the number of $watchers on a page (aim for <2,000) to keep the $digest loop responsive",
      "Migrate legacy AngularJS codebases to modern Angular 18 or React using hybrid ngUpgrade",
      "Never manipulate DOM inside controllers; restrict all direct DOM mutations to custom directives"
    ]
  },
  nodejs: {
    version: "Node.js 22 LTS",
    runtime: "V8 JavaScript Engine backed by libuv C library for asynchronous, non-blocking I/O and thread pool",
    paradigm: "Event-Driven, Asynchronous Server-Side JavaScript",
    quirks: [
      "Single-threaded Event Loop: Never execute CPU-heavy sync code (like crypto or large loops) in the main thread or it blocks all network requests",
      "CommonJS (require) vs ES Modules (import): ESM is asynchronous and strict by default; mixing them requires careful configuration in package.json",
      "process.nextTick() executes immediately after the current operation, starving the event loop if called recursively",
      "Streams and Buffers: Reading large files into memory with fs.readFile blows up RAM; use streaming (fs.createReadStream) instead"
    ],
    compilerErrors: [
      "Error [ERR_MODULE_NOT_FOUND]: Cannot find module 'x' imported from 'y'",
      "RangeError: Maximum call stack size exceeded",
      "UnhandledPromiseRejectionWarning: Unhandled promise rejection",
      "Error: listen EADDRINUSE: address already in use :::3000"
    ],
    idioms: [
      "Native Node.js test runner (node:test and node:assert) without heavy external dependencies",
      "pipeline() from 'node:stream/promises' to pipe streams safely with automatic error handling",
      "Worker Threads (worker_threads) for offloading CPU-intensive image or mathematical tasks"
    ],
    bestPractices: [
      "Always handle uncaught exceptions (process.on('unhandledRejection')) and exit gracefully",
      "Run Node.js behind a reverse proxy (Nginx or Cloudflare) with cluster mode or PM2",
      "Pin engine versions in package.json and use node: prefix for built-in imports (node:fs, node:path)"
    ]
  },
  fastapi: {
    version: "FastAPI 0.111+",
    runtime: "ASGI web server (Uvicorn) with Pydantic v2 core compiled in Rust for high-throughput serialization",
    paradigm: "Asynchronous Python API Framework with Static Type Inferences",
    quirks: [
      "async def vs def: 'async def' runs on the main event loop (must not block with sync I/O); regular 'def' is automatically offloaded to an internal threadpool",
      "Dependency Injection system (Depends()): Injects database sessions, auth tokens, and services cleanly with automatic teardown",
      "Automatic interactive documentation: Generates compliant OpenAPI 3.1 specifications and Swagger UI / Redoc out of the box",
      "Pydantic validation: Requests are parsed, validated, and serialized according to Python type annotations"
    ],
    compilerErrors: [
      "fastapi.exceptions.ResponseValidationError: 1 validation error for Response",
      "pydantic_core._pydantic_core.ValidationError: 1 validation error for Body",
      "AttributeError: 'NoneType' object has no attribute 'headers'",
      "RuntimeError: Cannot run the event loop while another loop is running"
    ],
    idioms: [
      "Async database sessions with SQLAlchemy 2.0 or Tortoise ORM using yield dependencies",
      "Lifespan context managers (@asynccontextmanager) for server startup and shutdown hooks",
      "Pydantic BaseModel with ConfigDict(from_attributes=True) for clean ORM serialization"
    ],
    bestPractices: [
      "Never call synchronous blocking libraries (requests, time.sleep) inside 'async def'; use httpx and asyncio.sleep",
      "Use response_model to filter out sensitive attributes (like hashed_password) from API responses",
      "Deploy with Uvicorn workers behind Gunicorn for multi-process production stability"
    ]
  },
  django: {
    version: "Django 5.0+",
    runtime: "WSGI / ASGI Python Web Server with Django ORM, template engine, and signal dispatcher",
    paradigm: "Batteries-Included Model-View-Template (MVT) Enterprise Web Framework",
    quirks: [
      "QuerySets are lazy: Constructing a QuerySet (User.objects.filter(...)) does not execute a SQL query until the data is evaluated/iterated",
      "The N+1 Query Problem: Accessing foreign keys inside a loop triggers separate SQL queries per row; solved using select_related() or prefetch_related()",
      "Django Migrations: Model modifications must be converted into schema migrations (makemigrations) and applied (migrate)",
      "CSRF Protection: POST/PUT requests require a valid CSRF token middleware validation by default"
    ],
    compilerErrors: [
      "django.core.exceptions.ObjectDoesNotExist: User matching query does not exist",
      "django.db.utils.IntegrityError: NOT NULL constraint failed: app_post.user_id",
      "FieldError: Cannot resolve keyword 'title' into field",
      "Forbidden (403): CSRF verification failed. Request aborted."
    ],
    idioms: [
      "Custom QuerySet methods (UserQuerySet.active_subscribers()) for reusable database business logic",
      "Django REST Framework (DRF) ModelSerializers and ViewSets for clean RESTful APIs",
      "Django Signals for decoupled post_save and post_delete triggers"
    ],
    bestPractices: [
      "Always inspect generated queries with django-debug-toolbar and use select_related / prefetch_related",
      "Keep views thin and models thick by encapsulating business rules inside domain models or services",
      "Never commit SECRET_KEY or database credentials to version control; load from environment variables"
    ]
  },
  asp: {
    version: "ASP.NET Core 8+",
    runtime: "Kestrel web server on .NET 8 CLR with asynchronous middleware pipeline and dependency injection",
    paradigm: "Cross-Platform High-Performance Cloud-Ready Web Framework",
    quirks: [
      "Middleware pipeline order matters: Request enters middleware in order of registration (UseAuthentication -> UseAuthorization -> UseEndpoints)",
      "Service lifetimes in DI: Transient (new instance every time), Scoped (single instance per HTTP request), Singleton (single instance lifetime)",
      "Minimal APIs (app.MapGet(...)): High-performance lightweight route handlers avoiding heavy MVC controller overhead",
      "Model binding and validation: Request bodies and route params are bound automatically to C# records and validated with DataAnnotations"
    ],
    compilerErrors: [
      "System.InvalidOperationException: Cannot resolve scoped service 'IMyService' from root provider",
      "System.InvalidOperationException: Unable to resolve service for type 'IUserRepository'",
      "Microsoft.AspNetCore.Http.BadHttpRequestException: Failed to read parameter from request body",
      "CS0246: The type or namespace name 'ControllerBase' could not be found"
    ],
    idioms: [
      "Minimal APIs with typed results (Results.Ok(user), Results.NotFound())",
      "Entity Framework Core with async operations (await dbContext.Users.ToListAsync())",
      "Options pattern (IOptionsSnapshot<T>) for strongly-typed configuration binding"
    ],
    bestPractices: [
      "Never block async code with .Result or .Wait(); always use await to prevent thread pool starvation",
      "Register DbContext as Scoped lifetime, never Singleton",
      "Enable Response Compression and Output Caching for high-traffic web endpoints"
    ]
  },
  flutter: {
    version: "Flutter 3.22+",
    runtime: "Dart AOT engine with Impeller / Skia graphics rendering pipeline (60/120fps direct hardware compositing)",
    paradigm: "Declarative Multi-Platform UI Framework with Reactive Widget Composition",
    quirks: [
      "Everything is a Widget: Structural layout, styling, animations, and themes are all composed as widgets",
      "The Three Trees: Widget Tree (declarative blueprint) -> Element Tree (lifecycle manager) -> RenderObject Tree (measures, paints, hits)",
      "setState() triggers build(): Calling setState() marks the element dirty and rebuilds its subtree; keep rebuild subtrees small",
      "Platform Channels: Communicating with native Android (Kotlin) or iOS (Swift) code uses asynchronous message channels"
    ],
    compilerErrors: [
      "A RenderFlex overflowed by 42 pixels on the right (Yellow/black striped layout error)",
      "setState() called after dispose(): State object was removed from the tree permanently",
      "InheritedWidget not found in the given BuildContext",
      "Vertical viewport was given unbounded height (ListView inside unconstrained Column)"
    ],
    idioms: [
      "StatelessWidget for static presentational components, StatefulWidget for local animation/controller states",
      "Modern state management with Riverpod or BLoC pattern for decoupled reactive business logic",
      "ListView.builder() for lazy-loading virtualized scrolling lists with zero memory waste"
    ],
    bestPractices: [
      "Add 'const' to all immutable widget constructors to avoid unnecessary widget rebuilds",
      "Wrap unbounded list children in Expanded or Flexible when placed inside Columns or Rows",
      "Use DevTools Performance Overlay to identify slow raster rendering frames"
    ]
  },
  tailwind: {
    version: "Tailwind CSS v3.4 / v4",
    runtime: "Just-In-Time (JIT) compiler scanning templates to generate atomic on-demand CSS classes",
    paradigm: "Utility-First CSS Architecture with Design Tokens",
    quirks: [
      "Class purge / JIT: Dynamic string interpolation (e.g. `bg-${color}-500`) does not work because JIT scanner regex searches for complete class names",
      "Specificity: All utility classes have identical single-class specificity (.p-4, .text-center); order in CSS file determines priority, not class order in HTML",
      "Arbitrary values: Use bracket notation for one-off measurements (e.g. top-[117px] or bg-[#1da1f2])",
      "Responsive modifiers: Mobile-first approach (sm:, md:, lg:, xl:); 'md:flex' applies at 768px and ABOVE"
    ],
    compilerErrors: [
      "Error: Cannot find module 'tailwindcss'",
      "Unknown at-rule @tailwind",
      "Invalid utility class detected",
      "PostCSS plugin tailwindcss requires PostCSS 8"
    ],
    idioms: [
      "Component extraction using standard frontend components (React/Vue/Svelte) instead of @apply",
      "Dynamic classes using clsx or tailwind-merge (twMerge) to resolve conflicting Tailwind utility overrides cleanly",
      "Dark mode toggling with the 'dark:' modifier and class strategy (e.g. dark:bg-slate-900)"
    ],
    bestPractices: [
      "Configure custom brand tokens inside tailwind.config.js theme extension, not scattered arbitrary values",
      "Always write complete class strings; avoid string concatenation that hides classes from the JIT scanner",
      "Keep markup legible by grouping layout, spacing, typography, and color classes consistently"
    ]
  },
  bootstrap: {
    version: "Bootstrap 5.3+",
    runtime: "Pre-compiled CSS and Vanilla JavaScript component plugins without jQuery dependency",
    paradigm: "Responsive Component-Based UI Framework with 12-Column Grid",
    quirks: [
      "12-column grid system: Rows (.row) must be placed inside containers (.container), and only columns (.col-*) can be immediate children of rows",
      "Gutter spacing: Rows have negative margins matching column padding; forgetting .container causes horizontal scrollbar overflows",
      "Color modes in v5.3: Uses CSS Custom Properties and data-bs-theme=\"dark\" on <html> or containers for instant dark themes",
      "Data attributes: Bootstrap JavaScript components trigger via HTML data attributes (data-bs-toggle=\"modal\" data-bs-target=\"#myModal\")"
    ],
    compilerErrors: [
      "TypeError: bootstrap.Modal is not a constructor (Bootstrap JS bundle not loaded or initialized too early)",
      "Uncaught ReferenceError: Popper is not defined (Dropdowns require Popper.js)",
      "Horizontal scrollbar detected (Row outside of container)",
      "Modal backdrop remains visible after closing"
    ],
    idioms: [
      "Utility API customization via Sass map merges ($theme-colors, $spacers)",
      "CSS variables for dynamic runtime theming (--bs-primary, --bs-body-bg)",
      "Accessible modal and offcanvas navigation with ARIA attributes"
    ],
    bestPractices: [
      "Customize Bootstrap via Sass source files rather than overriding compiled CSS with !important",
      "Use responsive column classes (.col-12 .col-md-6 .col-lg-4) for seamless mobile-to-desktop transitions",
      "Import only the specific Bootstrap SCSS modules and JS plugins your project actually uses"
    ]
  },
  sass: {
    version: "Dart Sass 1.77+",
    runtime: "Dart Sass compiler compiling SCSS/Sass syntax into standard CSS with source maps",
    paradigm: "CSS Extension Language / Preprocessor with Variables, Mixins, and Modules",
    quirks: [
      "Modern module system: Legacy @import has been replaced with @use and @forward to prevent global namespace pollution",
      "Namespaces: When importing with @use 'buttons', mixins and variables must be prefixed (buttons.$primary-color)",
      "Ampersand (&): Refers to the parent selector in nesting (&:hover, &--active, .theme-dark &)",
      "Silent comments (//) are removed during compilation; block comments (/* */) are preserved in output CSS"
    ],
    compilerErrors: [
      "Error: Undefined variable: '$color'",
      "Error: Can't find stylesheet to import",
      "Error: expected '}' (Mismatched curly braces in SCSS)",
      "Deprecation Warning: Using / for division outside of calc() is deprecated and will be removed in Dart Sass 2.0.0"
    ],
    idioms: [
      "Mathematical operations with math.div() from 'sass:math'",
      "Mixins with content blocks (@mixin card { @content; }) for reusable container skins",
      "Configurable modules with @use 'theme' with ($primary: #007bff)"
    ],
    bestPractices: [
      "Limit selector nesting to a maximum of 3 levels deep to prevent high CSS specificity nightmares",
      "Use modern @use instead of deprecated @import across all stylesheets",
      "Combine Sass design tokens with native CSS custom properties for runtime dynamic theming"
    ]
  },
  jquery: {
    version: "jQuery 3.7+",
    runtime: "Browser JavaScript DOM abstraction wrapper with Sizzle CSS selector engine and event dispatch queue",
    paradigm: "Chained Imperative DOM Manipulation and AJAX Helper Library",
    quirks: [
      "jQuery collections: $('div') returns a jQuery wrapper object, not a native DOM element; $('div')[0] extracts native Node",
      "Event delegation: $(document).on('click', '.btn', fn) allows listening to clicks on elements added dynamically in the future",
      "Chainability: Most jQuery methods return 'this' (the jQuery object), enabling chaining ($('#box').fadeIn().css(...).addClass(...))",
      "Implicit iteration: Calling $('.item').hide() hides every matching element without writing a manual for-loop"
    ],
    compilerErrors: [
      "Uncaught TypeError: $(...).accordion is not a function (jQuery UI plugin missing)",
      "Uncaught ReferenceError: $ is not defined (jQuery library not loaded before script)",
      "TypeError: Cannot read properties of undefined (reading 'on')",
      "Cross-Origin Request Blocked (CORS error in $.ajax call)"
    ],
    idioms: [
      "$(document).ready(function() { ... }) or shorthand $(function() { ... }) to delay execution until DOM parses",
      "AJAX promises ($.getJSON(url).done(fn).fail(fn)) for network communication",
      "Custom jQuery plugin authoring ($.fn.myPlugin = function() { return this.each(...); })"
    ],
    bestPractices: [
      "Cache jQuery selector lookups in variables (const $header = $('#header')) instead of querying DOM repeatedly",
      "Prefer event delegation on static parent containers rather than binding handlers to thousands of table cells",
      "Know when to use modern vanilla JavaScript (document.querySelector, fetch()) which now matches jQuery features natively"
    ]
  },
  docker: {
    version: "Docker Engine 26+",
    runtime: "Linux kernel namespaces (isolation), cgroups (resource limits), and UnionFS layered filesystem",
    paradigm: "Containerization & Declarative Infrastructure",
    quirks: [
      "Containers are processes, not virtual machines: they share the host OS kernel and boot in milliseconds",
      "Each Dockerfile command creates an immutable cached filesystem layer; changing an early line invalidates later layers",
      "Container filesystems are ephemeral: any data written inside a container disappears when the container is deleted",
      "Port mapping (-p 8080:80) maps host_port:container_port; forgetting -p leaves the port unreachable from outside"
    ],
    compilerErrors: [
      "Error: failed to solve: failed to read dockerfile",
      "Error response from daemon: driver failed programming external connectivity on endpoint: bind: address already in use",
      "OOMKilled: 137 (Container exceeded memory limit and was terminated by Linux kernel OOM killer)",
      "Error: failed to solve: process returned a non-zero code: 1"
    ],
    idioms: [
      "Multi-stage Dockerfiles: compile in a heavy builder stage, copy only binaries into a tiny Alpine/Distroless runner",
      "Persistent Docker Volumes (docker volume create) mounted to /var/lib/postgresql/data for databases",
      "Docker Compose for multi-container orchestration with automatic internal DNS networking"
    ],
    bestPractices: [
      "Always include a .dockerignore file to exclude node_modules, .git, and secrets from the build context",
      "Run container processes as a non-root user (USER node / USER 1001) for container security",
      "Pin base image tags to specific versions (node:20.12-alpine) rather than floating 'latest'"
    ]
  },
  kubernetes: {
    version: "Kubernetes 1.30+",
    runtime: "Distributed Control Plane (API Server, etcd, Scheduler, Controllers) and Kubelet on Worker Nodes",
    paradigm: "Declarative Cluster Orchestration & Desired State Reconciliation",
    quirks: [
      "Pods are ephemeral and get replaced with new IP addresses; Services provide stable virtual IPs and load balancing",
      "The reconciliation loop: Kubernetes constantly compares actual cluster state with desired state and self-heals",
      "Resource requests are guaranteed minimums used for scheduling; resource limits are hard ceilings",
      "ConfigMaps store non-sensitive configuration; Secrets store Base64-encoded credentials and certificates"
    ],
    compilerErrors: [
      "CrashLoopBackOff: Container repeatedly crashes immediately after startup",
      "ImagePullBackOff: Failed to pull image due to typo, missing credentials, or invalid tag",
      "Pending: Pod cannot be scheduled due to insufficient CPU or RAM on worker nodes",
      "CreateContainerConfigError: Secret or ConfigMap key not found"
    ],
    idioms: [
      "Deployments managing ReplicaSets with zero-downtime Rolling Updates and instant rollback capability",
      "Ingress controllers (e.g. Nginx Ingress) for path-based HTTP routing to internal microservices",
      "Horizontal Pod Autoscalers (HPA) automatically scaling pod replicas based on CPU/Memory utilization"
    ],
    bestPractices: [
      "Always define both liveness probes (restart if hung) and readiness probes (stop sending traffic if booting)",
      "Always set explicit CPU and Memory requests and limits to prevent resource starvation",
      "Use Helm charts to template and version-control complex multi-service Kubernetes manifests"
    ]
  },
  aws: {
    version: "AWS Cloud Platform (2024+)",
    runtime: "Distributed Global Infrastructure, Nitro Hypervisors, IAM Authorization Engine, and VPC Networks",
    paradigm: "Cloud Architecture, Serverless & Infrastructure-as-Code (IaC)",
    quirks: [
      "IAM Least Privilege: IAM actions are denied by default; an explicit DENY always overrides any ALLOW policy",
      "S3 Consistency: S3 provides strong read-after-write consistency for PUT and DELETE requests of objects in all regions",
      "Lambda Cold Starts: When a serverless function scales from 0 instances, initialization latency occurs during container setup",
      "VPC Security Groups vs Network ACLs: Security Groups are stateful (inbound return traffic is allowed); NACLs are stateless"
    ],
    compilerErrors: [
      "AccessDenied: User is not authorized to perform: s3:GetObject on resource",
      "VCPU limit exceeded for instance type",
      "RequestLimitExceeded: Rate exceeded (AWS API throttling)",
      "Lambda.TooManyRequestsException: Rate of invocation exceeded max concurrency"
    ],
    idioms: [
      "Infrastructure as Code using AWS CDK (TypeScript/Python) or Terraform to version-control cloud state",
      "Event-Driven Architecture using SQS, SNS, and EventBridge to decouple microservices asynchronously",
      "S3 Presigned URLs to allow clients to upload/download large media files directly without proxying through servers"
    ],
    bestPractices: [
      "Never embed root or IAM access keys in source code; use AWS IAM Roles and AWS Secrets Manager",
      "Enable AWS CloudTrail and Amazon GuardDuty across all regions for audit logging and threat detection",
      "Implement auto-scaling groups and multi-AZ deployments for high availability and fault tolerance"
    ]
  },
  git: {
    version: "Git 2.45+",
    runtime: "Content-addressable Directed Acyclic Graph (DAG) with SHA-1/SHA-256 cryptographic object database",
    paradigm: "Distributed Version Control System (DVCS)",
    quirks: [
      "Git does not store diffs: Each commit stores a complete snapshot tree of the entire project filesystem (using deduplicated blob hashes)",
      "The Three Trees: Working Directory (disk files) -> Staging Area / Index (git add) -> Commit History / HEAD (git commit)",
      "Detached HEAD: Occurs when checking out a specific commit hash rather than a named branch; new commits will be orphaned unless branched",
      "Rebase vs Merge: Merge preserves exact commit history with a merge commit; rebase rewrites commit history in a linear sequence"
    ],
    compilerErrors: [
      "error: failed to push some refs to 'origin/main' (Updates were rejected because the remote contains work you do not have)",
      "fatal: refusing to merge unrelated histories",
      "CONFLICT (content): Merge conflict in file.txt - Automatic merge failed; fix conflicts and then commit the result",
      "fatal: cannot do a partial commit during a merge"
    ],
    idioms: [
      "Interactive rebasing (git rebase -i HEAD~N) to squash, edit, and reword commits before opening pull requests",
      "Git bisect (git bisect start, good, bad) binary searching commit history to pinpoint the exact commit introducing a bug",
      "Git reflog (git reflog) to recover lost or deleted commits and reset mistakes safely"
    ],
    bestPractices: [
      "Write atomic, well-described commits with imperative commit messages ('Fix race condition in auth token')",
      "Never force push (git push --force) to shared branches like main/master; use --force-with-lease if necessary",
      "Maintain a clean .gitignore file to prevent checking in node_modules, .env secrets, or build artifacts"
    ]
  },
  graphql: {
    version: "GraphQL June 2021 Spec",
    runtime: "Type System & Schema Definition Language (SDL) with AST query execution engine and resolver tree",
    paradigm: "Declarative API Query Language with Precise Data Fetching",
    quirks: [
      "Over-fetching and under-fetching eliminated: The client requests the exact shape and fields needed in a single HTTP POST request",
      "Single HTTP endpoint (/graphql): Replaces dozens of REST endpoints; all queries and mutations send POST requests with JSON payloads",
      "The N+1 Resolver Problem: Fetching relational subfields inside an array triggers N separate database queries; solved with DataLoader batching",
      "Errors in GraphQL: HTTP status is almost always 200 OK; operational errors are returned inside an 'errors' array in the JSON response"
    ],
    compilerErrors: [
      "GraphQLError: Cannot query field 'avatar' on type 'User'",
      "GraphQLError: Field 'email' of required type 'String!' was not provided",
      "Syntax Error: Expected Name, found '}'",
      "GraphQLError: Variable '$id' of type 'ID!' used in position expecting type 'Int'"
    ],
    idioms: [
      "DataLoader for request-scoped batching and caching to eliminate N+1 database queries",
      "Relay Cursor Connection specification for standardized cursor-based pagination (edges, node, pageInfo)",
      "Schema-first or Code-first development with automatic TypeScript type generation (GraphQL Code Generator)"
    ],
    bestPractices: [
      "Implement query depth limiting and query complexity analysis to protect servers from malicious deeply nested queries",
      "Use mutations for state changes and return the mutated entity directly so the client cache updates instantly",
      "Always mark non-nullable fields with exclamation marks (String!) to give frontends predictable nullability"
    ]
  },
  numpy: {
    version: "NumPy 2.0+",
    runtime: "C-API ndarray memory buffers with contiguous memory strides, SIMD vectorization, and BLAS/LAPACK algebra",
    paradigm: "Vectorized Scientific Numerical Computing",
    quirks: [
      "Vectorization: Loops written in Python are slow; NumPy executes array operations in compiled C at hardware SIMD speed",
      "Broadcasting rules: Arrays with different shapes can be computed together if dimensions match or one dimension is 1",
      "Views vs Copies: Basic slicing (arr[1:5]) returns a memory VIEW of the original array; modifying the slice mutates the original array!",
      "Memory strides: An array can be contiguous in C-order (row-major) or Fortran-order (column-major), affecting cache locality"
    ],
    compilerErrors: [
      "ValueError: operands could not be broadcast together with shapes (3,4) (2,4)",
      "IndexError: index 10 is out of bounds for axis 0 with size 5",
      "TypeError: Cannot cast ufunc 'add' output from dtype('float64') to dtype('int64')",
      "ValueError: cannot reshape array of size 10 into shape (3,3)"
    ],
    idioms: [
      "Boolean mask indexing: arr[arr > 0] to filter elements without loops",
      "np.where(condition, x, y) for fast vectorized conditional assignment",
      "Linear algebra with np.linalg (dot products, matrix inversions, eigenvalues)"
    ],
    bestPractices: [
      "Always use vectorized operations and universal functions (ufuncs); avoid iterating over ndarrays with Python for-loops",
      "Use np.ascontiguousarray() when performing intensive matrix multiplications to ensure L1/L2 cache locality",
      "Specify exact dtypes (np.float32 vs np.float64) when training neural networks to halve memory usage"
    ]
  },
  pandas: {
    version: "Pandas 2.2+",
    runtime: "Tabular data engine backed by NumPy and Apache PyArrow columnar memory formats",
    paradigm: "Data Manipulation, Analysis & Tabular Transformation",
    quirks: [
      "SettingWithCopyWarning: Occurs when doing chained indexing (df[df['a'] > 1]['b'] = 0); always use df.loc[df['a'] > 1, 'b'] = 0",
      "Indexing with loc vs iloc: .loc[] is label-based (inclusive of end index); .iloc[] is integer-position based (exclusive of end index)",
      "NaN handling: In classic Pandas, integer columns containing missing values were coerced to float64; PyArrow backends fix this",
      "Memory consumption: DataFrames can consume 5-10x more RAM than the raw CSV file on disk unless specifying categorical types"
    ],
    compilerErrors: [
      "SettingWithCopyWarning: A value is trying to be set on a copy of a slice from a DataFrame",
      "KeyError: 'column_name' (Column does not exist in DataFrame)",
      "ValueError: Cannot set a DataFrame with multiple columns to the single column",
      "TypeError: incompatible index of inserted column with frame index"
    ],
    idioms: [
      "Method chaining using .pipe(), .assign(), and .query() for clean, declarative data transformation pipelines",
      "GroupBy aggregations with .agg({'sales': 'sum', 'rating': 'mean'})",
      "Downcasting numeric types and converting low-cardinality strings to 'category' to reduce memory by up to 80%"
    ],
    bestPractices: [
      "Adopt Apache PyArrow backend (pd.read_csv('...', engine='pyarrow')) for 5x faster parsing and native nullable types",
      "Never iterate over DataFrames with iterrows(); use vectorized operations, np.where(), or .apply() as a last resort",
      "Always set index explicitly when performing frequent lookups or time-series alignments"
    ]
  },
  scipy: {
    version: "SciPy 1.13+",
    runtime: "High-performance scientific algorithms compiled in C, C++, and Fortran over NumPy arrays",
    paradigm: "Scientific Computing, Numerical Optimization & Signal Processing",
    quirks: [
      "Optimization bounds: scipy.optimize.minimize requires selecting the appropriate solver algorithm (BFGS, Nelder-Mead, Powell)",
      "Sparse matrices (scipy.sparse): CSR (Compressed Sparse Row) optimizes for matrix-vector multiplication; CSC optimizes for slicing columns",
      "Signal filtering: Filter functions (scipy.signal) can cause phase shifts unless using zero-phase filtering (filtfilt)",
      "Integration tolerances: scipy.integrate.quad calculates adaptive Gaussian quadrature with strict tolerance parameters"
    ],
    compilerErrors: [
      "OptimizeWarning: Desired error not necessarily achieved due to precision loss",
      "ValueError: array must not contain infs or NaNs",
      "LinAlgError: Singular matrix (Matrix is not invertible)",
      "ValueError: The number of derivatives at boundaries does not match"
    ],
    idioms: [
      "Curve fitting with scipy.optimize.curve_fit to estimate non-linear parameters",
      "Fast Fourier Transforms with scipy.fft for frequency domain spectrum analysis",
      "Spatial queries with scipy.spatial.KDTree for nearest-neighbor lookups in multidimensional space"
    ],
    bestPractices: [
      "Provide analytical gradient/Jacobian functions to scipy.optimize to accelerate convergence by orders of magnitude",
      "Use sparse matrices whenever more than 80% of matrix entries are zero to prevent RAM exhaustion",
      "Validate numerical stability and test condition numbers of matrices before computing inverses"
    ]
  },
  pytorch: {
    version: "PyTorch 2.3+",
    runtime: "Dynamic Autograd Engine with ATen C++ Tensor library and CUDA GPU kernel acceleration",
    paradigm: "Deep Learning, Tensor Computation & Dynamic Computational Graphs",
    quirks: [
      "Computational Graph: In PyTorch, graphs are constructed dynamically during the forward pass (define-by-run)",
      "In-place operations: Operations ending with an underscore (tensor.add_(), relu_(x)) mutate memory directly and can corrupt Autograd gradients",
      "Zeroing gradients: optimizer.zero_grad() must be called before loss.backward(), otherwise gradients accumulate across iterations",
      "Tensors on GPU: Moving a model to CUDA (model.to('cuda')) requires all input tensors to be on CUDA; tensor mismatches throw runtime errors"
    ],
    compilerErrors: [
      "RuntimeError: Expected all tensors to be on the same device, but found at least two devices, cuda:0 and cpu!",
      "RuntimeError: size mismatch, m1: [64 x 512], m2: [256 x 10] (Linear layer dimension mismatch)",
      "RuntimeError: CUDA out of memory. Tried to allocate 2.00 GiB",
      "RuntimeError: one of the variables needed for gradient computation has been modified by an inplace operation"
    ],
    idioms: [
      "PyTorch 2.0+ torch.compile() to optimize and fuse model operations into high-speed Triton GPU kernels",
      "torch.no_grad() context manager during evaluation and inference to disable gradient tracking and save VRAM",
      "Custom Dataset subclasses implementing __len__() and __getitem__() paired with DataLoader for multi-process batching"
    ],
    bestPractices: [
      "Always set model.train() before training and model.eval() before validation (critical for Dropout and BatchNorm)",
      "Use torch.cuda.amp.autocast() (Mixed Precision) to double training speed and halve GPU memory usage",
      "Save model weights using state_dict (torch.save(model.state_dict(), 'path.pt')) rather than pickling the full class"
    ]
  },
  datascience: {
    version: "Data Science Ecosystem (2024+)",
    runtime: "Integrated Scientific Computing Stack (Python/R, Jupyter, Polars, Scikit-Learn)",
    paradigm: "Empirical Data Analysis, Statistical Modeling & Machine Learning",
    quirks: [
      "Data Leakage: Preprocessing or scaling features before splitting into train/test sets leaks future information and causes deceptive test scores",
      "Correlation vs Causation: Spurious correlations appear in high-dimensional data; Pearson correlation measures linear relationships only",
      "Class Imbalance: High accuracy on an imbalanced dataset (99% negative) is meaningless; evaluate with Precision-Recall AUC or F1-score",
      "The Curse of Dimensionality: As feature dimensions increase, data points become exponentially sparse, degrading distance-based algorithms"
    ],
    compilerErrors: [
      "ConvergenceWarning: lbfgs failed to converge (increase max_iter)",
      "ValueError: Input contains NaN, infinity or a value too large for dtype('float64')",
      "NotFittedError: This StandardScaler instance is not fitted yet",
      "ValueError: Found input variables with inconsistent numbers of samples"
    ],
    idioms: [
      "Scikit-Learn Pipelines (Pipeline(steps=[('imputer', ...), ('scaler', ...), ('model', ...)])) to eliminate data leakage",
      "Cross-validation (StratifiedKFold) for unbiased generalization performance estimation",
      "SHAP (SHapley Additive exPlanations) values to explain feature contributions in black-box models"
    ],
    bestPractices: [
      "Always conduct thorough Exploratory Data Analysis (EDA) to understand distributions before fitting models",
      "Establish a naive baseline model (e.g. DummyClassifier or simple linear model) before jumping into deep neural networks",
      "Version-control datasets and model artifacts using tools like DVC (Data Version Control) or MLflow"
    ]
  },
  ai: {
    version: "Artificial Intelligence Foundations",
    runtime: "Heuristic Search Engines, Optimization Solvers & Symbolic Reasoning Environments",
    paradigm: "State Space Search, Heuristics, Knowledge Representation & Game Theory",
    quirks: [
      "Search Space Explosion: Uninformed search (BFS/DFS) experiences exponential memory and time growth O(b^d); heuristics are required",
      "Admissibility in A* Search: The heuristic h(n) must never overestimate the true cost to reach the goal to guarantee optimality",
      "Minimax & Alpha-Beta Pruning: Pruning eliminates exploring branches that cannot influence the final decision, doubling search depth",
      "Local Minima in Hill Climbing: Greedy search algorithms get stuck on local plateaus and local maxima without stochastic restarts"
    ],
    compilerErrors: [
      "RecursionError: maximum recursion depth exceeded in state expansion",
      "MemoryError: State queue exceeded available RAM during BFS exploration",
      "ValueError: Heuristic returned negative cost value",
      "Timeout: Search algorithm exceeded time budget limit"
    ],
    idioms: [
      "PriorityQueue with tie-breaking tuples (cost, counter, state) for robust A* implementations",
      "Transposition tables with Zobrist hashing to memoize previously evaluated game board states",
      "Constraint Satisfaction Problems (CSP) solved via backtracking with forward checking and AC-3"
    ],
    bestPractices: [
      "Design consistent and admissible heuristics to ensure A* search returns the lowest-cost path",
      "Implement iterative deepening search (IDDFS) to combine depth-first space efficiency with breadth-first optimality",
      "Benchmark algorithm efficiency by measuring expanded nodes and branch factors, not just wall-clock seconds"
    ]
  },
  genai: {
    version: "Generative AI & LLMs (2024+)",
    runtime: "Transformer Architecture, Multi-Head Self-Attention, KV-Cache & LLM Inference Engines (vLLM, Ollama)",
    paradigm: "Generative Deep Learning, Prompt Engineering, RAG & Autonomous Agent Workflows",
    quirks: [
      "Hallucinations: Large Language Models predict token probabilities based on training data; they do not have live fact-checking unless grounded",
      "Quadratic Attention Complexity: Standard self-attention scales O(N^2) with sequence length N; long contexts require FlashAttention or RoPE",
      "Context Window & Lost in the Middle: LLMs pay higher attention to information at the beginning and end of prompts than the middle",
      "KV-Cache: Inference saves previous token Key and Value tensors to avoid recomputing the entire sequence on each generated token"
    ],
    compilerErrors: [
      "openai.BadRequestError: Error code: 400 - 'context_length_exceeded'",
      "RateLimitError: Rate limit reached for requests per minute (TPM / RPM exceeded)",
      "JSONDecodeError: Expecting value (LLM returned malformed JSON during function calling)",
      "CUDA out of memory during KV cache allocation"
    ],
    idioms: [
      "Retrieval-Augmented Generation (RAG): Embedding user queries, searching a vector database, and providing retrieved context in the prompt",
      "Function Calling / Tool Calling: Providing structured JSON schemas to let LLMs invoke external APIs and databases safely",
      "DSPy or LangChain/LlamaIndex for programmatic prompt optimization and agent orchestration"
    ],
    bestPractices: [
      "Always ground LLM responses with verified domain documents to prevent hallucinations in enterprise applications",
      "Enforce structured output schemas (e.g. Pydantic / OpenAI JSON mode) whenever downstream code parses responses",
      "Implement prompt injection guards and rate limiters to protect public-facing AI endpoints"
    ]
  },
  cybersecurity: {
    version: "Modern Cybersecurity & OWASP 2024+",
    runtime: "Network protocols, Operating System security rings, Cryptographic primitives, and Identity providers",
    paradigm: "Defensive Architecture, Threat Modeling, Cryptography & Zero-Trust Security",
    quirks: [
      "Security through obscurity fails: Hiding implementation details never stops motivated attackers; rely on mathematically sound Kerckhoffs's principle",
      "Hashing vs Encryption: Encryption is two-way (requires decryption key); Hashing is one-way (must use salt + slow algorithms like Argon2/bcrypt for passwords)",
      "Cross-Site Scripting (XSS) vs CSRF: XSS executes malicious JavaScript inside the victim's browser; CSRF tricks victim's browser into sending authenticated requests",
      "Zero Trust Architecture: 'Never trust, always verify'; even traffic inside private subnets must authenticate and encrypt with mTLS"
    ],
    compilerErrors: [
      "SSL: CERTIFICATE_VERIFY_FAILED: certificate has expired or self-signed",
      "CORS error: No 'Access-Control-Allow-Origin' header is present on the requested resource",
      "401 Unauthorized: JWT token expired or signature verification failed",
      "403 Forbidden: Insufficient role permissions for requested resource"
    ],
    idioms: [
      "Constant-time comparison (crypto.timingSafeEqual) to prevent side-channel timing attacks on tokens and hashes",
      "Content Security Policy (CSP) headers to restrict unauthorized script execution and prevent XSS",
      "Role-Based Access Control (RBAC) and Attribute-Based Access Control (ABAC) enforced on the server, never client"
    ],
    bestPractices: [
      "Never store plaintext passwords; hash them with Argon2id or bcrypt using an appropriate work factor",
      "Sanitize and parameterize all user inputs to eradicate SQL injection and command injection entirely",
      "Enforce Multi-Factor Authentication (MFA) and rotate API keys and secrets automatically"
    ]
  },
  dsa: {
    version: "Data Structures & Algorithms",
    runtime: "CPU cache lines, Call Stack frames, Heap allocation, and Big-O computational bounds",
    paradigm: "Algorithmic Analysis, Time/Space Complexity & Data Organization",
    quirks: [
      "Cache Locality: Arrays store contiguous elements in memory, loading entire CPU cache lines (L1/L2); Linked Lists have scattered heap pointers causing cache misses",
      "Hash Collisions: Hash tables achieve average O(1) time complexity; under pathological collisions (many keys hashing to the same bucket), lookups degrade to O(N)",
      "Stack Overflow in Recursion: Unbounded recursion exhausts stack memory; convert deep recursive algorithms to iterative loops using an explicit stack",
      "In-place vs Auxiliary Space: QuickSort runs in O(log N) auxiliary space; MergeSort requires O(N) additional memory to merge subarrays"
    ],
    compilerErrors: [
      "StackOverflowError: Maximum recursion depth exceeded (missing base case)",
      "IndexOutOfBoundsException: Index 5 out of bounds for length 5",
      "NullPointerException: Attempted to access next on null node in linked list",
      "Time Limit Exceeded (TLE): Algorithm exceeded maximum allowed execution time"
    ],
    idioms: [
      "Two Pointers and Sliding Window techniques to solve array/string subsegment problems in O(N) instead of O(N^2)",
      "Fast & Slow Pointers (Floyd's Cycle Finding) to detect cycles in linked lists in O(1) space",
      "Dynamic Programming with memoization (top-down) or tabulation (bottom-up) to eliminate overlapping subproblems"
    ],
    bestPractices: [
      "Analyze both Time Complexity and Space Complexity before writing a single line of algorithmic code",
      "Always check boundary edge cases: empty input, single element, negative numbers, duplicates, and integer overflows",
      "Favor simple linear O(N) or logarithmic O(log N) algorithms over nested brute-force loops"
    ]
  },
  systemdesign: {
    version: "Distributed Systems Architecture",
    runtime: "Multi-Region Cloud Infrastructure, Load Balancers, Microservices, Caches & Distributed Databases",
    paradigm: "High-Availability, High-Throughput Distributed Architecture",
    quirks: [
      "CAP Theorem: In a distributed system with network partitions (P), you MUST choose Consistency (C) or Availability (A)",
      "Vertical scaling (bigger machine) hits physical hardware limits; horizontal scaling (more machines) requires distributed coordination",
      "80-20 Rule in Caching: 20% of popular data generates 80% of read traffic; caching 20% in RAM prevents database collapse",
      "Network calls fail: Network partitions, latency spikes, and timeouts are normal and must be handled with retries and circuit breakers"
    ],
    compilerErrors: [
      "HTTP 504 Gateway Timeout: Upstream service failed to respond within time limit",
      "HTTP 429 Too Many Requests: Rate limiter tripped by abusive client traffic",
      "Database connection pool exhausted: All worker threads blocked waiting for free DB socket",
      "Split-brain condition detected: Multiple nodes claimed master status simultaneously"
    ],
    idioms: [
      "Consistent Hashing on distributed rings to minimize cache key remapping when nodes are added or removed",
      "Message Queues (Kafka, RabbitMQ) to decouple heavy processing and smooth out traffic spikes",
      "Database Sharding and Read Replicas to scale database throughput beyond a single master"
    ],
    bestPractices: [
      "Always start with a modular monolith; split into microservices only when team scale or traffic bottlenecks demand it",
      "Design systems to be idempotent so network retries do not duplicate billing charges or user creations",
      "Perform back-of-the-envelope calculations for QPS, storage, and bandwidth before writing any code"
    ]
  },
  excel: {
    version: "Modern Excel 365 / Power BI",
    runtime: "Dynamic Array Calculation Engine with multi-threaded grid recalculation and Power Query M-Engine",
    paradigm: "Cell-Based Declarative Functional Modeling & Business Analytics",
    quirks: [
      "Dynamic Arrays and Spill Ranges: A formula returning multiple values spills automatically into adjacent cells (#SPILL! error if cells are blocked)",
      "The Spill Operator (#): Referencing A2# dynamically references the entire spilled array range",
      "LAMBDA functions: Allow creating custom reusable functions without VBA or macros directly inside Excel",
      "LET function: Defines named calculation variables inside a formula, eliminating redundant recalculations and speeding up large sheets"
    ],
    compilerErrors: [
      "#SPILL!: Spilled range is blocked by data in adjacent cells",
      "#VALUE!: An incorrect data type was supplied to a function",
      "#N/A: Value not available (lookup value not found)",
      "#NAME?: Excel does not recognize the formula name or text"
    ],
    idioms: [
      "XLOOKUP replacing legacy VLOOKUP and INDEX/MATCH with exact match defaults and bidirectional lookups",
      "FILTER(array, condition) and SORT(array) to build dynamic, self-updating summary reports",
      "Power Query (Get & Transform) for automated ETL data cleaning pipelines that refresh on click"
    ],
    bestPractices: [
      "Use official Excel Tables (Ctrl + T) to enable structured references (Table[Column]) that expand automatically",
      "Use LET() in complex formulas to improve formula readability and double calculation speed",
      "Never hardcode magic numbers inside formulas; place assumptions in dedicated input cells"
    ]
  },
  xml: {
    version: "W3C XML 1.0 / 1.1",
    runtime: "Tree-based DOM parsers and stream-based SAX / StAX parsers with XPath 3.1 and XSLT 3.0",
    paradigm: "Hierarchical Document Markup & Data Serialization",
    quirks: [
      "Strict syntax: Unlike forgiving HTML browsers, XML parsers reject any document with mismatched tags or unquoted attributes instantly",
      "XML Namespaces (xmlns): Prevent element naming collisions in composite documents (e.g. <svg:rect> vs <custom:rect>)",
      "Entity references: Characters like <, >, &, \", and ' must be escaped (&lt;, &gt;, &amp;, &quot;, &apos;)",
      "DOM vs SAX: DOM loads the entire XML tree into RAM (heavy memory usage); SAX streams events linearly with near-zero RAM"
    ],
    compilerErrors: [
      "XML Parsing Error: mismatched tag. Expected: </item>, got: </data>",
      "XML Parsing Error: entity not defined: &my_entity;",
      "org.xml.sax.SAXParseException: The element type 'book' must be terminated by the matching end-tag",
      "XML Schema validation error: cvc-complex-type.2.4.a: Invalid content was found starting with element 'x'"
    ],
    idioms: [
      "XPath expressions (//item[@active='true']/price/text()) for instant node queries",
      "XML Schema Definition (XSD) to enforce structural validation, data types, and required attributes",
      "XSLT transformations to convert XML documents into HTML or JSON stylesheets"
    ],
    bestPractices: [
      "Always disable external DTD entities (XXE prevention) in your parser to prevent critical XML External Entity vulnerabilities",
      "Use SAX or StAX streaming parsers for large XML files (>10MB) to prevent Out-Of-Memory crashes",
      "Prefer child elements over heavy attribute nesting for complex data models"
    ]
  },
  howto: {
    version: "Full-Stack Practical Recipes (2024+)",
    runtime: "Polyglot Web and Systems Engineering Environments",
    paradigm: "Hands-on Problem-Solving & Production Blueprints",
    quirks: [
      "Integration challenges: Modern apps combine multiple languages, APIs, and databases where data serialization mismatches cause subtle bugs",
      "Environment parity: Code that works on localhost often fails in production due to environment variables, CORS, or file permission differences",
      "Build vs Buy: Knowing when to use an established battle-tested library versus coding from scratch saves weeks of engineering time"
    ],
    compilerErrors: [
      "CORS error: No 'Access-Control-Allow-Origin' header present",
      "502 Bad Gateway: Upstream reverse proxy failed to connect to application server",
      "Process terminated unexpectedly with exit code 1",
      "Error: connect ECONNREFUSED 127.0.0.1:5432"
    ],
    idioms: [
      "Twelve-Factor App methodology for cloud-native software architecture",
      "Health check endpoints (/healthz and /ready) for container orchestrators",
      "Graceful shutdown handlers listening to SIGTERM and SIGINT signals"
    ],
    bestPractices: [
      "Automate end-to-end continuous integration (CI) tests on every pull request",
      "Document architectural decision records (ADRs) to track key system design choices",
      "Implement structured JSON logging with correlation IDs across all distributed microservices"
    ]
  },
  nocss: {
    version: "Semantic Web & Classless CSS",
    runtime: "Browser Default User-Agent Stylesheets and Standard HTML5 Layout Engines",
    paradigm: "Zero-CSS Minimalist Web Architecture & Accessible Semantic HTML",
    quirks: [
      "Browser default rendering: Without any CSS, properly written semantic HTML is 100% readable, responsive, and accessible",
      "User-Agent stylesheets differ slightly across Chrome (Blink), Safari (WebKit), and Firefox (Gecko)",
      "Classless CSS frameworks (e.g. Water.css, MVP.css) apply beautiful modern styling directly to native HTML tags without adding classes"
    ],
    compilerErrors: [
      "Accessibility warning: Image missing alt attribute",
      "W3C Validator: Element div not allowed as child of ul",
      "Accessibility violation: Low contrast ratio on text element",
      "Warning: Empty heading tag detected"
    ],
    idioms: [
      "Pure semantic markup using <main>, <header>, <nav>, <article>, <section>, <aside>, and <footer>",
      "Native HTML form controls (<dialog>, <details>, <summary>, <progress>) without complex JavaScript libraries",
      "CSS system font stacks for zero-network typography performance"
    ],
    bestPractices: [
      "Structure your content so it makes complete sense with styles disabled",
      "Always validate HTML markup against W3C standards",
      "Ensure perfect keyboard navigation and screen-reader accessibility"
    ]
  },
  html: {
    version: "HTML5 (WHATWG Living Standard)",
    runtime: "Browser DOM Tree parser, Blink/Gecko layout engine, and Render Tree pipeline",
    paradigm: "Declarative Hypertext Markup & Semantic Web Architecture",
    quirks: [
      "Error tolerance: Browsers will never throw a fatal syntax error on invalid HTML; they silently attempt to auto-repair the DOM tree",
      "Inline vs Block elements: Block elements (<p>, <div>, <section>) start on a new line and take full width; inline elements (<span>, <a>) flow with text",
      "Void elements: Tags like <img>, <input>, <meta>, and <br> do not have closing tags and cannot contain child content",
      "Forms default behavior: Submitting a form (<form>) without JavaScript triggers a full-page HTTP POST/GET reload",
      "The <script> tag blocks DOM parsing unless 'defer' or 'async' attributes are present"
    ],
    compilerErrors: [
      "W3C Validator Error: Element 'p' not allowed as child of element 'span' in this context",
      "W3C Validator Error: An 'img' element must have an 'alt' attribute, except under certain conditions",
      "W3C Validator Error: Duplicate ID 'submit-btn' found in document",
      "Console Warning: Form control with id 'x' has no associated label"
    ],
    idioms: [
      "Semantic layout architecture (<header>, <nav>, <main>, <article>, <aside>, <footer>) for SEO and a11y",
      "HTML5 form validation attributes (required, pattern, minlength, type=\"email\") for client-side validation",
      "Responsive images with <picture> and srcset for serving optimized device-specific formats (AVIF/WebP)"
    ],
    bestPractices: [
      "Always specify <!DOCTYPE html> and <html lang=\"en\"> to ensure modern standards rendering mode",
      "Always include descriptive 'alt' text for images to ensure accessibility for screen-reader users",
      "Use <button> for actions that change state and <a> for navigation to ensure proper keyboard tab order"
    ]
  },
  css: {
    version: "Modern CSS3 / CSS4",
    runtime: "Browser CSSOM construction, Layout (Reflow), Paint, and GPU Compositing engine",
    paradigm: "Declarative Cascading Styling & Responsive Layout Rules",
    quirks: [
      "The Cascade & Specificity: Specificity is calculated as (Inline, IDs, Classes/Attributes, Elements); inline styles override everything except !important",
      "Margin Collapsing: Vertical margins between adjacent block elements collapse into a single margin equal to the larger of the two",
      "Stacking Context: Setting opacity < 1, transform, or z-index on a positioned element creates a new stacking context affecting child z-indexes",
      "Box Sizing: The default 'content-box' adds padding and borders to element width; 'box-sizing: border-box' keeps total width constant",
      "CSS Grid Subgrid: Allows child elements to align to the grid tracks of their parent grid"
    ],
    compilerErrors: [
      "CSS Syntax Warning: Unknown property 'align-item' (Typo: did you mean 'align-items'?)",
      "CSS Linter: Unexpected unknown at-rule @apply",
      "Browser warning: Invalid CSS property value for 'display'",
      "Performance warning: Heavy layout thrashing detected from reading offsetHeight in loop"
    ],
    idioms: [
      "CSS Custom Properties (Variables: :root { --brand-color: #0ea5e9; }) for theme switching",
      "CSS Grid for two-dimensional layouts and Flexbox for one-dimensional layouts",
      "Modern CSS Cascade Layers (@layer base, components, utilities;) to resolve specificity conflicts cleanly"
    ],
    bestPractices: [
      "Apply '*, *::before, *::after { box-sizing: border-box; }' globally at the top of your stylesheet",
      "Prefer CSS transforms and opacity for animations because they run on the GPU compositor thread without triggering layout reflows",
      "Use Container Queries (@container) for component-level responsiveness instead of solely relying on viewport media queries"
    ]
  },
  introprogramming: {
    version: "Universal Computing Foundations",
    runtime: "Von Neumann Computer Architecture, CPU Execution Cycle (Fetch-Decode-Execute), Memory & Registers",
    paradigm: "Procedural, Algorithmic Thinking & Computational Logic",
    quirks: [
      "Binary Representation: Computers store all numbers, characters, and instructions as 0s and 1s (bits and bytes)",
      "Stack vs Heap: Local function variables are fast and stack-allocated; dynamically sized data lives on the heap",
      "Off-by-one errors: Loop conditions (< vs <=) are the most frequent source of boundary bugs in software engineering",
      "Integer overflow: Fixed-size integers (e.g. 8-bit unsigned max 255) roll over to 0 when incremented past capacity"
    ],
    compilerErrors: [
      "SyntaxError: unexpected token or missing semicolon",
      "ReferenceError: variable used before declaration",
      "ZeroDivisionError: division by zero",
      "Infinite Loop: program running continuously without termination"
    ],
    idioms: [
      "Decomposing large complex problems into small, single-purpose functions",
      "Dry Principle (Don't Repeat Yourself) using loops and reusable abstractions",
      "Writing step-by-step pseudocode and tracing variables on paper before coding"
    ],
    bestPractices: [
      "Choose descriptive, self-documenting variable and function names",
      "Always test code with edge cases (empty list, 0, negative values)",
      "Break complex nested logic into helper functions to improve readability"
    ]
  },
  introhtmlcss: {
    version: "Web Foundations (HTML5 & CSS3)",
    runtime: "Browser Rendering Engine (Blink/Gecko/WebKit) executing HTTP requests, HTML parsing, CSSOM and Layout",
    paradigm: "Client-Side Hypertext and Presentation Web Standards",
    quirks: [
      "The DOM (Document Object Model) is a tree structure created by the browser parsing HTML tags into nodes",
      "CSS rules cascade downwards: multiple stylesheets, user-agent defaults, and inline rules combine",
      "Relative vs Absolute links: '/about' links relative to site root; 'about' links relative to current directory path"
    ],
    compilerErrors: [
      "HTTP 404 Not Found: Referenced stylesheet or image path does not exist",
      "Mismatched closing tag in HTML",
      "CSS selector did not match any elements on the page",
      "Mixed Content Warning: Loading insecure HTTP resource on HTTPS website"
    ],
    idioms: [
      "Mobile-first responsive design using media queries (@media (min-width: 768px))",
      "External CSS stylesheets linked via <link rel=\"stylesheet\" href=\"style.css\"> in <head>",
      "Semantic navigation lists using <nav> and <ul> / <li>"
    ],
    bestPractices: [
      "Keep structure (HTML), styling (CSS), and logic (JS) strictly separated in dedicated files",
      "Always inspect layout with browser Developer Tools (F12) Element Inspector",
      "Ensure fast page load times by optimizing and compressing images before embedding"
    ]
  },
  tools: {
    version: "Modern Developer Tooling (2024+)",
    runtime: "Command Line Interfaces, Node.js / Rust Toolchains, Git Hooks & CI/CD Runners",
    paradigm: "Developer Productivity, Automation, Linting & Build Optimization",
    quirks: [
      "Package locks: package-lock.json or pnpm-lock.yaml ensures reproducible deterministic dependency trees across team machines",
      "Build bundlers: Vite uses native ES modules during development for instant HMR (Hot Module Replacement) and Rollup for production builds",
      "Environment variables: .env files must never be committed to git; use .env.example as a template"
    ],
    compilerErrors: [
      "npm ERR! ERESOLVE unable to resolve dependency tree",
      "command not found: npx",
      "ESLint error: 'variable' is defined but never used",
      "Vite build failed: Could not resolve entry module"
    ],
    idioms: [
      "Husky and lint-staged to run linters automatically on git pre-commit hooks",
      "GitHub Actions workflows for automated continuous integration testing and deployment",
      "Vite / Turbopack for ultra-fast frontend build pipelines"
    ],
    bestPractices: [
      "Enforce Prettier and ESLint rules automatically in your code editor on save",
      "Regularly run 'npm audit' to identify and patch security vulnerabilities in dependencies",
      "Use containerized development environments or Dev Containers for instant team onboarding"
    ]
  }
};

export function getLanguageSpec(course: string): LanguageSpecification {
  const key = course.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (LANGUAGE_SPECS[key]) return LANGUAGE_SPECS[key];
  if (key.includes("python")) return LANGUAGE_SPECS.python;
  if (key === "fastapi") return LANGUAGE_SPECS.fastapi;
  if (key === "django") return LANGUAGE_SPECS.django;
  if (key === "numpy") return LANGUAGE_SPECS.numpy;
  if (key === "pandas") return LANGUAGE_SPECS.pandas;
  if (key === "scipy") return LANGUAGE_SPECS.scipy;
  if (key === "pytorch") return LANGUAGE_SPECS.pytorch;
  if (key.includes("datascience")) return LANGUAGE_SPECS.datascience;
  if (key === "ai") return LANGUAGE_SPECS.ai;
  if (key.includes("genai") || key.includes("generative")) return LANGUAGE_SPECS.genai;
  if (key.includes("cyber")) return LANGUAGE_SPECS.cybersecurity;
  if (key === "dsa") return LANGUAGE_SPECS.dsa;
  if (key.includes("systemdesign")) return LANGUAGE_SPECS.systemdesign;
  if (key === "javascript" || key === "js") return LANGUAGE_SPECS.javascript;
  if (key.includes("ts") || key === "typescript") return LANGUAGE_SPECS.typescript;
  if (key === "c") return LANGUAGE_SPECS.c;
  if (key === "cpp" || key === "cplusplus") return LANGUAGE_SPECS.cpp;
  if (key === "csharp" || key === "cs") return LANGUAGE_SPECS.csharp;
  if (key === "rust") return LANGUAGE_SPECS.rust;
  if (key === "go" || key === "golang") return LANGUAGE_SPECS.go;
  if (key === "java") return LANGUAGE_SPECS.java;
  if (key === "php") return LANGUAGE_SPECS.php;
  if (key === "ruby") return LANGUAGE_SPECS.ruby;
  if (key === "swift") return LANGUAGE_SPECS.swift;
  if (key === "kotlin") return LANGUAGE_SPECS.kotlin;
  if (key === "dart") return LANGUAGE_SPECS.dart;
  if (key === "bash" || key === "sh" || key === "shell") return LANGUAGE_SPECS.bash;
  if (key === "r") return LANGUAGE_SPECS.r;
  if (key === "sql") return LANGUAGE_SPECS.sql;
  if (key === "mysql") return LANGUAGE_SPECS.mysql;
  if (key === "postgresql" || key === "postgres") return LANGUAGE_SPECS.postgresql;
  if (key === "mongodb" || key === "mongo") return LANGUAGE_SPECS.mongodb;
  if (key === "redis") return LANGUAGE_SPECS.redis;
  if (key === "solidity") return LANGUAGE_SPECS.solidity;
  if (key === "react") return LANGUAGE_SPECS.react;
  if (key === "nextjs" || key === "next") return LANGUAGE_SPECS.nextjs;
  if (key === "vue") return LANGUAGE_SPECS.vue;
  if (key === "angular") return LANGUAGE_SPECS.angular;
  if (key === "angularjs") return LANGUAGE_SPECS.angularjs;
  if (key === "nodejs" || key === "node") return LANGUAGE_SPECS.nodejs;
  if (key === "asp" || key === "aspnet") return LANGUAGE_SPECS.asp;
  if (key === "flutter") return LANGUAGE_SPECS.flutter;
  if (key === "tailwind") return LANGUAGE_SPECS.tailwind;
  if (key === "bootstrap") return LANGUAGE_SPECS.bootstrap;
  if (key === "sass" || key === "scss") return LANGUAGE_SPECS.sass;
  if (key === "jquery") return LANGUAGE_SPECS.jquery;
  if (key === "docker") return LANGUAGE_SPECS.docker;
  if (key === "kubernetes" || key === "k8s") return LANGUAGE_SPECS.kubernetes;
  if (key === "aws") return LANGUAGE_SPECS.aws;
  if (key === "git") return LANGUAGE_SPECS.git;
  if (key === "graphql") return LANGUAGE_SPECS.graphql;
  if (key === "excel") return LANGUAGE_SPECS.excel;
  if (key === "xml") return LANGUAGE_SPECS.xml;
  if (key === "howto") return LANGUAGE_SPECS.howto;
  if (key === "nocss") return LANGUAGE_SPECS.nocss;
  if (key === "html") return LANGUAGE_SPECS.html;
  if (key === "css") return LANGUAGE_SPECS.css;
  if (key.includes("introprog")) return LANGUAGE_SPECS.introprogramming;
  if (key.includes("introhtml")) return LANGUAGE_SPECS.introhtmlcss;
  if (key === "tools") return LANGUAGE_SPECS.tools;
  return LANGUAGE_SPECS.javascript;
}

export type CourseDomain =
  | "programming_language"
  | "database"
  | "web_framework"
  | "css_styling"
  | "markup_and_api"
  | "cloud_and_devops"
  | "algorithms_and_architecture"
  | "ai_and_data_science"
  | "cybersecurity"
  | "blockchain"
  | "business_and_practical";

export function getCourseDomain(course: string): CourseDomain {
  const k = course.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (["sql", "mysql", "postgresql", "mongodb", "redis"].includes(k)) return "database";
  if (["css", "sass", "scss", "tailwind", "bootstrap", "nocss", "introhtmlcss"].includes(k)) return "css_styling";
  if (["react", "nextjs", "vue", "angular", "angularjs", "jquery", "fastapi", "django", "asp", "nodejs"].includes(k)) return "web_framework";
  if (["docker", "kubernetes", "k8s", "aws", "git", "bash", "tools"].includes(k)) return "cloud_and_devops";
  if (["dsa", "datastructures", "systemdesign", "introprogramming"].includes(k)) return "algorithms_and_architecture";
  if (["numpy", "pandas", "scipy", "pytorch", "r", "datascience", "ai", "genai"].includes(k)) return "ai_and_data_science";
  if (["cybersecurity"].includes(k)) return "cybersecurity";
  if (["solidity"].includes(k)) return "blockchain";
  if (["html", "xml", "graphql"].includes(k)) return "markup_and_api";
  if (["excel", "howto"].includes(k)) return "business_and_practical";
  return "programming_language";
}

export type TeachingPedagogy =
  | "problem_and_solution"
  | "debugging_a_mistake"
  | "execution_and_memory_trace"
  | "visual_demonstration"
  | "concept_comparison"
  | "first_principles_derivation"
  | "real_world_production_scenario"
  | "building_from_scratch"
  | "security_threat_and_defense"
  | "interactive_experimentation";

export function pickTeachingPedagogy(topic: string, course: string, prevTopic?: string): TeachingPedagogy {
  const lower = topic.toLowerCase();

  // 1. Explicit semantic affinity based on concept nature
  if (/security|exploit|vulnerab|inject|xss|csrf|ssrf|reentranc|auth|jwt|oauth|crypto|tls|hash|permission|privilege|sanitize/i.test(lower)) {
    return "security_threat_and_defense";
  }
  if (/error|exception|panic|crash|troubleshoot|debug|deadlock|fault|segfault|diagnostic|bug|trap|gotcha/i.test(lower)) {
    return "debugging_a_mistake";
  }
  if (/memory|pointer|alloc|malloc|heap|stack|borrow|lifetime|v8|jvm|garbage|stride|register|byte|bit|layout|internals/i.test(lower)) {
    return "execution_and_memory_trace";
  }
  if (/\bvs\b|versus|difference|compare|contrast|tradeoff|choice|when to use|or\b/i.test(lower)) {
    return "concept_comparison";
  }
  if (/flex|grid|layout|box|css|align|position|responsive|widget|tree|dom|render|display|view|ui|color|draw|component/i.test(lower)) {
    return "visual_demonstration";
  }
  if (/complexity|big-o|dijkstra|sort|search|tree|graph|dp|dynamic programming|backtrack|gradient|matrix|tensor|bayes|math|proof|deriv|algorithm/i.test(lower)) {
    return "first_principles_derivation";
  }
  if (/scale|high availability|cluster|replica|distributed|sharding|cache|traffic|failover|sla|slo|load|throughput|latency|broker|kafka|resilien|incident/i.test(lower)) {
    return "real_world_production_scenario";
  }
  if (/build|create|implement|pattern|factory|singleton|decorator|middleware|custom|setup|scaffold|from scratch/i.test(lower)) {
    return "building_from_scratch";
  }
  if (/repl|experiment|eval|syntax|operator|type|literal|coercion|hoist|scope|expression|filter|map|test/i.test(lower)) {
    return "interactive_experimentation";
  }

  // 2. Domain-driven pedagogical styles
  const domain = getCourseDomain(course);
  const domainPools: Record<CourseDomain, TeachingPedagogy[]> = {
    programming_language: ["execution_and_memory_trace", "debugging_a_mistake", "interactive_experimentation", "building_from_scratch", "problem_and_solution"],
    database: ["problem_and_solution", "concept_comparison", "real_world_production_scenario", "execution_and_memory_trace", "debugging_a_mistake"],
    web_framework: ["building_from_scratch", "problem_and_solution", "visual_demonstration", "concept_comparison", "debugging_a_mistake"],
    css_styling: ["visual_demonstration", "interactive_experimentation", "debugging_a_mistake", "building_from_scratch", "concept_comparison"],
    cloud_and_devops: ["real_world_production_scenario", "problem_and_solution", "debugging_a_mistake", "building_from_scratch", "execution_and_memory_trace"],
    algorithms_and_architecture: ["first_principles_derivation", "concept_comparison", "real_world_production_scenario", "execution_and_memory_trace", "problem_and_solution"],
    ai_and_data_science: ["first_principles_derivation", "interactive_experimentation", "problem_and_solution", "visual_demonstration", "building_from_scratch"],
    cybersecurity: ["security_threat_and_defense", "debugging_a_mistake", "real_world_production_scenario", "problem_and_solution"],
    blockchain: ["security_threat_and_defense", "execution_and_memory_trace", "building_from_scratch", "concept_comparison"],
    markup_and_api: ["visual_demonstration", "concept_comparison", "problem_and_solution", "interactive_experimentation"],
    business_and_practical: ["problem_and_solution", "interactive_experimentation", "building_from_scratch", "visual_demonstration"]
  };

  const pool = domainPools[domain] || domainPools.programming_language;
  const hash = Math.abs(topic.split("").reduce((acc, c) => ((acc << 5) - acc) + c.charCodeAt(0), 0) + course.length);
  let selected = pool[hash % pool.length];

  // Guarantee consecutive lessons never repeat the same pedagogical structure
  if (prevTopic) {
    const prevHash = Math.abs(prevTopic.split("").reduce((acc, c) => ((acc << 5) - acc) + c.charCodeAt(0), 0) + course.length);
    const prevSelected = pool[prevHash % pool.length];
    if (selected === prevSelected) {
      selected = pool[(hash + 1) % pool.length];
    }
  }

  return selected;
}

type LessonExample = { heading: string; code: string; language?: string };

export function buildTopicDetails(
  topic: string,
  course: string,
  examples: LessonExample[] = [],
  relatedTopics: string[] = []
): ContentSection[] {
  const spec = getLanguageSpec(course);
  const prevTopic = relatedTopics[0];
  const pedagogy = pickTeachingPedagogy(topic, course, prevTopic);

  const primaryExample = examples[0] || {
    heading: topic,
    code: getStarterCode(course, topic),
    language: course.toLowerCase()
  };
  const language = primaryExample.language || course.toLowerCase();

  switch (pedagogy) {
    case "problem_and_solution": {
      return [
        {
          heading: `The Practical Dilemma: What Breaks Without ${topic}?`,
          body: `Imagine building a system in **${course} (${spec.version})** where you must coordinate complex state, high concurrency, or nested data. Without **${topic}**, your code quickly suffers from severe maintainability bottlenecks, code duplication, or unpredictable runtime side effects.

` +
            `🎯 **The Core Problem:**\n` +
            `In ${spec.paradigm}, naive approaches cause subtle timing issues or bloated boilerplate. Developers find themselves constantly fighting edge cases that ${topic} was specifically created to eliminate.`,
          tip: `Teacher's Insight: Good architecture isn't about memorizing syntax; it is about recognizing the exact friction points that make a tool necessary.`
        },
        {
          heading: `The Breakthrough: How ${topic} Solves This Cleanly`,
          body: `${topic} introduces an elegant abstraction. Rather than manually juggling complex state or checking conditions at every step, **${course}** handles the heavy lifting behind the scenes using ${spec.runtime}.

` +
            `Here is how the control flow and responsibilities transform:`,
          list: [
            `Separation of Concerns: Isolates the core business logic from repetitive boilerplate.`,
            `Guaranteed Predictability: Complies with ${spec.version} language specifications to prevent silent failures.`,
            `Performance & Efficiency: Operates cleanly within the ${course} runtime with zero unnecessary allocations.`,
            `Defensive Guarantees: Replaces error-prone manual steps with deterministic execution.`
          ]
        },
        {
          heading: `Hands-On Solution: Idiomatic ${course} Implementation`,
          body: `Here is the clean, production-grade pattern demonstrating **${topic}** in **${language}**: `,
          code: primaryExample.code,
          language,
          note: `Notice how concise and readable the code becomes once ${topic} is applied.`
        },
        {
          heading: `Critical Edge Cases & The Teacher's Checklist`,
          body: `Even when applying **${topic}**, beware of these domain-specific edge cases:`,
          list: [
            `Boundary Condition: Pay close attention when inputs are empty, null, or out of expected bounds.`,
            `Runtime Quirk: ${spec.quirks[0] || "Be mindful of reference mutation vs pure value semantics."}`,
            `Compiler / Type Diagnostic: ${spec.compilerErrors[0] || "Watch for type mismatch diagnostics when refactoring."}`,
            `Idiomatic Pattern: ${spec.idioms[0] || "Adhere to standard language conventions rather than custom workarounds."}`
          ],
          warning: `Antipattern Warning: Avoid over-engineering. If your use case is trivial, a plain primitive or single function call is often faster and clearer.`
        },
        {
          heading: `Interactive Workshop: Test the Solution Yourself`,
          body: `Don't take the theory on faith — verify it directly in the **${course} Terminal** below!

` +
            `1. Run the starter code and inspect the output.
` +
            `2. Modify an input parameter to test an edge case.
` +
            `3. Observe how ${course} behaves and confirm your mental model.`
        }
      ];
    }

    case "debugging_a_mistake": {
      return [
        {
          heading: `The Deceptive Trap: A Bug That Catches Everyone`,
          body: `When developers first encounter **${topic}** in **${course} (${spec.version})**, they frequently write code that looks completely valid at a glance — yet blows up at runtime or gets rejected by the compiler.

` +
            `⚠️ **The Classic Symptom:**\n` +
            `You test a standard input and everything appears fine. But under production conditions or subtle edge cases, the system triggers unexpected exceptions or silent data corruption.`,
          warning: `Classic Diagnostic Signature:\n` + (spec.compilerErrors[0] || "Runtime Exception or Uncaught TypeError")
        },
        {
          heading: `Under the Hood: Why the Runtime Rejects This`,
          body: `To understand the fix, we must examine why **${spec.runtime}** behaves this way. This is not a random flaw; it is a fundamental property of how **${course}** manages evaluation and memory.

` +
            `💡 **The Root Cause:**\n` +
            `${spec.quirks[0] || "Evaluation order and scoping rules enforce strict invariants that catch invalid state early."}

` +
            `When this code runs, the runtime encounters an illegal state transition or invalid memory access.`,
          list: [
            `Execution Stage 1: The runtime parses the expression and establishes lexical environment frames.`,
            `Execution Stage 2: An uninitialized binding, invalid type coercion, or illegal reference lookup is attempted.`,
            `Execution Stage 3: The safety mechanisms in ${course} halt execution to prevent unrecoverable corruption.`
          ]
        },
        {
          heading: `The Idiomatic Fix: Refactoring to ${spec.version} Standards`,
          body: `Here is the correct, hardened approach that resolves the diagnostic completely:`,
          code: primaryExample.code,
          language,
          tip: `Teacher's Rule: ${spec.bestPractices[0] || "Always write defensive, type-safe code that makes invalid states unrepresentable."}`
        },
        {
          heading: `Debugger's Field Guide: Diagnosing Mistakes in the Wild`,
          body: `When debugging **${topic}** issues in code reviews or production logs, use this quick-reference matrix:`,
          table: {
            headers: ["Error / Symptom", "Probable Root Cause", "Immediate Fix Action"],
            rows: [
              [spec.compilerErrors[0] || "Type Mismatch / Syntax Error", "Incorrect variable scope or missing type conversion", "Validate explicit types and verify declaration scope"],
              [spec.compilerErrors[1] || "Index / Key Not Found", "Accessing uninitialized or out-of-bounds resources", "Use safe access operators, bounds checking, or default fallbacks"],
              ["Silent Unexpected Result", "Mutable reference mutation or coercion quirk", "Enforce immutability and test with strict equality"]
            ]
          }
        },
        {
          heading: `Debugger Challenge: Can You Trigger and Resolve the Error?`,
          body: `Open the **${course} Execution Terminal** below.

` +
            `1. Intentionally introduce the bug discussed above.
` +
            `2. Click **[Run Code]** and observe the exact diagnostic produced.
` +
            `3. Apply the refactored fix and confirm that execution completes successfully!`
        }
      ];
    }

    case "execution_and_memory_trace": {
      return [
        {
          heading: `Inside the Machine: Tracing ${topic} in Physical Memory`,
          body: `To genuinely master **${topic}** in **${course} (${spec.version})**, we must look beyond syntax and observe what happens in memory and the CPU registers.

` +
            `🖥️ **Hardware & Runtime Environment:**\n` +
            `Running on **${spec.runtime}**, ${course} organizes memory into distinct regions: code text, static data, the execution call stack, and the dynamic heap.

` +
            `Let's trace how allocations, pointer offsets, and lifetimes evolve when ${topic} executes.`,
          tip: `Mental Model: Every variable you declare is either a direct value stored in a CPU register or stack frame, or a pointer referencing an allocation on the heap.`
        },
        {
          heading: `Cycle-by-Cycle Memory & Stack Frame Trace`,
          body: `Here is the step-by-step physical breakdown of what occurs as each instruction is evaluated:`,
          list: [
            `Stack Frame Allocation: When the function/scope opens, a stack frame is pushed, reserving bytes for local variables and return pointers.`,
            `Heap Allocation & Alignment: Dynamic data structures are allocated on memory boundaries (cache-line aligned for performance).`,
            `Pointer Resolution & Dereferencing: The CPU traverses memory addresses, leveraging L1/L2 data caches when access patterns are sequential.`,
            `Scope Exit & Deallocation: Upon leaving scope, memory is deterministically reclaimed (via RAII, drop semantics, or garbage collection marking).`
          ]
        },
        {
          heading: `Live Memory Demonstration in ${language}`,
          body: `Examine how variables, pointers, and data structures are configured in this executable snippet:`,
          code: primaryExample.code,
          language,
          note: `Notice how memory ownership and reference lifetimes dictate the structure of the code.`
        },
        {
          heading: `Memory Architecture & Performance Matrix`,
          body: `Understanding how ${topic} affects system resources separates hobbyist coders from senior systems engineers:`,
          table: {
            headers: ["Memory Segment", "Storage Mechanism", "Lifecycle / Cleanup", "Performance Characteristics"],
            rows: [
              ["Call Stack", "Sequential LIFO stack pointer bump", "Instant on function return", "Ultra-fast (L1 cache friendly, 0 GC overhead)"],
              ["Dynamic Heap", "Allocator search (malloc / jemalloc / V8 isolate)", "Manual free, RAII, or GC sweep", "Flexible size, slight allocation latency"],
              ["Static / Read-Only", "BSS / Data segment mapped at startup", "Persists for process lifetime", "Zero runtime allocation cost"]
            ]
          },
          warning: `Memory Gotcha: ${spec.quirks[1] || spec.quirks[0] || "Avoid memory leaks by ensuring references are cleared when no longer needed."}`
        },
        {
          heading: `Interactive Terminal Lab: Trace the Values`,
          body: `In the interactive terminal below, inspect the variables and modify values to trace changes through each step of execution.`
        }
      ];
    }

    case "visual_demonstration": {
      return [
        {
          heading: `Visual Blueprint: The Structural Anatomy of ${topic}`,
          body: `Some concepts are difficult to grasp purely through words, but become crystal clear when visualized as a structural blueprint.

` +
            `🎨 **The Mental Diagram:**\n` +
            `In **${course}**, **${topic}** establishes a clear relationship between containers and items, parents and children, or nodes in a tree.

` +
            `Understanding how dimensions, coordinate axes, and styling flow through this structure unlocks effortless control over the final presentation.`,
          tip: `Teacher's Rule of Thumb: Always identify the parent boundary first. In UI and layouts, the parent establishes the coordinate space and rules that child elements must obey.`
        },
        {
          heading: `The Coordinate & Layout Contract`,
          body: `Here is the visual contract governing how **${topic}** arranges elements:`,
          list: [
            `Primary Flow Axis: Directs the sequence of content distribution (horizontal row vs vertical column).`,
            `Cross Axis Alignment: Dictates how items stretch, center, or align across the perpendicular boundary.`,
            `Spacing & Gutters: Enforces consistent visual rhythm without fragile pixel hacks or margins.`,
            `Overflow & Clipping: Defines what happens when content exceeds available bounding boxes.`
          ]
        },
        {
          heading: `Live Visual Blueprint in ${language}`,
          body: `Inspect the structured syntax below. Notice how each property directly maps to a visual dimension or rendering behavior:`,
          code: primaryExample.code,
          language
        },
        {
          heading: `Visual Breakdown & Common Layout Traps`,
          body: `When rendering **${topic}**, avoid these frequent layout pitfalls:`,
          table: {
            headers: ["Layout Goal", "Common Mistake", "The Modern Recommended Technique"],
            rows: [
              ["Centering Content", "Using fragile absolute offsets or floats", "Modern Flexbox / Grid alignment with zero negative margins"],
              ["Responsive Adaptation", "Hardcoding fixed pixel widths (e.g. width: 1200px)", "Fluid percentages, min/max constraints, or container queries"],
              ["Z-Index Layering", "Bumping z-index to 99999 without checking stacking contexts", "Establish a local stacking context and manage z-index hierarchically"]
            ]
          },
          note: `Pro Tip: ${spec.bestPractices[0] || "Build mobile-first and let fluid box constraints handle screen variations naturally."}`
        },
        {
          heading: `Design Sandbox: Tweak and Test the Visuals`,
          body: `Switch over to the terminal below. Adjust parameters, alter classes or attributes, and run the code to observe how the visual layout shifts.`
        }
      ];
    }

    case "concept_comparison": {
      return [
        {
          heading: `The Architectural Choice: Deciding Between Two Paths in ${course}`,
          body: `One of the hallmark traits of a senior developer in **${course} (${spec.version})** is knowing not just *how* to use a feature, but *which* tool is right for the specific trade-offs at hand.

` +
            `⚖️ **The Core Trade-Off:**\n` +
            `When working with **${topic}**, developers often find themselves choosing between two competing approaches. One prioritizes raw performance, while the other prioritizes developer ergonomics, safety, and immutability.`,
          tip: `Teacher's Wisdom: There are no solutions in software engineering, only trade-offs. The best engineers make deliberate, informed choices rather than following dogma.`
        },
        {
          heading: `Comprehensive Decision Matrix: Comparing the Approaches`,
          body: `Here is the side-by-side technical comparison across the dimensions that matter most in production:`,
          table: {
            headers: ["Feature / Dimension", "Idiomatic Modern Approach (${topic})", "Legacy / Alternative Technique"],
            rows: [
              ["Syntax & Readability", "Declarative, self-documenting, concise", "Imperative, verbose, prone to state mutation"],
              ["Type Safety & Soundness", "Strict compiler enforcement (${spec.version})", "Loose typing or runtime dynamic checks"],
              ["Performance & Memory", "Optimized execution in ${spec.runtime}", "Potential allocation overhead or unindexed scans"],
              ["Error Recovery", "Explicit, structured failure boundaries", "Silent bugs or uncaught exceptions"]
            ]
          }
        },
        {
          heading: `Side-by-Side Code Contrast in ${language}`,
          body: `Examine the clean, modern implementation of **${topic}** below:`,
          code: primaryExample.code,
          language
        },
        {
          heading: `The Senior Engineer's Decision Rubric`,
          body: `When should you reach for ${topic} over the alternative?`,
          list: [
            `Choose ${topic} when: You need clean maintenance, long-term readability, and full alignment with modern ${course} community standards.`,
            `Choose ${topic} when: Concurrency, memory safety, or type soundness are non-negotiable for the team.`,
            `Avoid ${topic} when: A simpler primitive achieves the same outcome with zero added mental model complexity.`,
            `Rule of Thumb: ${spec.bestPractices[0] || "Keep code clean, testable, and idiomatic."}`
          ]
        },
        {
          heading: `Contrast Lab: Run and Compare Both Options`,
          body: `Use the execution terminal below to compare performance, tweak inputs, and see how both options behave under stress.`
        }
      ];
    }

    case "first_principles_derivation": {
      return [
        {
          heading: `First Principles: Deriving ${topic} from Elementary Truths`,
          body: `Rather than treating **${topic}** as a magic recipe to memorize, let us derive it from first principles.

` +
            `📐 **The Foundational Premise:**\n` +
            `Every algorithm or computational abstraction in **${course}** exists because of a mathematical necessity or physical limitation in computation. When data grows from 10 items to 10,000,000 items, naive linear operations collapse under exponential scaling.

` +
            `Let us trace the logical progression that leads directly to **${topic}**.`,
          tip: `Teacher's Insight: If you understand why an algorithm must be structured this way, you will never need to memorize its implementation again.`
        },
        {
          heading: `Step-by-Step Derivation & Invariant Proof`,
          body: `Observe how each step logically follows from the previous constraint:`,
          list: [
            `Base State / Boundary: Establish the minimal base case where the answer is trivial (e.g. n = 0 or empty set).`,
            `The Inductive Step: Assume we have solved the problem for sub-instances. How do we compose the solution for the larger state?`,
            `The Invariant: At every iteration or recursive step, our state invariant must hold true without exception.`,
            `Convergence & Termination: We mathematically prove that each step strictly decreases the remaining problem size.`
          ]
        },
        {
          heading: `Mathematical to Code Translation in ${language}`,
          body: `Here is the rigorous implementation expressing this mathematical invariant:`,
          code: primaryExample.code,
          language
        },
        {
          heading: `Asymptotic Complexity & Constraints Analysis`,
          body: `Let's analyze the algorithmic cost across time and space:`,
          table: {
            headers: ["Case / Metric", "Time Complexity", "Space Complexity", "Operational Invariant"],
            rows: [
              ["Best Case", "O(1) to O(log n)", "O(1) auxiliary", "Early exit condition satisfied immediately"],
              ["Average Case", "Optimal asymptotic bound", "O(1) or O(n) call stack", "Balanced state space reduction"],
              ["Worst Case", "Bounded deterministic limit", "Strictly bounded memory", "Adversarial input handled gracefully"]
            ]
          },
          note: `Pro Tip: Always verify whether your recursive solution can be converted to an iterative tabulation loop to eliminate call stack overhead.`
        },
        {
          heading: `Algorithm Workshop: Trace the Steps Yourself`,
          body: `Open the terminal below. Step through the execution with sample values, print intermediate state transitions, and observe how the invariant holds.`
        }
      ];
    }

    case "real_world_production_scenario": {
      return [
        {
          heading: `Production Incident Briefing: High-Stakes Architecture for ${topic}`,
          body: `It is 3:00 AM. Your **${course}** production service has just experienced an unprecedented 20x traffic surge. Alarms fire across Datadog, Slack, and PagerDuty.

` +
            `🚨 **The Breakdown:**\n` +
            `Under normal load, the system performed adequately. But under saturation, a naive implementation of **${topic}** causes connection pool exhaustion, thread starvation, or cascading database locks.

` +
            `Let's analyze the failure mode and architect a bulletproof, resilient implementation.`,
          warning: `Production Signal: When CPU spikes to 100% while throughput drops to zero, you are almost always dealing with contention, lock amplification, or unthrottled thread pools.`
        },
        {
          heading: `System Breakdown: Why Naive Implementations Fail Under Load`,
          body: `Here is the chain reaction that brought down the cluster:`,
          list: [
            `Initial Contention: Concurrent requests contend for the same shared lock or unindexed table partition.`,
            `Queue Saturation: As latency creeps up from 20ms to 2000ms, incoming requests pile up in memory buffers.`,
            `Resource Starvation: The ${spec.runtime} runs out of worker threads, file descriptors, or heap memory.`,
            `Cascading Failure: Downstream services timeout and trigger retries, creating a catastrophic retry storm.`
          ]
        },
        {
          heading: `The Resilient Architecture Pattern in ${language}`,
          body: `Here is the production-hardened implementation featuring timeouts, circuit breaking, or backpressure:`,
          code: primaryExample.code,
          language,
          tip: `Senior Engineer Rule: Always design with circuit breakers, idempotency keys, and explicit timeout budgets.`
        },
        {
          heading: `Telemetry, Health Signals & Production Checklist`,
          body: `Keep this operational checklist handy when deploying ${topic} to production:`,
          table: {
            headers: ["Metric to Monitor", "Healthy Threshold", "Alert Threshold", "Mitigation Action"],
            rows: [
              ["p99 Latency", "< 50ms", "> 250ms for 2 min", "Trigger autoscaling or shed non-critical load"],
              ["Error Rate (5xx)", "< 0.01%", "> 1.0%", "Trip circuit breaker and fall back to cache"],
              ["Memory / Connection Usage", "< 70% pool capacity", "> 90% capacity", "Increase pool size or enable connection pooling (PgBouncer/Redis)"]
            ]
          }
        },
        {
          heading: `Simulator: Run the Resilient Implementation`,
          body: `In the terminal below, simulate high-concurrency requests and observe how this architecture maintains stability.`
        }
      ];
    }

    case "building_from_scratch": {
      return [
        {
          heading: `Building ${topic} from Foundations to Production in ${course}`,
          body: `We learn best by building. In this masterclass lesson, we are not going to rely on black-box libraries — we will construct **${topic}** step-by-step from scratch.

` +
            `🔨 **The Blueprint:**\n` +
            `We will start with the minimal working core, add critical edge case handling, and finish with a production-ready, type-safe implementation adhering to modern **${course} (${spec.version})** best practices.`,
          tip: `Teacher's Philosophy: If you can build a clean version of an abstraction with your own hands, you will master it for the rest of your career.`
        },
        {
          heading: `The Construction Roadmap`,
          body: `Here are the sequential milestones we will achieve:`,
          list: [
            `Phase 1 (The Skeleton): Define data shapes, function signatures, and verify the primary happy path.`,
            `Phase 2 (State & Invariants): Implement core business rules, boundary validations, and error handling.`,
            `Phase 3 (Optimization): Eliminate redundant work, leverage ${course} idioms, and optimize memory allocations.`,
            `Phase 4 (Packaging): Add type annotations, documentation, and unit test verifications.`
          ]
        },
        {
          heading: `Complete Runnable Code Walkthrough in ${language}`,
          body: `Here is our completed implementation, built line-by-line:`,
          code: primaryExample.code,
          language,
          note: `Notice how each component has a single, well-defined responsibility.`
        },
        {
          heading: `Production Hardening & Quality Checklist`,
          body: `Before deploying our custom ${topic} implementation to production, verify these quality standards:`,
          list: [
            `Language Quirk: ${spec.quirks[0] || "Verify that mutable state is isolated and thread-safe."}`,
            `Common Mistake: ${spec.compilerErrors[0] || "Ensure types are strictly defined to prevent runtime surprises."}`,
            `Best Practice: ${spec.bestPractices[0] || "Write clean unit tests covering both success and error conditions."}`
          ],
          tip: `Golden Rule: ${spec.idioms[0] || "Simplicity is a prerequisite for reliability."}`
        },
        {
          heading: `Code Workshop: Extend the Implementation Yourself`,
          body: `The starter code is loaded in the **${course} Terminal** below.

` +
            `1. Click **[Run Code]** to test the baseline functionality.
` +
            `2. Add an additional feature or helper method to extend its capabilities.
` +
            `3. Test edge cases to ensure your extension remains bulletproof!`
        }
      ];
    }

    case "security_threat_and_defense": {
      return [
        {
          heading: `Threat Modeling: The Attack Vector in ${topic}`,
          body: `In **${course} (${spec.version})**, security vulnerabilities frequently stem from misusing or misunderstanding **${topic}**.

` +
            `🛡️ **The Critical Attack Vector:**\n` +
            `When inputs, state, or permissions in **${topic}** are not strictly validated, malicious actors exploit memory boundaries, inject arbitrary commands, or bypass authentication.

` +
            `In modern systems engineering, writing code that merely 'works' is not enough — our code must remain resilient even when faced with hostile, crafted payloads.`,
          warning: `OWASP Risk Severity: Insecure implementations of this concept can result in Remote Code Execution (RCE), Complete Database Exfiltration, or Privilege Escalation.`
        },
        {
          heading: `Deconstructing the Exploit: How Attackers Break In`,
          body: `Let's analyze the attacker's playbook:`,
          list: [
            `Reconnaissance: The attacker probes endpoint boundaries, watching for uncaught error stack traces or timing discrepancies.`,
            `Payload Crafting: Malicious input (SQL fragments, shell escapes, or crafted serialized objects) is injected through untrusted parameters.`,
            `Execution & State Hijacking: Because the application trusted user input without sanitization, the runtime executes the injected commands.`,
            `Lateral Movement: The attacker leverages hijacked privileges to access persistent databases, environment secrets, or private keys.`
          ]
        },
        {
          heading: `The Hardened Defense: Bulletproof Implementation in ${language}`,
          body: `Here is the secure, defense-in-depth implementation that neutralizes the attack vector completely:`,
          code: primaryExample.code,
          language,
          tip: `Security Rule: Never trust client input. Always use parameterized queries, strict schema validation, and least-privilege principles.`
        },
        {
          heading: `Security Audit Checklist & Defensive Guardrails`,
          body: `Before certifying this code for production, complete this security audit:`,
          table: {
            headers: ["Security Layer", "Vulnerability Risk", "Hardened Countermeasure"],
            rows: [
              ["Input Boundary", "Injection / Malformed Payloads", "Strict type validation with schemas and allowlists"],
              ["Authentication & Session", "Session Hijacking / Replay", "Cryptographically signed tokens (JWT/Paseto) with short TTL"],
              ["Data Access Tier", "Unauthorized Data Leakage", "Row-Level Security (RLS) and parameterized prepared statements"],
              ["Execution Environment", "Privilege Escalation", "Run as unprivileged user in sandboxed containers (rootless Docker)"]
            ]
          }
        },
        {
          heading: `Security Lab: Test Defensive Guardrails`,
          body: `In the interactive terminal below, attempt to pass unexpected or malformed inputs into the function and verify that the security guardrails catch and neutralize the attempt.`
        }
      ];
    }

    case "interactive_experimentation":
    default: {
      return [
        {
          heading: `Let's Break It Open: An Interactive Tour of ${topic}`,
          body: `Welcome to **${topic}** in **${course} (${spec.version})**!

` +
            `🔬 **The Scientist's Approach:**\n` +
            `The fastest way to understand programming isn't reading textbook descriptions — it's experimenting with code, observing behavior, and forming an intuitive mental model.

` +
            `In **${spec.paradigm}**, this feature plays an essential role in how programs express logic and manipulate data.`,
          tip: `Teacher's Advice: When learning a new concept, ask yourself: 'What is the strangest input I can pass to this?' Breaking things intentionally builds true mastery.`
        },
        {
          heading: `What Happens When...? Exploring Edge Cases in the REPL`,
          body: `Let's examine how **${course}** evaluates different expressions under **${spec.runtime}**:`,
          list: [
            `Standard Case: How the feature behaves with normal, idiomatic inputs.`,
            `Empty / Zero State: What happens when passing null, empty lists, or zero values.`,
            `Type Coercion & Promotion: How ${course} handles types when mismatched values interact.`,
            `Language Quirk: ${spec.quirks[0] || "Evaluation order follows deterministic language specification rules."}`
          ]
        },
        {
          heading: `Runnable Experiment Lab in ${language}`,
          body: `Here is the live code demonstrating **${topic}** in action:`,
          code: primaryExample.code,
          language
        },
        {
          heading: `The Golden Rules for Predictable Behavior`,
          body: `Keep these practical rules in mind as you write and refactor code:`,
          table: {
            headers: ["Rule", "Rationale", "Example in Practice"],
            rows: [
              ["1. Favor Immutability", "Prevents accidental state pollution across function calls", "Use const, readonly, or frozen structures"],
              ["2. Make Intent Explicit", "Code is read 10x more often than it is written", "Choose descriptive variable names over abbreviations"],
              ["3. Fail Fast on Errors", "Catching bugs at the boundary prevents deep data corruption", spec.bestPractices[0] || "Validate inputs early"]
            ]
          },
          note: `Pro Tip: ${spec.idioms[0] || "Write clean, readable code that matches community standards."}`
        },
        {
          heading: `Terminal Mission: 3 Quick Experiments to Try Now`,
          body: `Head down to the **${course} Terminal** below and try these three experiments:

` +
            `1. Run the sample code and observe the initial output.
` +
            `2. Change one argument to see how the return value or behavior changes.
` +
            `3. Add a print/log statement to inspect intermediate values during execution.`
        }
      ];
    }
  }
}

export function getStarterCode(course: string, topic: string): string {
  const lang = course.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (lang.includes("python") || lang === "fastapi" || lang === "django" || lang === "numpy" || lang === "pandas" || lang === "scipy" || lang === "pytorch") {
    return `# Python 3.12+ - ${topic}\ndef run_demo():\n    print(f"🐍 Mastering {topic} in Python 3.12!")\n    # Implement your logic here\n\nrun_demo()\n`;
  }
  if (lang === "javascript" || lang === "js" || lang === "nodejs" || lang === "jquery") {
    return `// ECMAScript 2024+ - ${topic}\nfunction runDemo() {\n  console.log("⚡ Mastering ${topic} in JavaScript!");\n  // Add your logic here\n}\n\nrunDemo();\n`;
  }
  if (lang.includes("ts") || lang === "typescript" || lang === "angular") {
    return `// TypeScript 5.5+ - ${topic}\ninterface Lesson {\n  topic: string;\n  status: "learning" | "mastered";\n}\n\nconst lesson: Lesson = { topic: "${topic}", status: "learning" };\nconsole.log("📘 TS 5.5:", lesson);\n`;
  }
  if (lang === "c") {
    return `// C23 Systems - ${topic}\n#include <stdio.h>\n\nint main(void) {\n    printf("🔵 Mastering ${topic} in C23!\\n");\n    return 0;\n}\n`;
  }
  if (lang === "cpp") {
    return `// C++23 - ${topic}\n#include <iostream>\n\nint main() {\n    std::cout << "🔴 Mastering ${topic} in Modern C++23!\\n";\n    return 0;\n}\n`;
  }
  if (lang === "csharp" || lang === "asp") {
    return `// C# 12 / .NET 8 - ${topic}\nusing System;\n\nclass Program {\n    static void Main() {\n        Console.WriteLine($"🟢 Mastering {topic} in C# 12!");\n    }\n}\n`;
  }
  if (lang === "rust") {
    return `// Rust 2024 - ${topic}\nfn main() {\n    println!("🦀 Mastering ${topic} in Rust 2024 Edition!");\n}\n`;
  }
  if (lang === "go") {
    return `// Go 1.22+ - ${topic}\npackage main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("🐹 Mastering ${topic} in Go 1.22!")\n}\n`;
  }
  if (lang === "java") {
    return `// Java 21 LTS - ${topic}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println("☕ Mastering ${topic} in Java 21!");\n    }\n}\n`;
  }
  if (lang === "php") {
    return `<?php\n// PHP 8.3+ - ${topic}\ndeclare(strict_types=1);\n\necho "🐘 Mastering ${topic} in PHP 8.3!" . PHP_EOL;\n?>\n`;
  }
  if (lang === "ruby") {
    return `# Ruby 3.3+ - ${topic}\ndef run_demo\n  puts "💎 Mastering ${topic} in Ruby 3.3 YJIT!"\nend\n\nrun_demo\n`;
  }
  if (lang === "swift") {
    return `// Swift 6 - ${topic}\nimport Foundation\n\nprint("🕊️ Mastering ${topic} in Swift 6!")\n`;
  }
  if (lang === "kotlin") {
    return `// Kotlin 2.0 - ${topic}\nfun main() {\n    println("🎯 Mastering ${topic} in Kotlin 2.0 K2!")\n}\n`;
  }
  if (lang === "dart" || lang === "flutter") {
    return `// Dart 3.4+ - ${topic}\nvoid main() {\n  print("🎯 Mastering ${topic} in Dart 3.4!");\n}\n`;
  }
  if (lang === "bash") {
    return `#!/usr/bin/env bash\n# Bash 5.2+ - ${topic}\nset -euo pipefail\n\necho "🐚 Running check for: ${topic}..."\n`;
  }
  if (lang === "r") {
    return `# R 4.4+ - ${topic}\ntopic <- "${topic}"\ncat(paste("📊 Mastering", topic, "in R 4.4!\\n"))\n`;
  }
  if (lang === "sql" || lang === "mysql" || lang === "postgresql") {
    return `-- SQL Relational Query - ${topic}\nSELECT id, name, created_at \nFROM records \nWHERE status = 'active' \nLIMIT 5;\n`;
  }
  if (lang === "mongodb") {
    return `// MongoDB 7.0+ - ${topic}\ndb.collection.find({ topic: "${topic}" }).limit(5);\n`;
  }
  if (lang === "redis") {
    return `// Redis 7.2+ - ${topic}\nSET "topic:${topic.toLowerCase().replace(/[^a-z0-9]/g, "_")}" "mastered" EX 3600\nGET "topic:${topic.toLowerCase().replace(/[^a-z0-9]/g, "_")}"\n`;
  }
  if (lang === "solidity") {
    return `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.25;\n\ncontract Demo {\n    string public topic = "${topic}";\n}\n`;
  }
  if (lang === "html" || lang === "nocss" || lang === "introhtmlcss") {
    return `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>${topic}</title>\n</head>\n<body>\n  <main>\n    <h1>${topic}</h1>\n    <p>Exploring modern semantic HTML5.</p>\n  </main>\n</body>\n</html>\n`;
  }
  if (lang === "css" || lang === "sass" || lang === "tailwind" || lang === "bootstrap") {
    return `/* Modern CSS - ${topic} */\n.lesson-container {\n  display: flex;\n  flex-direction: column;\n  padding: 1.5rem;\n  border-radius: 0.75rem;\n}\n`;
  }
  if (lang === "docker") {
    return `# Docker Engine 26+ - ${topic}\nFROM alpine:3.19\nLABEL topic="${topic}"\nCMD ["echo", "Running containerized ${topic}"]\n`;
  }
  if (lang === "kubernetes") {
    return `# Kubernetes 1.30+ - ${topic}\napiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: lesson-config\ndata:\n  topic: "${topic}"\n`;
  }
  if (lang === "git") {
    return `# Git 2.45+ - ${topic}\ngit status\ngit log --oneline -n 5\n`;
  }
  if (lang === "graphql") {
    return `# GraphQL - ${topic}\nquery GetTopicDetails {\n  topic(name: "${topic}") {\n    id\n    title\n    completed\n  }\n}\n`;
  }
  if (lang === "excel") {
    return `="Excel Modern: ${topic.replace(/"/g, '""')}"\n=XLOOKUP(A2, Products[ID], Products[Price], "Not Found")\n`;
  }
  if (lang === "xml") {
    return `<?xml version="1.0" encoding="UTF-8"?>\n<lesson>\n  <title>${topic}</title>\n  <status>Active</status>\n</lesson>\n`;
  }
  return `// ${course} - ${topic}\nconsole.log("Mastering ${topic} in ${course}!");\n`;
}

export interface TeacherTopicProfile {
  conceptName: string;
  challengeTask: string;
  challengeStarter: string;
  challengeHint: string;
  goldenRule: string;
}

export function getTeacherProfile(topic: string, course: string): TeacherTopicProfile {
  const spec = getLanguageSpec(course);
  return {
    conceptName: topic,
    challengeTask: `Write an idiomatic ${course} program demonstrating ${topic} according to ${spec.version} standards.`,
    challengeStarter: getStarterCode(course, topic),
    challengeHint: `Check syntax rules for ${spec.version}. ${spec.bestPractices[0] || "Remember to test edge cases."}`,
    goldenRule: spec.bestPractices[0] || "Write clean, readable, idiomatic code.",
  };
}