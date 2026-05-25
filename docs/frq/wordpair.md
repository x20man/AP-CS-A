---
title: "WordPair — FRQ Anatomy Demo"
---

# WordPair · FRQ Anatomy Demo

*Adapted from the 2019 AP Computer Science A free-response question 1
("WordPair"). This is the **class design** archetype — you're given a
specification in prose and asked to write a class that matches it.*

---

## The legend (color key)

<div class="frq-legend">
  <span><span class="swatch anno-sig"></span>Method signature</span>
  <span><span class="swatch anno-pre"></span>Precondition</span>
  <span><span class="swatch anno-post"></span>Postcondition / what the method does</span>
  <span><span class="swatch anno-return"></span>Return value</span>
  <span><span class="swatch anno-constr"></span>Constraint / edge case</span>
</div>

Hover over any highlighted phrase to see what role it plays.

---

## The problem (annotated)

<div class="frq-prompt">
  <h2>WordPair — Part (a)</h2>

  <p>The <code>WordPair</code> class represents a pair of strings.
  Implement the constructor and accessor methods so that the class
  behaves as described below.</p>

  <p>The <span class="anno-sig" data-tip="Method signature — read every parameter type and the return type before you write anything.">constructor <code>WordPair(String first, String second)</code></span>
  takes two strings and
  <span class="anno-post" data-tip="Postcondition — what the method must DO. After the constructor runs, calls to getFirst() must return first, and getSecond() must return second.">stores them so that <code>getFirst()</code> returns <code>first</code> and <code>getSecond()</code> returns <code>second</code></span>.</p>

  <p>The <span class="anno-sig" data-tip="Method signature — note the return type is String, so you must return a String reference.">method <code>getFirst()</code></span>
  <span class="anno-return" data-tip="Return value — returns the string passed to the constructor as the first parameter.">returns the first string of the pair</span>.</p>

  <p>The <span class="anno-sig" data-tip="Method signature — note the return type is String.">method <code>getSecond()</code></span>
  <span class="anno-return" data-tip="Return value — returns the string passed to the constructor as the second parameter.">returns the second string of the pair</span>.</p>

  <p><span class="anno-pre" data-tip="Precondition — what the GRADER guarantees about the inputs. You do NOT need to handle these cases, but reading them tells you what you can rely on.">You may assume both parameters are non-null strings (the grader will never pass null).</span></p>

  <p><span class="anno-constr" data-tip="Constraint — must hold for full credit. Watch for these in the rubric.">Your two private fields must store the exact references that were passed in — do NOT make copies, and do NOT modify them.</span></p>
</div>

---

## Step 1 · Read it again. Then write your plan in plain English.

Before you touch Java, write 3-5 bullet points in English explaining
what your class needs to look like. This is the single biggest skill
upgrade for FRQs: planning in your native language *before* fighting
syntax.

<div class="frq-step">
  <h3>Your pseudocode</h3>
  <textarea id="frq-pseudocode" class="frq-textarea" placeholder="Example:
- The class will have two private String fields, one for each word.
- The constructor takes two parameters and stores them in the fields.
- getFirst() returns the first field.
- getSecond() returns the second field."></textarea>
  <div class="frq-progress" id="frq-pseudocode-progress">0 / 50 characters</div>
</div>

## Step 2 · Now write the Java.

The Java textarea unlocks once your pseudocode reaches 50 characters.
Take your bullet points and translate them line-by-line.

<div class="frq-step">
  <h3>Your Java solution</h3>
  <div id="frq-java-lock" class="frq-locked">
    <textarea id="frq-java" class="frq-textarea" placeholder="public class WordPair {
    // your code here
}"></textarea>
  </div>
  <button id="frq-reveal-btn" class="frq-reveal-btn" disabled>Reveal sample solution</button>
</div>

---

<div id="frq-solution" class="frq-step" hidden>
  <h3>Sample solution</h3>

