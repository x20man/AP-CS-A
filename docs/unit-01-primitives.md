# Unit 1 · Primitive Types

> *In Java, every value has a type, and every type has rules. This unit is
> about the simplest types — the ones built into the language — and the
> rules that govern how they store, combine, and convert.*

## Learning objectives

By the end of this unit you should be able to:

- [ ] Distinguish a **primitive type** (`int`, `double`, `boolean`) from a
      **reference type** (`String`)
- [ ] Declare and initialize variables with the right type for the data
- [ ] Use **arithmetic operators** (`+ - * / %`) correctly, including
      **integer division** and **modulo**
- [ ] Use **compound assignment operators** (`+= -= *= /= %=`)
- [ ] **Cast** between `int` and `double` and predict the result
- [ ] Recognize when **integer overflow** can occur and what happens

## 1.1 · Why Java?

Java is *statically typed* (the compiler checks types before the program
runs) and *object-oriented* (programs are built from classes that bundle
state and behavior). Both properties matter for the AP exam:

- **Static typing** means the type of every variable is fixed at
  declaration. An `int` can never hold a `String`. The compiler catches
  most type errors *before* you ever run the code.
- **Object-oriented** means most of what you write is *classes* (templates
  for objects) and *objects* (instances of those classes). Even when you
  type `String name = "Ada";`, `name` is a reference to a `String` object.

This unit is the only one where you can mostly ignore objects. We're
focusing on the simple values that *go inside* objects later.

## 1.2 · Primitive types

Java has eight primitive types in total. The AP CS A exam uses **only
three**:

| Type      | Stores                              | Example literal | Size       |
|-----------|-------------------------------------|-----------------|------------|
| `int`     | whole numbers                       | `42`, `-7`, `0` | 32 bits    |
| `double`  | numbers with a decimal part         | `3.14`, `-0.5`  | 64 bits    |
| `boolean` | truth values                        | `true`, `false` | 1 bit-ish  |

`String` is *not* a primitive — it's a reference type — but it appears
constantly, so we'll touch on it here.

### Declaring and initializing

```java
int score = 87;
double pi = 3.14159;
boolean isPassing = true;
String name = "Ada";
```

Three rules to memorize:

1. **Declaration** = `type name;`. **Initialization** = `name = value;`.
   Most lines do both at once.
2. The compiler enforces the type forever. After `int score = 87;`, the
   statement `score = "ninety";` is a **compile error**.
3. Local variables must be initialized before you use them. The compiler
   refuses to let you read an uninitialized value.

### Open in Replit

<a class="replit-btn" href="https://replit.com/new/java" target="_blank" rel="noopener">Open a blank Java workspace</a>

## 1.3 · Expressions and assignment

An **expression** evaluates to a value. An **assignment statement** stores
that value in a variable.

```java
int a = 5;
int b = 3;
int sum     = a + b;   // sum     = 8
int product = a * b;   // product = 15
int quot    = a / b;   // quot    = 1   <- integer division!
int rem     = a % b;   // rem     = 2   <- modulo
```

### Integer division is the #1 gotcha

When **both operands are `int`**, division **drops the remainder**:

```java
int wholeYears = 53 / 12;    // 4, not 4.41666...
double fraction = 53 / 12;   // STILL 4.0 — the division happens first!
double right    = 53.0 / 12; // 4.41666... — at least one operand is double
```

The rule: the *types of the operands* determine the type of the result,
*before* assignment. `53 / 12` is `int / int → int`. Assigning the result
to a `double` happens *after* the truncation.

### Modulo (`%`) — the underused operator

`a % b` gives the **remainder** of `a / b`. Two uses come up constantly:

- **Even / odd check**: `n % 2 == 0` means `n` is even
- **Wrap-around**: `(index + 1) % size` cycles through 0, 1, ..., size-1

```java
int hour24 = 17;
int hour12 = hour24 % 12;        // 5
boolean odd = (hour24 % 2 == 1); // true
```

## 1.4 · Compound assignment operators

These five operators are syntactic sugar for `x = x OP value`:

| Operator | Means              |
|----------|--------------------|
| `x += 5` | `x = x + 5`        |
| `x -= 5` | `x = x - 5`        |
| `x *= 5` | `x = x * 5`        |
| `x /= 5` | `x = x / 5`        |
| `x %= 5` | `x = x % 5`        |

And two special-case shortcuts:

| Operator | Means              |
|----------|--------------------|
| `x++`    | `x = x + 1`        |
| `x--`    | `x = x - 1`        |

