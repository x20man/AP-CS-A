---
title: "WordPair — FRQ Anatomy Demo"
---

# WordPair · FRQ Anatomy Demo

*Adapted from the 2019 AP Computer Science A free-response question 1
("WordPair"). This is the **class design** archetype — you're given a
specification in prose and asked to write a class that matches it.*

!!! info "Pattern: Class Design"
    This FRQ is the canonical **Class Design** archetype. Before working
    through it, skim the
    [Class Design recipe](patterns.md#2-class-design) in the
    Pattern Library — once you internalize the recipe, problems like
    this become formulaic.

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

<div class="rubric-widget"
     id="frq-rubric"
     data-id="wordpair-rubric"
     data-items='[
       {"text":"Class is declared <code>public class WordPair</code> with the right name and access modifier.","pts":1},
       {"text":"Class declares two instance fields, one per word, with type <code>String</code>.","pts":1},
       {"text":"Both instance fields are <code>private</code>.","pts":1},
       {"text":"Constructor has signature <code>public WordPair(String first, String second)</code> with matching parameter list.","pts":2},
       {"text":"Constructor body assigns BOTH parameters to the corresponding fields (no copies, no transformations).","pts":1},
       {"text":"<code>getFirst()</code> is declared <code>public String getFirst()</code> and returns the first-word field.","pts":1},
       {"text":"<code>getSecond()</code> is declared <code>public String getSecond()</code> and returns the second-word field.","pts":1},
       {"text":"Code compiles. No stray semicolons inside the class body, all braces balanced.","pts":1}
     ]'></div>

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

---

## Spot the bug — WordPair edition

Two buggy attempts at this same FRQ. Pick the bug in each.

<div class="spot-the-bug"
     data-id="wp-bug-1"
     data-title="Attempt 1 — does it earn full credit?"
     data-code="public class WordPair {
    private String firstWord;
    private String secondWord;

    public WordPair(String first, String second) {
        String firstWord = first;
        secondWord = second;
    }

    public String getFirst()  { return firstWord; }
    public String getSecond() { return secondWord; }
}"
     data-options='["Looks fine — full 9 points","Line 6 shadows the field with a local variable; &lt;code&gt;getFirst()&lt;/code&gt; will return &lt;code&gt;null&lt;/code&gt;","Accessors should be on their own lines for style","&lt;code&gt;firstWord&lt;/code&gt; and &lt;code&gt;secondWord&lt;/code&gt; should be &lt;code&gt;protected&lt;/code&gt; not &lt;code&gt;private&lt;/code&gt;"]'
     data-answer="1"
     data-explain="Line 6 starts with the keyword <code>String</code>, so it declares a brand-new local variable named <code>firstWord</code> that lives only inside the constructor. The instance field is never assigned. <code>getFirst()</code> returns <code>null</code>, costing the &quot;constructor assigns both parameters&quot; rubric point. Drop the <code>String</code> at the start of line 6 — or write <code>this.firstWord = first;</code>."></div>

<div class="spot-the-bug"
     data-id="wp-bug-2"
     data-title="Attempt 2 — does it earn full credit?"
     data-code="public class WordPair {
    String firstWord;
    String secondWord;

    public WordPair(String first, String second) {
        firstWord = first;
        secondWord = second;
    }

    public String getFirst()  { return firstWord; }
    public String getSecond() { return secondWord; }
}"
     data-options='["Looks fine — full 9 points","Loses the “both fields are private” rubric point — the fields default to package-private without an access modifier","Forgot the &lt;code&gt;@Override&lt;/code&gt; annotation","&lt;code&gt;getFirst()&lt;/code&gt; should also be &lt;code&gt;private&lt;/code&gt;"]'
     data-answer="1"
     data-explain="Both fields are declared without an access modifier, which makes them <em>package-private</em> (Java's default visibility). The spec — and the rubric — both demand <code>private</code> explicitly. This is the easiest point to lose on a class-design FRQ: forgetting <code>private</code> in front of every field. The rest of this attempt is fine."></div>

---

## What's next

This is the only fully-annotated FRQ so far. Future expansions:

- **Part (b) of WordPair** — the harder ArrayList traversal piece
  (counting matching pairs). I'll add it as a second pseudocode-first +
  rubric block on this same page.
- **More FRQ Anatomy pages** — one per major released question, all built
  from the same template (annotated reading → pseudocode → reveal → rubric).
- See the [Pattern Library](patterns.md) for the broader map of FRQ
  archetypes and recipes.
