---
title: "Spot the Bug"
---

# Spot the Bug

Five plausibly-wrong Java snippets, each modeled after a bug AP CS A
students actually make under exam pressure. Read the code, pick the
flaw, then read why.

These aren't trick questions — every bug here costs **real points** on
real FRQs every year. Catching them in 30 seconds in this gallery
trains the same instinct you'll need on the exam.

---

<div class="spot-the-bug"
     data-id="bug-1-shadowed-field"
     data-title="WordPair constructor"
     data-code="public class WordPair {
    private String firstWord;
    private String secondWord;

    public WordPair(String first, String second) {
        String firstWord = first;
        secondWord = second;
    }
}"
     data-options='["The constructor name doesn&#39;t match the class name","Line 6 declares a NEW local variable &lt;code&gt;firstWord&lt;/code&gt; that shadows the field — the field never gets set","The two assignments are in the wrong order","&lt;code&gt;secondWord&lt;/code&gt; needs to be qualified with &lt;code&gt;this.&lt;/code&gt;"]'
     data-answer="1"
     data-explain="Line 6 starts with <code>String</code>, which makes it a <em>variable declaration</em>, not an assignment. A local variable named <code>firstWord</code> is created, set to <code>first</code>, and thrown away when the constructor returns. The instance field <code>firstWord</code> stays <code>null</code> forever. Fix: drop the <code>String</code> at the start — <code>firstWord = first;</code> — or use <code>this.firstWord = first;</code>."></div>

<div class="spot-the-bug"
     data-id="bug-2-remove-while-iter"
     data-title="Remove every negative number"
     data-code="// list is an ArrayList&lt;Integer&gt;
for (int i = 0; i &lt; list.size(); i++) {
    if (list.get(i) &lt; 0) {
        list.remove(i);
    }
}"
     data-options='["The condition should be &lt;code&gt;list.get(i) &lt;= 0&lt;/code&gt;","When an element is removed, indices shift down — but &lt;code&gt;i&lt;/code&gt; still increments, so the element that slid into position &lt;code&gt;i&lt;/code&gt; gets skipped","&lt;code&gt;list.size()&lt;/code&gt; should be cached in a variable before the loop","&lt;code&gt;ArrayList&lt;/code&gt; doesn&#39;t have a &lt;code&gt;remove(int)&lt;/code&gt; method"]'
     data-answer="1"
     data-explain="Classic ArrayList iterator bug. If <code>list = [-1, -2, 3]</code> and <code>i = 0</code>: we remove -1, list becomes <code>[-2, 3]</code>. Now <code>i</code> increments to 1, but the element at index 1 is <code>3</code> — we never looked at <code>-2</code>. Two fixes: (1) iterate <strong>backwards</strong> with <code>for (int i = list.size() - 1; i &gt;= 0; i--)</code>, or (2) use a <code>while</code> loop and only increment <code>i</code> when you DIDN'T remove."></div>

<div class="spot-the-bug"
     data-id="bug-3-string-eq"
     data-title="Comparing words"
     data-code="String a = getWord();
String b = getWord();
if (a == b) {
    System.out.println(&quot;Same word!&quot;);
}"
     data-options='["Use &lt;code&gt;a.equals(b)&lt;/code&gt; — &lt;code&gt;==&lt;/code&gt; compares references, not character contents","The &lt;code&gt;if&lt;/code&gt; should have curly braces even for one line","&lt;code&gt;System.out.println&lt;/code&gt; should be &lt;code&gt;System.out.print&lt;/code&gt;","&lt;code&gt;getWord()&lt;/code&gt; needs a parameter"]'
     data-answer="0"
     data-explain="<code>==</code> on objects checks whether the two variables point to the <em>same object</em> in memory, not whether their contents match. Two String objects with identical text can still be <code>!=</code>. Use <code>a.equals(b)</code> for content equality. The exam tests this almost every year — usually in inheritance or class-design FRQs where you compare an instance field to a parameter."></div>

<div class="spot-the-bug"
     data-id="bug-4-int-division"
     data-title="Average of three ints"
     data-code="int x = 7, y = 8, z = 10;
double avg = (x + y + z) / 3;
System.out.println(avg);"
     data-options='["&lt;code&gt;avg&lt;/code&gt; should be declared &lt;code&gt;int&lt;/code&gt;","&lt;code&gt;x + y + z&lt;/code&gt; is integer math, so the division truncates to 8 before being assigned to a double — the result is &lt;code&gt;8.0&lt;/code&gt;, not &lt;code&gt;8.333...&lt;/code&gt;","The variables need to be initialized to 0","&lt;code&gt;System.out.println&lt;/code&gt; can&#39;t print a double"]'
     data-answer="1"
     data-explain="<code>x + y + z</code> = 25, all ints. <code>25 / 3</code> = 8 (int division). Assigning 8 to a <code>double</code> gives <code>8.0</code> — the precision is gained <em>after</em> the truncation has already happened. Fix: cast one operand to double first — <code>(x + y + z) / 3.0</code> or <code>(double)(x + y + z) / 3</code>. This pattern shows up on FRQs that ask for an average; many students get the syntax right but lose the precision point."></div>

<div class="spot-the-bug"
     data-id="bug-5-super-recursion"
     data-title="Subclass calling overridden method"
     data-code="public class Square extends Rectangle {

    public Square(int side) {
        super(side, side);
    }

    @Override
    public int area() {
        return this.area();   // try to also do something special
    }
}"
     data-options='["&lt;code&gt;@Override&lt;/code&gt; should be removed because a subclass can&#39;t override","&lt;code&gt;area()&lt;/code&gt; needs to take a parameter","&lt;code&gt;this.area()&lt;/code&gt; calls the SAME method recursively — infinite stack overflow. The intent was &lt;code&gt;super.area()&lt;/code&gt; to call the parent&#39;s version","The constructor should call &lt;code&gt;Rectangle(side, side)&lt;/code&gt; without &lt;code&gt;super&lt;/code&gt;"]'
     data-answer="2"
     data-explain="<code>this.area()</code> resolves dynamically to <em>Square.area()</em> — the very method we're inside — and that calls itself, and so on, until the stack overflows. To call the parent's implementation explicitly, use <code>super.area()</code>. <code>super</code> bypasses dynamic dispatch and goes straight to the immediate superclass. This is the #1 inheritance-FRQ bug; the exam loves testing whether you know <code>this</code> vs. <code>super</code>."></div>

---

## What's next

In Phase 2 I'll add 20+ more Spot-the-Bug snippets, organized by unit:

- Unit 1 bugs (primitive types, casting, overflow)
- Unit 4 bugs (loop boundaries, off-by-one)
- Unit 6/7 bugs (array indexing, ArrayList state)
- Unit 9 bugs (more inheritance / super traps)

For now, these five cover the *most-tested* error patterns. If you got
all five on the first try, you're in better shape than most exam-takers.