## 1.5 · Casting and overflow

A **cast** forces a value from one type to another, written `(type) value`.

```java
double d = 3.9;
int    i = (int) d;       // 3 — cast to int TRUNCATES, never rounds
int    a = 7;
double b = (double) a;    // 7.0 — int → double is always exact
double c = a / 2;         // 3.0 — int division FIRST, then assigned
double e = (double) a / 2;// 3.5 — cast forces double division
```

### Two casting rules to memorize

1. **`int` → `double` is free and exact.** Java does it automatically when
   you assign or pass an `int` where a `double` is expected.
2. **`double` → `int` requires an explicit cast and *truncates* (rounds
   toward zero).** `(int) 3.9 == 3`, and `(int) -3.9 == -3`. Java will
   refuse to compile an implicit narrowing.

### Integer overflow

`int` in Java holds values from `-2,147,483,648` to `+2,147,483,647`.
Going past either end wraps around silently — no exception, no warning.

This is most common when you multiply two large `int`s:

<a class="replit-btn" href="https://replit.com/new/java" target="_blank" rel="noopener">Try this in Replit</a>

```java
int million = 1_000_000;
int product = million * million;   // overflow → -727,379,968
long safe   = (long) million * million; // 1,000,000,000,000 — fits in long
```

### Step through it visually

The next walkthrough takes the overflow example apart step by step.

<div class="walkthrough"
     data-id="int-overflow"
     data-title="Why million × million is negative"
     data-code="int million = 1_000_000;
int product = million * million;
System.out.println(product);"
     data-steps='[
       {"highlight":[1],"title":"Step 1 — Declare million","text":"<code>million</code> holds 1,000,000. That fits comfortably in an <code>int</code> (max ~2.1 billion)."},
       {"highlight":[2],"title":"Step 2 — Multiply (mentally)","text":"1,000,000 × 1,000,000 = 1,000,000,000,000 (a trillion). But an <code>int</code> holds at most ~2.1 billion. We are about to overflow."},
       {"highlight":[2],"title":"Step 3 — Java does NOT widen automatically","text":"Both operands are <code>int</code>, so the multiplication happens in <code>int</code> arithmetic. Java does not silently switch to <code>long</code> because <em>the result type</em> is <code>int</code>."},
       {"highlight":[2],"title":"Step 4 — Bits wrap around","text":"The true 64-bit result is 1,000,000,000,000. Only the bottom 32 bits are kept — and those bits, interpreted as a signed two&#39;s-complement integer, equal <strong>-727,379,968</strong>."},
       {"highlight":[3],"title":"Step 5 — Print the broken value","text":"<code>System.out.println(product)</code> prints -727,379,968. No error, no warning — just a wrong answer. This is what makes overflow dangerous."},
       {"highlight":[1,2],"title":"Step 6 — The fix","text":"Cast <em>one</em> operand to <code>long</code> <em>before</em> the multiply: <code>(long) million * million</code>. Now the multiplication happens in <code>long</code> arithmetic (64 bits) and gives the right answer, 1,000,000,000,000."}
     ]'></div>

### See variables change line-by-line

