import type { CourseProfile } from "./types";

export const pythonProfile: CourseProfile = {
  "label": "Python",
  "icon": "🐍",
  "color": "#3572a5",
  "overview": "Master Python 3.12+ from absolute foundations to advanced metaprogramming, concurrency, memory internals, and real-world system architecture.",
  "goals": [
    "Master Python 3.12+ syntax, idioms (PEP 8), and dynamic object model",
    "Understand mutability, identity ('is') vs equality ('=='), and reference counting",
    "Write expressive comprehensions, generators, decorators, and context managers",
    "Build robust object-oriented systems with dunder methods and data classes",
    "Harness async/await concurrency, multiprocessing, and standard library mastery"
  ],
  "examples": [
    {
      "title": "Python Demonstration",
      "language": "python",
      "code": "// Python Code Demo\n"
    }
  ],
  "sections": [
    {
      "title": "1. Foundations & Foundations",
      "topics": [
        "Foundations",
        "Python versions and implementation",
        "Installation",
        "Interpreter",
        "REPL",
        "Scripts"
      ]
    },
    {
      "title": "2. .py files & Identifiers",
      "topics": [
        ".py files",
        "Execution model",
        "Syntax",
        "Indentation",
        "Comments",
        "Identifiers"
      ]
    },
    {
      "title": "3. Keywords & Unpacking",
      "topics": [
        "Keywords",
        "Literals",
        "Variables",
        "Assignment",
        "Multiple assignment",
        "Unpacking"
      ]
    },
    {
      "title": "4. Constants & id()",
      "topics": [
        "Constants",
        "conventions",
        "Dynamic typing",
        "Duck typing",
        "Object model",
        "id()"
      ]
    },
    {
      "title": "5. type() & complex",
      "topics": [
        "type()",
        "is vs ==",
        "Built-in types",
        "int",
        "float",
        "complex"
      ]
    },
    {
      "title": "6. bool & list",
      "topics": [
        "bool",
        "str",
        "bytes",
        "bytearray",
        "memoryview",
        "list"
      ]
    },
    {
      "title": "7. tuple & None",
      "topics": [
        "tuple",
        "range",
        "set",
        "frozenset",
        "dict",
        "None"
      ]
    },
    {
      "title": "8. Mutable vs immutable objects & Comparison",
      "topics": [
        "Mutable vs immutable objects",
        "Hashability",
        "Truth values",
        "Operators / expressions",
        "Arithmetic",
        "Comparison"
      ]
    },
    {
      "title": "9. Assignment & Membership",
      "topics": [
        "Assignment",
        "Augmented assignment",
        "Logical",
        "Bitwise",
        "Identity",
        "Membership"
      ]
    },
    {
      "title": "10. Operator precedence & if",
      "topics": [
        "Operator precedence",
        "Chained comparisons",
        "Conditional expressions",
        "Assignment expressions/walrus",
        "Control flow",
        "if"
      ]
    },
    {
      "title": "11. elif & Sequence patterns",
      "topics": [
        "elif",
        "else",
        "match",
        "case",
        "Guards",
        "Sequence patterns"
      ]
    },
    {
      "title": "12. Mapping patterns & range",
      "topics": [
        "Mapping patterns",
        "Class patterns",
        "Wildcards",
        "while",
        "for",
        "range"
      ]
    },
    {
      "title": "13. break & Defining functions",
      "topics": [
        "break",
        "continue",
        "pass",
        "else on loops",
        "Functions",
        "Defining functions"
      ]
    },
    {
      "title": "14. Calling functions & Default arguments",
      "topics": [
        "Calling functions",
        "Parameters",
        "Arguments",
        "Positional arguments",
        "Keyword arguments",
        "Default arguments"
      ]
    },
    {
      "title": "15. Positional-only parameters & Multiple returns",
      "topics": [
        "Positional-only parameters",
        "Keyword-only parameters",
        "*args",
        "**kwargs",
        "Return values",
        "Multiple returns"
      ]
    },
    {
      "title": "16. Scope & Closures",
      "topics": [
        "Scope",
        "LEGB",
        "global",
        "nonlocal",
        "Nested functions",
        "Closures"
      ]
    },
    {
      "title": "17. Lambda & Lists",
      "topics": [
        "Lambda",
        "Recursion",
        "Function annotations",
        "Callable objects",
        "Data structures",
        "Lists"
      ]
    },
    {
      "title": "18. List methods & Dictionary views",
      "topics": [
        "List methods",
        "Tuples",
        "Sets",
        "Frozensets",
        "Dictionaries",
        "Dictionary views"
      ]
    },
    {
      "title": "19. Nested structures & Dictionary comprehension",
      "topics": [
        "Nested structures",
        "Slicing",
        "Comprehensions",
        "List comprehension",
        "Set comprehension",
        "Dictionary comprehension"
      ]
    },
    {
      "title": "20. Generator expressions & Escape sequences",
      "topics": [
        "Generator expressions",
        "Strings",
        "Creation",
        "Indexing",
        "Slicing",
        "Escape sequences"
      ]
    },
    {
      "title": "21. Raw strings & Encoding",
      "topics": [
        "Raw strings",
        "Multiline strings",
        "Formatting",
        "f-strings",
        "Unicode",
        "Encoding"
      ]
    },
    {
      "title": "22. decoding & Runtime exceptions",
      "topics": [
        "decoding",
        "String methods",
        "Formatting specifications",
        "Exceptions",
        "Syntax errors",
        "Runtime exceptions"
      ]
    },
    {
      "title": "23. try & raise",
      "topics": [
        "try",
        "except",
        "Multiple exceptions",
        "else",
        "finally",
        "raise"
      ]
    },
    {
      "title": "24. Exception chaining & Modules",
      "topics": [
        "Exception chaining",
        "Custom exceptions",
        "Exception hierarchy",
        "ExceptionGroup",
        "except*",
        "Modules"
      ]
    },
    {
      "title": "25. packages & sys.path",
      "topics": [
        "packages",
        "import",
        "from",
        "Aliases",
        "Module search path",
        "sys.path"
      ]
    },
    {
      "title": "26. Packages & __main__",
      "topics": [
        "Packages",
        "__init__.py",
        "Relative imports",
        "Namespace packages",
        "__name__",
        "__main__"
      ]
    },
    {
      "title": "27. python -m & Binary files",
      "topics": [
        "python -m",
        "Package structure",
        "File Operations",
        "Input & Output Streams",
        "Text files",
        "Binary files"
      ]
    },
    {
      "title": "28. Open modes & Temporary files",
      "topics": [
        "Open modes",
        "Encodings",
        "with",
        "File objects",
        "pathlib",
        "Temporary files"
      ]
    },
    {
      "title": "29. Directories & Compression",
      "topics": [
        "Directories",
        "File metadata",
        "JSON",
        "CSV",
        "Pickle",
        "Compression"
      ]
    },
    {
      "title": "30. Archives & next()",
      "topics": [
        "Archives",
        "Iteration",
        "Iterable protocol",
        "Iterator protocol",
        "iter()",
        "next()"
      ]
    },
    {
      "title": "31. Generators & Lazy evaluation",
      "topics": [
        "Generators",
        "yield",
        "yield from",
        "Generator delegation",
        "Generator expressions",
        "Lazy evaluation"
      ]
    },
    {
      "title": "32. OOP & Methods",
      "topics": [
        "OOP",
        "Classes",
        "Objects",
        "Instances",
        "Attributes",
        "Methods"
      ]
    },
    {
      "title": "33. self & Instance variables",
      "topics": [
        "self",
        "Constructors",
        "__new__",
        "__init__",
        "Class variables",
        "Instance variables"
      ]
    },
    {
      "title": "34. Properties & MRO",
      "topics": [
        "Properties",
        "Getters",
        "setters",
        "Inheritance",
        "Multiple inheritance",
        "MRO"
      ]
    },
    {
      "title": "35. super() & Dataclasses",
      "topics": [
        "super()",
        "Abstract classes",
        "ABCs",
        "Polymorphism",
        "Composition",
        "Dataclasses"
      ]
    },
    {
      "title": "36. Enums & __repr__",
      "topics": [
        "Enums",
        "Named tuples",
        "Python data model",
        "Dunder methods",
        "__str__",
        "__repr__"
      ]
    },
    {
      "title": "37. __len__ & Rich comparisons",
      "topics": [
        "__len__",
        "__iter__",
        "__getitem__",
        "__setitem__",
        "__call__",
        "Rich comparisons"
      ]
    },
    {
      "title": "38. Arithmetic overloading & Decorators",
      "topics": [
        "Arithmetic overloading",
        "Context-manager protocol",
        "Descriptor protocol",
        "Attribute lookup",
        "Advanced Python",
        "Decorators"
      ]
    },
    {
      "title": "39. Class decorators & Introspection",
      "topics": [
        "Class decorators",
        "Closures",
        "Descriptors",
        "Metaclasses",
        "Dynamic class creation",
        "Introspection"
      ]
    },
    {
      "title": "40. Reflection & typing",
      "topics": [
        "Reflection",
        "inspect",
        "ast",
        "dis",
        "Type annotations",
        "typing"
      ]
    },
    {
      "title": "41. Generics & ParamSpec",
      "topics": [
        "Generics",
        "Protocols",
        "TypedDict",
        "Literal",
        "TypeVar",
        "ParamSpec"
      ]
    },
    {
      "title": "42. TypeGuard & RLocks",
      "topics": [
        "TypeGuard",
        "Static type checking",
        "Concurrency",
        "Threading",
        "Locks",
        "RLocks"
      ]
    },
    {
      "title": "43. Conditions & Processes",
      "topics": [
        "Conditions",
        "Events",
        "Semaphores",
        "Thread pools",
        "Multiprocessing",
        "Processes"
      ]
    },
    {
      "title": "44. Queues & Futures",
      "topics": [
        "Queues",
        "Shared memory",
        "Asyncio",
        "Coroutines",
        "Tasks",
        "Futures"
      ]
    },
    {
      "title": "45. Event loops & Bytecode",
      "topics": [
        "Event loops",
        "Async generators",
        "Async context managers",
        "Runtime / performance",
        "CPython",
        "Bytecode"
      ]
    },
    {
      "title": "46. Interpreter & Profiling",
      "topics": [
        "Interpreter",
        "Reference counting",
        "Garbage collection",
        "Memory allocation",
        "GIL/current threading model",
        "Profiling"
      ]
    },
    {
      "title": "47. Benchmarking & C API",
      "topics": [
        "Benchmarking",
        "timeit",
        "cProfile",
        "Optimization",
        "C extensions",
        "C API"
      ]
    },
    {
      "title": "48. Embedding/extending Python & virtualenv",
      "topics": [
        "Embedding/extending Python",
        "Ecosystem",
        "pip",
        "PyPI",
        "venv",
        "virtualenv"
      ]
    },
    {
      "title": "49. pyproject.toml & Dependency management",
      "topics": [
        "pyproject.toml",
        "Build systems",
        "Packaging",
        "Wheels",
        "Source distributions",
        "Dependency management"
      ]
    },
    {
      "title": "50. Publishing packages & Documentation",
      "topics": [
        "Publishing packages",
        "Testing",
        "unittest",
        "pytest",
        "Mocking",
        "Documentation"
      ]
    },
    {
      "title": "51. Logging & PEPs",
      "topics": [
        "Logging",
        "Debugging",
        "Standard library",
        "Deprecations",
        "PEPs"
      ]
    }
  ]
};