```java
public class WordPair {
    private String firstWord;
    private String secondWord;

    public WordPair(String first, String second) {
        firstWord = first;
        secondWord = second;
    }

    public String getFirst() {
        return firstWord;
    }

    public String getSecond() {
        return secondWord;
    }
}
```

  <p><strong>Notice:</strong></p>
  <ul>
    <li>The two private fields are named <em>differently</em> from the
        constructor's parameters (<code>firstWord</code> vs.
        <code>first</code>). That avoids the need for <code>this.</code>
        prefixes. Either style works for full credit — but mixing them up
        loses points.</li>
    <li>The constructor body is intentionally tiny. Class-design FRQs
        reward simplicity. Don't add validation, don't add toString(),
        don't add anything the spec didn't ask for.</li>
    <li>The accessors are one-liners. Don't trim, don't lowercase, don't
        defensive-copy — the spec told you to return the same strings the
        constructor received.</li>
  </ul>
</div>

---

## Step 3 · Self-grade with the rubric

Go through each rubric item and check the ones your solution satisfies.
This is exactly what AP graders do. Doing it yourself trains the
metacognitive skill that catches partial-credit slips on the real exam.

<div class="frq-rubric" id="frq-rubric">
  <h3>Rubric — 9 points</h3>
  <ul>
    <li>
      <input type="checkbox" data-pts="1">
      <span>Class is declared <code>public class WordPair</code> with the right name and access modifier.</span>
      <span class="pts">+1</span>
    </li>
    <li>
      <input type="checkbox" data-pts="1">
      <span>Class declares two instance fields, one per word, with type <code>String</code>.</span>
      <span class="pts">+1</span>
    </li>
    <li>
      <input type="checkbox" data-pts="1">
      <span>Both instance fields are <code>private</code>.</span>
      <span class="pts">+1</span>
    </li>
    <li>
      <input type="checkbox" data-pts="2">
      <span>Constructor has signature <code>public WordPair(String first, String second)</code> with matching parameter list (types and order).</span>
      <span class="pts">+2</span>
    </li>
    <li>
      <input type="checkbox" data-pts="1">
      <span>Constructor body assigns BOTH parameters to the corresponding fields (no copies, no transformations).</span>
      <span class="pts">+1</span>
    </li>
    <li>
      <input type="checkbox" data-pts="1">
      <span><code>getFirst()</code> is declared <code>public String getFirst()</code> and returns the first-word field.</span>
      <span class="pts">+1</span>
    </li>
    <li>
      <input type="checkbox" data-pts="1">
      <span><code>getSecond()</code> is declared <code>public String getSecond()</code> and returns the second-word field.</span>
      <span class="pts">+1</span>
    </li>
    <li>
      <input type="checkbox" data-pts="1">
      <span>Code compiles. No stray semicolons inside the class body, all braces balanced.</span>
      <span class="pts">+1</span>
    </li>
  </ul>
</div>

---

## Common mistakes on this FRQ

!!! warning "Using <code>String first</code> as a field name AND as a parameter"
    If your field is also named `first`, you must write `this.first = first;`
    in the constructor — otherwise both sides of the assignment refer to the
    parameter and the field is never set. Graders see this often. Easier
    to avoid by naming fields differently.

!!! warning "Defensive copying"
    `firstWord = new String(first);` is overthinking. Strings are immutable
    — there's no defensive reason to copy them, and the spec says return
    the original. Adding `new String(...)` loses you the "store the exact
    references" constraint point.

!!! warning "Adding methods the spec didn't ask for"
    Don't add `toString()`, `equals()`, `setFirst()`, etc. They take time
    away from Parts (b)-(d), where the harder points are. AP graders only
    grade what the spec asked for.

!!! warning "Mixing field/parameter names with <code>this.</code> half the time"
    If you start using `this.firstWord = firstWord;`, use it consistently
    everywhere. Switching mid-solution between bare-field and `this.`-field
    references is how off-by-one bugs sneak in on harder FRQs.

---

## What's next

This is the only fully-annotated FRQ on the site so far. In Phase 1B I'll
add:

- The **Pattern Library** (the 6 recurring FRQ shapes) with WordPair as
  the canonical Class Design example
- **Spot-the-Bug gallery** — 5-10 broken WordPair-style snippets
- **Pseudocode-first** practice on parts (b) and (c) of WordPair
  (counting matching pairs in an ArrayList)

For now: go solve [Unit 1 practice](../unit-01-primitives.md) and the
WordPair demo above. The annotation + pseudocode + rubric pattern is what
every future FRQ page will follow.