Below is the same code in [Python Tutor](https://pythontutor.com)'s Java
visualizer. Click **Forward** to step through; watch the value of
`product` in the right-hand panel.

<iframe class="pytutor-embed"
        src="https://pythontutor.com/iframe-embed.html#code=public%20class%20Demo%20%7B%0A%20%20%20%20public%20static%20void%20main%28String%5B%5D%20args%29%20%7B%0A%20%20%20%20%20%20%20%20int%20million%20%3D%201000000%3B%0A%20%20%20%20%20%20%20%20int%20product%20%3D%20million%20*%20million%3B%0A%20%20%20%20%20%20%20%20long%20safe%20%20%20%20%3D%20%28long%29%20million%20*%20million%3B%0A%20%20%20%20%20%20%20%20System.out.println%28product%29%3B%0A%20%20%20%20%20%20%20%20System.out.println%28safe%29%3B%0A%20%20%20%20%7D%0A%7D&codeDivHeight=400&codeDivWidth=350&cumulative=false&curInstr=0&heapPrimitives=nevernest&origin=opt-frontend.js&py=java&rawInputLstJSON=%5B%5D&textReferences=false"
        title="Python Tutor — integer overflow trace"></iframe>

<div class="pytutor-caption">Step through with the Forward button. Watch <code>product</code> become negative.</div>

## Practice problems

??? practice "Problem 1 — Integer vs double division"

    What does this code print?

    ```java
    int    a = 7;
    int    b = 2;
    double r = a / b + 0.5;
    System.out.println(r);
    ```

    **Solution**

    `3.5`. Both `a` and `b` are `int`, so `a / b` is integer division → `3`.
    Then `3 + 0.5` promotes to `double` → `3.5`. The cast to `double` only
    happens at the `+ 0.5` step, by which time the truncation is already
    done.

??? practice "Problem 2 — Casting precedence"

    Without running it, what does this print?

    ```java
    double d = 3.7;
    int n = (int) d * 2;
    System.out.println(n);
    ```

    **Solution**

    `6`. The cast `(int) d` binds tightly to `d`, giving `3`. Then `3 * 2 = 6`.
    A common mistake is to think the cast applies to `d * 2 = 7.4 → 7`.
    To force that interpretation you would need `(int) (d * 2)`.

??? practice "Problem 3 — Modulo for digit extraction"

    Write a one-line expression using `%` and `/` that extracts the
    **tens digit** of a positive int `n`. For example, if `n = 4297` the
    expression should evaluate to `9`.

    **Solution**

    `(n / 10) % 10`. Divide by 10 to drop the ones digit, then `% 10`
    keeps only the last digit of what remains.

??? practice "Problem 4 — Spot the overflow"

    Will this line overflow? If yes, suggest the smallest fix.

    ```java
    int days = 365;
    int seconds = days * 24 * 60 * 60;
    ```

    **Solution**

    No — `365 * 86_400 = 31_536_000`, well under the `int` max (~2.1 billion).
    But the *closely-related* line `int ms = days * 24 * 60 * 60 * 1000;`
    would overflow. Fix: declare `seconds` as `long`, or cast one operand
    to `long`: `long ms = (long) days * 24 * 60 * 60 * 1000;`

??? practice "Problem 5 — Compound assignment trace"

    What is `x` at the end?

    ```java
    int x = 10;
    x += 5;
    x *= 2;
    x %= 7;
    ```

    **Solution**

    `x = 10` → `x = 15` (`+= 5`) → `x = 30` (`*= 2`) → `x = 2` (`%= 7`,
    since 30 / 7 = 4 remainder 2). Answer: **2**.

## Vocabulary flashcards

Tap each card to flip.

<div class="flashcard-deck"
     data-id="unit01-vocab"
     data-cards='[
       {"front":"<code>int</code>","back":"32-bit signed integer primitive. Range about -2.1 billion to +2.1 billion."},
       {"front":"<code>double</code>","back":"64-bit floating-point primitive. Holds decimal numbers."},
       {"front":"<code>boolean</code>","back":"Primitive holding <code>true</code> or <code>false</code>."},
       {"front":"<code>String</code>","back":"Reference type for text. NOT a primitive. Always uses double quotes."},
       {"front":"Static typing","back":"The type of every variable is fixed at declaration; the compiler checks types before the program runs."},
       {"front":"Primitive type","back":"A built-in type whose value is stored directly. Java&#39;s 3 AP-exam primitives: int, double, boolean."},
       {"front":"Reference type","back":"A type whose variables hold a pointer to an object. <code>String</code> is the most common one."},
       {"front":"Literal","back":"A fixed value written directly in code. <code>42</code>, <code>3.14</code>, <code>true</code>, <code>\"hi\"</code> are literals."},
       {"front":"Integer division","back":"<code>int / int</code> in Java. Drops the remainder. <code>7 / 2 == 3</code>."},
       {"front":"Modulo (<code>%</code>)","back":"The remainder of integer division. <code>7 % 2 == 1</code>."},
       {"front":"Cast","back":"<code>(type) value</code> — forces a value to a different type. <code>(int) 3.9 == 3</code>."},
       {"front":"Widening conversion","back":"<code>int → double</code>. Happens automatically; never loses information."},
       {"front":"Narrowing conversion","back":"<code>double → int</code>. Requires an explicit cast. Truncates toward zero."},
       {"front":"Overflow","back":"When an <code>int</code> computation exceeds ±2.1 billion, the bits wrap silently. No exception. Use <code>long</code> to be safe."},
       {"front":"Compound assignment","back":"<code>+=  -=  *=  /=  %=</code> — shorthand for <code>x = x OP value</code>."}
     ]'></div>

## End-of-unit quiz

