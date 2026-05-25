---
title: "FRQ Pattern Library"
---

# The 6 FRQ archetypes

After looking at every released AP CS A free-response question from the
last 15 years, **almost all of them are one of six shapes**. Once you
recognize the shape on first read, half the panic of "what do I write?"
disappears — you already know the structural moves.

The six patterns:

| # | Pattern | Typical FRQ position | Skills tested |
|---|---|---|---|
| 1 | [Method-on-a-Class](#1-method-on-a-class) | Q1 part (a) | Read a partial class, write 1–2 methods that use the given fields |
| 2 | [Class Design](#2-class-design) | Q2 (sometimes Q1) | Write a *whole* class from a spec — constructor, fields, methods |
| 3 | [Array Traversal](#3-array-traversal) | Q3 part (a/b) | 1D array — find, count, transform |
| 4 | [ArrayList Management](#4-arraylist-management) | Q3 part (b/c) | Add, remove, traverse `ArrayList` — especially remove-while-iterating |
| 5 | [2D Grid](#5-2d-grid) | Q4 part (a/b) | Row × column traversal, adjacent-cell counting, sub-grid searches |
| 6 | [Inheritance & Polymorphism](#6-inheritance-polymorphism) | Q4 (alternate years) | `extends`, `super`, `@Override`, method dispatch |

Read each pattern below before you tackle any FRQ blind. The "recipe"
sections give you a starting skeleton — you'll customize the names but
the *structure* almost always works.

---

## 1 · Method-on-a-Class

**You're given:** a partial class — fields are declared, maybe a constructor
exists. The spec asks you to **write one or two methods** that use those
fields. The class is otherwise yours to read; don't add things the spec
didn't ask for.

**Recipe**

```java
public RETURN_TYPE methodName(PARAM_TYPE p1, PARAM_TYPE p2) {
    // Step 1: declare any local variables you'll need (counters, accumulators)
    int count = 0;

    // Step 2: do the work — usually a loop over a field that's a collection
    for (Element e : someExistingField) {
        if (condition involving e and parameters) {
            count++;
            // or: modify e, or: build up a result
        }
    }

    // Step 3: return the answer
    return count;
}
```

**What graders look for**
- Method header *exactly* matches the spec — same return type, same name, same
  parameter order
- You use the existing fields (don't redeclare them)
- You handle the empty case correctly (a method on a class with 0 items
  shouldn't blow up)

**Worked example (TBD)** — *teacher's voice goes here.*

**Practice FRQs of this shape**
- WordPair Part (b): `WordPairList.numMatches()` — count matching pairs.
- 2017 Q1: `Phrase.findFirstString()` — first match in a list.

---

## 2 · Class Design

**You're given:** a prose specification of a class — name, fields, methods.
**You write the whole class** from scratch, including:

- The class declaration
- All instance fields (correctly typed, correctly private)
- The constructor(s)
- Each method described in the spec

**Recipe**

```java
public class ClassName {
    private TYPE_A field1;
    private TYPE_B field2;

    public ClassName(TYPE_A p1, TYPE_B p2) {
        field1 = p1;
        field2 = p2;
    }

    public TYPE_A getField1() {
        return field1;
    }

    public TYPE_B getField2() {
        return field2;
    }

    // Other methods the spec asks for
}
```

**What graders look for**
- `private` on every field (visibility matters for the rubric)
- Constructor takes the right parameters in the right order with the right
  types
- Accessors return the field as-is — don't trim, lowercase, or copy unless
  the spec asked

**Worked example: WordPair** — see [the WordPair FRQ Anatomy](wordpair.md).

**Practice FRQs of this shape**
- 2019 Q1: WordPair (the canonical example)
- 2015 Q1: Goody (class with one method that mutates)
- 2007 Q1: Horse (class design with toString())

---

## 3 · Array Traversal

**You're given:** an `int[]` or `String[]` and asked to **find**, **count**,
**transform**, or **summarize** something across all elements.

**Recipe**

```java
public RETURN_TYPE traverseArray(int[] arr) {
    int count = 0;             // accumulator
    int bestIndex = -1;        // tracker (if finding "the best one")

    for (int i = 0; i < arr.length; i++) {
        if (matches(arr[i])) {
            count++;
            if (bestIndex == -1 || arr[i] > arr[bestIndex]) {
                bestIndex = i;
            }
        }
    }

    return count; // or bestIndex, or a new array, etc.
}
```

**Three sub-shapes that come up constantly:**

| Sub-shape | Pattern |
|---|---|
| **Count** | `int count = 0; for (...) if (...) count++; return count;` |
| **Find** | `for (...) if (matches) return i;` (or return -1 after loop) |
| **Transform** | Build a new array; index into both with same `i` |

**What graders look for**
- Correct loop bounds (`< arr.length`, not `<=`)
- Returning the right value when nothing matches (often `-1` for index, `0`
  for count)
- Not modifying the input array unless asked

**Worked example (TBD)** — *teacher's voice goes here.*

---

## 4 · ArrayList Management

**You're given:** an `ArrayList<T>` and asked to add, remove, or traverse it.
This pattern has **the trickiest bug in AP CS A**: removing elements while
iterating with a `for` loop.

**The classic bug**

```java
// WRONG — skips elements after every removal
for (int i = 0; i < list.size(); i++) {
    if (shouldRemove(list.get(i))) {
        list.remove(i);  // now everything shifts down, but i still ++
    }
}
```

**Recipe — iterate backwards**

```java
for (int i = list.size() - 1; i >= 0; i--) {
    if (shouldRemove(list.get(i))) {
        list.remove(i);
    }
}
```

Going backwards means a removal doesn't shift anything you still need
to visit.

**Alternative — manual index control**

```java
int i = 0;
while (i < list.size()) {
    if (shouldRemove(list.get(i))) {
        list.remove(i);
        // do NOT increment i — the next element just slid into position i
    } else {
        i++;
    }
}
```

**What graders look for**
- Loop pattern correctly handles deletions (no skipped elements)
- Right ArrayList API: `list.size()`, `list.get(i)`, `list.add(...)`,
  `list.remove(i)`, `list.set(i, value)`

**Practice FRQs of this shape**
- 2018 Q3: `Delimiters.getDelimitersList()`
- 2014 Q1: `HiddenWord.getHint()` (related — index-based traversal)

---

## 5 · 2D Grid

**You're given:** an `int[][]` or `String[][]`. Tasks involve **traversing
rows × columns**, **counting adjacent cells** (especially on a board-like
problem), or **searching a sub-grid**.

**Recipe — full traversal**

```java
for (int row = 0; row < grid.length; row++) {
    for (int col = 0; col < grid[row].length; col++) {
        // use grid[row][col]
    }
}
```

**Recipe — neighbor counting (the 8 cells around `(r, c)`)**

```java
int count = 0;
for (int dr = -1; dr <= 1; dr++) {
    for (int dc = -1; dc <= 1; dc++) {
        if (dr == 0 && dc == 0) continue;       // skip the cell itself
        int nr = r + dr, nc = c + dc;
        if (nr < 0 || nr >= grid.length) continue;       // out of bounds
        if (nc < 0 || nc >= grid[nr].length) continue;
        if (matches(grid[nr][nc])) count++;
    }
}
```

**What graders trip students on**
- `grid.length` gives **rows**; `grid[r].length` gives **cols of row r**
- Off-by-one when checking borders
- Indexing as `grid[row][col]`, not `grid[col][row]`

**Worked example (TBD)** — *teacher's voice goes here.*

---

## 6 · Inheritance & Polymorphism

**You're given:** a base class and a partial subclass. You **extend the
subclass** with new behavior, override an inherited method, or write a
method that uses polymorphism.

**Recipe — overriding correctly**

```java
public class Child extends Parent {

    @Override
    public RETURN_TYPE methodName(PARAM_TYPE p) {
        // Common move: call super, then add to the result
        RETURN_TYPE baseResult = super.methodName(p);
        // ... modify or extend baseResult ...
        return baseResult;
    }
}
```

**Three moves that show up on every inheritance FRQ:**

| Move | Code | When to use |
|---|---|---|
| **Override** | `@Override public T method() { ... }` | Spec says "the subclass should do X instead" |
| **Extend via super** | `super.method();` then more code | Spec says "in addition to what the parent does, also Y" |
| **Constructor chaining** | `super(p1, p2);` as first line of constructor | Subclass needs to initialize parent's fields |

**What graders trip students on**
- Forgetting `@Override` (small penalty)
- Calling `this.method()` instead of `super.method()` and causing infinite
  recursion
- Misunderstanding dynamic dispatch: `Parent x = new Child();
  x.method()` calls Child's version, not Parent's

**Practice FRQs of this shape**
- 2018 Q2: `StepTracker` (inherits Tracker)
- 2008 Q3: `Theatre.WaitingArea` (uses inherited methods)

---

## How to use this page

When you sit down to do an FRQ:

1. **Read the spec once** — what *type* of problem is this?
2. **Look it up in the table at the top** — find the matching pattern
3. **Copy the recipe** mentally — the skeleton already works
4. **Customize names and conditions** for the specific problem
5. Only *then* worry about the details

This sequence — *recognize → recipe → customize → details* — is what
expert FRQ solvers do automatically. Practicing the pattern library makes
it explicit.