<div class="mc-quiz"
     data-id="unit01-quiz"
     data-questions='[
       {"q":"Which of the following is NOT a primitive type in AP CS A?","options":["int","double","boolean","String"],"answer":3,"explain":"<code>String</code> is a reference type — it holds a reference to a <code>String</code> object on the heap. The three AP CS A primitives are int, double, boolean."},
       {"q":"What is the value of <code>13 / 5</code> in Java?","options":["2.6","2","3","2.5"],"answer":1,"explain":"Both operands are int, so this is integer division. 13 / 5 = 2 remainder 3, and Java keeps only the quotient."},
       {"q":"What is the value of <code>13 / 5.0</code> in Java?","options":["2","2.6","3","Error"],"answer":1,"explain":"One operand is a double, so the result is a double. 13 / 5.0 = 2.6."},
       {"q":"What is the value of <code>17 % 4</code>?","options":["4","1","13","4.25"],"answer":1,"explain":"17 / 4 = 4 remainder 1. The modulo operator returns the remainder."},
       {"q":"After <code>int x = 7; x += 3 * 2;</code> what is x?","options":["13","20","26","17"],"answer":0,"explain":"<code>3 * 2</code> evaluates first (operator precedence), giving 6. Then <code>x += 6</code> makes x = 7 + 6 = 13."},
       {"q":"What does <code>(int) -3.7</code> evaluate to?","options":["-3","-4","3","4"],"answer":0,"explain":"Casting double to int TRUNCATES toward zero — not toward negative infinity. So -3.7 becomes -3, not -4."},
       {"q":"Which line causes integer overflow (assuming all variables are <code>int</code>)?","options":["<code>x = 2_000_000_000;</code>","<code>x = 2_000_000_000 + 1;</code>","<code>x = 2_000_000_000 * 2;</code>","<code>x = 2_000_000_000 / 2;</code>"],"answer":2,"explain":"2 billion × 2 = 4 billion, which exceeds the int max (~2.1 billion). The other operations stay within range."},
       {"q":"Which expression correctly computes the average of <code>int a</code> and <code>int b</code> as a double?","options":["<code>(a + b) / 2</code>","<code>(double)(a + b) / 2</code>","<code>(double) a + b / 2</code>","<code>(double) (a / 2 + b / 2)</code>"],"answer":1,"explain":"Cast the sum to double FIRST, then divide. Option C casts only <code>a</code> and lets <code>b / 2</code> still be integer division. Option D loses precision via two int divisions before adding."},
       {"q":"What does <code>boolean ready = !(5 > 3 && 2 == 2);</code> set <code>ready</code> to?","options":["true","false","Compile error","null"],"answer":1,"explain":"<code>5 > 3</code> is true. <code>2 == 2</code> is true. true && true is true. NOT true is false. So <code>ready</code> is false."},
       {"q":"Which of these is a valid Java <code>int</code> literal?","options":["<code>1,000,000</code>","<code>1_000_000</code>","<code>1.0e6</code>","<code>\"1000000\"</code>"],"answer":1,"explain":"Java accepts underscores as digit separators in numeric literals for readability. Commas are syntax errors. <code>1.0e6</code> is a double. The quoted version is a String."}
     ]'></div>

## Common mistakes

!!! warning "Integer division masquerading as a double"

    `double half = 1 / 2;` does **not** give you `0.5`. It gives you `0.0`,
    because the right-hand side is computed as `int / int = 0` *before* the
    assignment converts it to a double. Use `1.0 / 2` or `(double) 1 / 2`.

!!! warning "Cast binds tightly"

    `(int) x + y` casts `x` only. To cast the sum, you need parentheses:
    `(int) (x + y)`.

!!! warning "Overflow is silent"

    Java does **not** throw an exception when an `int` overflows. The bits
    wrap and you get a garbage value. If you're multiplying two large
    numbers and the result could exceed 2 billion, use `long` or cast one
    operand to `long` *before* the multiply.

!!! warning "Comparing doubles for equality"

    Never write `if (d == 0.5)` for a `double` — floating-point arithmetic
    is approximate, so you can get values like `0.4999999999...`. Instead
    check `Math.abs(d - 0.5) < 1e-9` (a small tolerance). The AP exam
    rarely tests this directly, but real Java code lives and dies by it.

## Where to next

- **[Unit 2 · Using Objects](unit-02-objects.md)** — moving from primitives
  to reference types: how `String` actually works, what `new` does, and
  why methods are called on objects with the `.` operator.
- **[FRQ Practice — WordPair](frq/wordpair.md)** — see how the FRQ
  Anatomy tool works on a real exam question (you can come back to this
  after Unit 5, but it's worth peeking now).
