import{_ as s,o as a,c as t,a as e}from"./chunks/framework.Br9f7inG.js";const h=JSON.parse('{"title":"LeetCode Go · 字符串（1）","description":"字符串分类，第 6–944 题，共 30 题，含题目、可折叠解法与 Go 实现。","frontmatter":{"title":"LeetCode Go · 字符串（1）","description":"字符串分类，第 6–944 题，共 30 题，含题目、可折叠解法与 Go 实现。","showdocs":{"topics":[{"id":"leetcode","title":"LeetCode","link":"/topics/leetcode/"}],"kind":"实践案例","scope":"general","audience":"general","group":"原理与设计","summary":"字符串分类，第 6–944 题，共 30 题，含题目、可折叠解法与 Go 实现。","status":"active","related":[{"title":"LeetCode Go · 字符串（3）","link":"/principles/algorithms/leetcode-go/string-03","kind":"实践案例","scope":"general","audience":"general"},{"title":"LeetCode Go · 字符串（4）","link":"/principles/algorithms/leetcode-go/string-04","kind":"实践案例","scope":"general","audience":"general"},{"title":"LeetCode Go · 字符串（5）","link":"/principles/algorithms/leetcode-go/string-05","kind":"实践案例","scope":"general","audience":"general"}],"prev":false,"next":{"text":"LeetCode Go · 字符串（2）","link":"/principles/algorithms/leetcode-go/string-02"}},"layout":"ReadingPage","navbar":false,"sidebar":false,"aside":false,"prev":false,"next":{"text":"LeetCode Go · 字符串（2）","link":"/principles/algorithms/leetcode-go/string-02"}},"headers":[],"relativePath":"principles/algorithms/leetcode-go/string-01.md","filePath":"principles/algorithms/leetcode-go/string-01.md"}'),o={name:"principles/algorithms/leetcode-go/string-01.md"};function p(l,n,c,m,i,r){return a(),t("div",null,[...n[0]||(n[0]=[e("div",{innerHTML:`<div class="leetcode-reading"><h1 id="leetcode-go-·-字符串-1" tabindex="-1">LeetCode Go · 字符串（1） <a class="header-anchor" href="#leetcode-go-·-字符串-1" aria-label="Permalink to &quot;LeetCode Go · 字符串（1）&quot;">&ZeroWidthSpace;</a></h1>
<p><a href="/principles/algorithms/leetcode-go/index">返回题库与筛选</a> · <a href="/principles/algorithms/leetcode-go/coverage">收录范围与使用说明</a></p>
<details class="leetcode-attribution"><summary>来源与许可</summary><p>题目版权归 LeetCode；题解来自 <a href="https://github.com/doocs/leetcode" target="_blank" rel="noopener noreferrer">Doocs/leetcode</a>，按 <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> 共享。补充 Go 代码来自<a href="https://github.com/EndlessCheng/codeforces-go/tree/e0fea933e2d713fd302622d2bb82a60f959a198e" target="_blank" rel="noopener noreferrer">灵茶山艾府</a>、<a href="https://github.com/halfrost/LeetCode-Go/tree/1dde49c8ab37a08f21a4fb249d7bd90af4a9c58e" target="_blank" rel="noopener noreferrer">halfrost</a>，保留 MIT 许可及逐题署名。本站提取 Go、调整分类及折叠排版；标注“本站整理”的 Go 解法依据题意与参考思路补写，按 CC BY-SA 4.0 共享。收录日期：2026-10-31；主题源版本：<a href="https://github.com/doocs/leetcode/tree/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011" target="_blank" rel="noopener noreferrer">91ef8c241a5e</a>。</p></details>
<p class="leetcode-reading-hint">本卷 30 题 · 点击题目展开，先独立思考，再查看解法。</p><details class="leetcode-question" name="leetcode-questions" open>
<summary class="leetcode-question-heading"><h2 id="q-6" tabindex="-1">6. Z 字形变换 <a class="header-anchor" href="#q-6" aria-label="Permalink to &quot;6. Z 字形变换 {#q-6}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>将一个给定字符串 <code>s</code> 根据给定的行数 <code>numRows</code> ，以从上往下、从左到右进行 Z 字形排列。</p>&#10;&#10;<p>比如输入字符串为 <code>&quot;PAYPALISHIRING&quot;</code> 行数为 <code>3</code> 时，排列如下：</p>&#10;&#10;<pre>&#10;P   A   H   N&#10;A P L S I I G&#10;Y   I   R</pre>&#10;&#10;<p>之后，你的输出需要从左往右逐行读取，产生出一个新的字符串，比如：<code>&quot;PAHNAPLSIIGYIR&quot;</code>。</p>&#10;&#10;<p>请你实现这个将字符串进行指定行数变换的函数：</p>&#10;&#10;<pre>&#10;string convert(string s, int numRows);</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;PAYPALISHIRING&quot;, numRows = 3&#10;<strong>输出：</strong>&quot;PAHNAPLSIIGYIR&quot;&#10;</pre>&#10;&#10;<strong>示例 2：</strong>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;PAYPALISHIRING&quot;, numRows = 4&#10;<strong>输出：</strong>&quot;PINALSIGYAHRPI&quot;&#10;<strong>解释：</strong>&#10;P     I    N&#10;A   L S  I G&#10;Y A   H R&#10;P     I&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;A&quot;, numRows = 1&#10;<strong>输出：</strong>&quot;A&quot;&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 1000</code></li>&#10;	<li><code>s</code> 由英文字母（小写和大写）、<code>','</code> 和 <code>'.'</code> 组成</li>&#10;	<li><code>1 &lt;= numRows &lt;= 1000</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>按照 Z 字形将字符填入网格再按行读出，时间与空间均为线性。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <msup>
    <mn>10</mn>
    <mn>3</mn>
  </msup>
</math></span> 可以接受，然而网格中多数位置为空，列这一维并不出现在最终输出中。</p>
<p>决定答案的只有每个字符所在的行，以及同一行内的相对顺序。行号沿 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
  <mo>,</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mo>&#x2026;</mo>
  <mo>,</mo>
  <mtext mathvariant="italic">numRows</mtext>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 往复变化，到达顶端或底端后改变方向。</p>
<p>为此只需维护 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">numRows</mtext>
</math></span> 个列表，用方向变量 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 在边界处取反。将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 的初值设为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>，遇到第一行时立即翻转为向下。当 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">numRows</mtext>
  <mo>=</mo>
  <mn>1</mn>
</math></span> 时顶与底重合，应直接返回原串，否则会在同一行上反复转向。</p>
</blockquote>
<p>我们用一个二维数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>g</mi>
</math></span> 来模拟 Z 字形排列的过程，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>g</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
</math></span> 表示第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 行第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span> 列的字符。初始时 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>=</mo>
  <mn>0</mn>
</math></span>，另外我们定义一个方向变量 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span>，初始时 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
  <mo>=</mo>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>，表示向上走。</p>
<p>我们从左到右遍历字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>，每次遍历到一个字符 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
</math></span>，将其追加到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>g</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
</math></span> 中。如果此时 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>=</mo>
  <mn>0</mn>
</math></span> 或者 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>=</mo>
  <mtext mathvariant="italic">numRows</mtext>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>，说明当前字符位于 Z 字形排列的拐点，我们将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 的值反转，即 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
  <mo>=</mo>
  <mo>&#x2212;</mo>
  <mi>k</mi>
</math></span>。接下来，我们将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 的值更新为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>+</mo>
  <mi>k</mi>
</math></span>，即向上或向下移动一行。继续遍历下一个字符，直到遍历完字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>，我们返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>g</mi>
</math></span> 中所有行拼接后的字符串即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func convert(s string, numRows int) string {</span></span>
<span class="line"><span>	if numRows == 1 {</span></span>
<span class="line"><span>		return s</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	g := make([][]byte, numRows)</span></span>
<span class="line"><span>	i, k := 0, -1</span></span>
<span class="line"><span>	for _, c := range s {</span></span>
<span class="line"><span>		g[i] = append(g[i], byte(c))</span></span>
<span class="line"><span>		if i == 0 || i == numRows-1 {</span></span>
<span class="line"><span>			k = -k</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		i += k</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return string(bytes.Join(g, nil))</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/zigzag-conversion" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0000-0099/0006.Zigzag%20Conversion/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-8" tabindex="-1">8. 字符串转换整数 (atoi) <a class="header-anchor" href="#q-8" aria-label="Permalink to &quot;8. 字符串转换整数 (atoi) {#q-8}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>请你来实现一个 <code>myAtoi(string s)</code> 函数，使其能将字符串转换成一个 32 位有符号整数。</p>&#10;&#10;<p>函数 <code>myAtoi(string s)</code> 的算法如下：</p>&#10;&#10;<ol>&#10;	<li><strong>空格：</strong>读入字符串并丢弃无用的前导空格（<code>&quot; &quot;</code>）</li>&#10;	<li><strong>符号：</strong>检查下一个字符（假设还未到字符末尾）为 <code>'-'</code> 还是 <code>'+'</code>。如果两者都不存在，则假定结果为正。</li>&#10;	<li><strong>转换：</strong>通过跳过前置零来读取该整数，直到遇到非数字字符或到达字符串的结尾。如果没有读取数字，则结果为0。</li>&#10;	<li><b>舍入：</b>如果整数数超过 32 位有符号整数范围 <code>[−2<sup>31</sup>,  2<sup>31 </sup>− 1]</code> ，需要截断这个整数，使其保持在这个范围内。具体来说，小于 <code>−2<sup>31</sup></code> 的整数应该被舍入为 <code>−2<sup>31</sup></code> ，大于 <code>2<sup>31 </sup>− 1</code> 的整数应该被舍入为 <code>2<sup>31 </sup>− 1</code> 。</li>&#10;</ol>&#10;&#10;<p>返回整数作为最终结果。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>s = &quot;42&quot;</span></p>&#10;&#10;<p><strong>输出：</strong><span>42</span></p>&#10;&#10;<p><strong>解释：</strong>加粗的字符串为已经读入的字符，插入符号是当前读取的字符。</p>&#10;&#10;<pre>&#10;带下划线线的字符是所读的内容，插入符号是当前读入位置。&#10;第 1 步：&quot;42&quot;（当前没有读入字符，因为没有前导空格）&#10;         ^&#10;第 2 步：&quot;42&quot;（当前没有读入字符，因为这里不存在 '-' 或者 '+'）&#10;         ^&#10;第 3 步：&quot;<u>42</u>&quot;（读入 &quot;42&quot;）&#10;           ^&#10;</pre>&#10;</div>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>s = &quot; -042&quot;</span></p>&#10;&#10;<p><strong>输出：</strong><span>-42</span></p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<pre>&#10;第 1 步：&quot;<u><strong>   </strong></u>-042&quot;（读入前导空格，但忽视掉）&#10;            ^&#10;第 2 步：&quot;   <u>-</u>042&quot;（读入 '-' 字符，所以结果应该是负数）&#10;             ^&#10;第 3 步：&quot;   <u>-042</u>&quot;（读入 &quot;042&quot;，在结果中忽略前导零）&#10;               ^&#10;</pre>&#10;</div>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>s = &quot;</span>1337c0d3<span>&quot;</span></p>&#10;&#10;<p><strong>输出：</strong><span>1337</span></p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<pre>&#10;第 1 步：&quot;1337c0d3&quot;（当前没有读入字符，因为没有前导空格）&#10;         ^&#10;第 2 步：&quot;1337c0d3&quot;（当前没有读入字符，因为这里不存在 '-' 或者 '+'）&#10;         ^&#10;第 3 步：&quot;1337c0d3&quot;（读入 &quot;1337&quot;；由于下一个字符不是一个数字，所以读入停止）&#10;             ^&#10;</pre>&#10;</div>&#10;&#10;<p><strong>示例 4：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>s = &quot;0-1&quot;</span></p>&#10;&#10;<p><span><b>输出：</b>0</span></p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<pre>&#10;第 1 步：&quot;0-1&quot; (当前没有读入字符，因为没有前导空格)&#10;         ^&#10;第 2 步：&quot;0-1&quot; (当前没有读入字符，因为这里不存在 '-' 或者 '+')&#10;         ^&#10;第 3 步：&quot;<u>0</u>-1&quot; (读入 &quot;0&quot;；由于下一个字符不是一个数字，所以读入停止)&#10;          ^&#10;</pre>&#10;</div>&#10;&#10;<p><strong>示例 5：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>s = &quot;words and 987&quot;</span></p>&#10;&#10;<p><strong>输出：</strong><span>0</span></p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<p>读取在第一个非数字字符“w”处停止。</p>&#10;</div>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>0 &lt;= s.length &lt;= 200</code></li>&#10;	<li><code>s</code> 由英文字母（大写和小写）、数字（<code>0-9</code>）、<code>' '</code>、<code>'+'</code>、<code>'-'</code> 和 <code>'.'</code> 组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：遍历字符串 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>转换规则只需从左到右扫描一遍，时间复杂度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>， <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>200</mn>
</math></span> 可以接受。顺序不可颠倒：符号出现在数字之前，数字必须连续，一旦遇到非数字就应停止；最后还要把结果限制在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>32</mn>
</math></span> 位整数范围内。</p>
<p>若不允许使用 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>64</mn>
</math></span> 位整数，则不能先算出完整结果再截断。我们累加绝对值，每次乘 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>10</mn>
</math></span> 之前与 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo fence="false" stretchy="false">&#x230A;</mo>
  <mo stretchy="false">(</mo>
  <msup>
    <mn>2</mn>
    <mrow data-mjx-texclass="ORD">
      <mn>31</mn>
    </mrow>
  </msup>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
  <mrow data-mjx-texclass="ORD">
    <mo>/</mo>
  </mrow>
  <mn>10</mn>
  <mo fence="false" stretchy="false">&#x230B;</mo>
</math></span> 比较，一旦越界则按符号分别返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>2</mn>
    <mrow data-mjx-texclass="ORD">
      <mn>31</mn>
    </mrow>
  </msup>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 或 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo>&#x2212;</mo>
  <msup>
    <mn>2</mn>
    <mrow data-mjx-texclass="ORD">
      <mn>31</mn>
    </mrow>
  </msup>
</math></span>。正负情形共用同一上界，最后再乘以 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">sign</mtext>
</math></span>；空串或全空格没有数字，返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>。</p>
</blockquote>
<p>我们首先判断字符串是否为空，如果是，直接返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>。</p>
<p>否则，我们需要遍历字符串，跳过前导空格，判断第一个非空格字符是否为正负号。</p>
<p>接着遍历后面的字符，如果是数字，我们判断添加该数字是否会导致整数溢出，如果会，我们根据正负号返回结果。否则我们将数字添加到结果中。继续遍历后面的字符，直到遇到非数字字符或者遍历结束。</p>
<p>遍历结束后，我们根据正负号返回结果。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串的长度。我们只需要依次处理所有字符。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
<p>同<a href="https://github.com/doocs/leetcode/blob/main/lcof/%E9%9D%A2%E8%AF%95%E9%A2%9867.%20%E6%8A%8A%E5%AD%97%E7%AC%A6%E4%B8%B2%E8%BD%AC%E6%8D%A2%E6%88%90%E6%95%B4%E6%95%B0/README.md" target="_blank" rel="noopener noreferrer">面试题 67. 把字符串转换成整数</a>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func myAtoi(s string) int {</span></span>
<span class="line"><span>	i, n := 0, len(s)</span></span>
<span class="line"><span>	num := 0</span></span>
<span class="line"><span></span></span>
<span class="line"><span>	for i &#x3C; n &#x26;&#x26; s[i] == ' ' {</span></span>
<span class="line"><span>		i++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	if i == n {</span></span>
<span class="line"><span>		return 0</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>	sign := 1</span></span>
<span class="line"><span>	if s[i] == '-' {</span></span>
<span class="line"><span>		sign = -1</span></span>
<span class="line"><span>		i++</span></span>
<span class="line"><span>	} else if s[i] == '+' {</span></span>
<span class="line"><span>		i++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>	for i &#x3C; n &#x26;&#x26; s[i] >= '0' &#x26;&#x26; s[i] &#x3C;= '9' {</span></span>
<span class="line"><span>		num = num*10 + int(s[i]-'0')</span></span>
<span class="line"><span>		i++</span></span>
<span class="line"><span>		if num > math.MaxInt32 {</span></span>
<span class="line"><span>			break</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>	if num > math.MaxInt32 {</span></span>
<span class="line"><span>		if sign == -1 {</span></span>
<span class="line"><span>			return math.MinInt32</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		return math.MaxInt32</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return sign * num</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/string-to-integer-atoi" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0000-0099/0008.String%20to%20Integer%20(atoi)/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-38" tabindex="-1">38. 外观数列 <a class="header-anchor" href="#q-38" aria-label="Permalink to &quot;38. 外观数列 {#q-38}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>「外观数列」是一个数位字符串序列，由递归公式定义：</p>&#10;&#10;<ul>&#10;	<li><code>countAndSay(1) = &quot;1&quot;</code></li>&#10;	<li><code>countAndSay(n)</code> 是 <code>countAndSay(n-1)</code> 的行程长度编码。</li>&#10;</ul>&#10;&#10;<p> </p>&#10;&#10;<ul>&#10;</ul>&#10;&#10;<p><a href="https://baike.baidu.com/item/%E8%A1%8C%E7%A8%8B%E9%95%BF%E5%BA%A6%E7%BC%96%E7%A0%81/2931940" target="_blank" rel="noopener noreferrer">行程长度编码</a>（RLE）是一种字符串压缩方法，其工作原理是通过将每个最大连续相同字符组替换为该组的长度后加上该字符本身。例如，要压缩字符串 <code>&quot;3322251&quot;</code> ，我们将 <code>&quot;33&quot;</code> 用 <code>&quot;23&quot;</code> 替换，将 <code>&quot;222&quot;</code> 用 <code>&quot;32&quot;</code> 替换，将 <code>&quot;5&quot;</code> 用 <code>&quot;15&quot;</code> 替换并将 <code>&quot;1&quot;</code> 用 <code>&quot;11&quot;</code> 替换。因此压缩后字符串变为 <code>&quot;23321511&quot;</code>。</p>&#10;&#10;<p>给定一个整数 <code>n</code> ，返回 <strong>外观数列</strong> 的第 <code>n</code> 个元素。</p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong>n = 4</p>&#10;&#10;<p><strong>输出：</strong>&quot;1211&quot;</p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<p>countAndSay(1) = &quot;1&quot;</p>&#10;&#10;<p>countAndSay(2) = &quot;1&quot; 的行程长度编码 = &quot;11&quot;</p>&#10;&#10;<p>countAndSay(3) = &quot;11&quot; 的行程长度编码 = &quot;21&quot;</p>&#10;&#10;<p>countAndSay(4) = &quot;21&quot; 的行程长度编码 = &quot;1211&quot;</p>&#10;</div>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>n = 1</span></p>&#10;&#10;<p><strong>输出：</strong><span>&quot;1&quot;</span></p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<p>这是基本情况。</p>&#10;</div>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= n &lt;= 30</code></li>&#10;</ul>&#10;&#10;<p> </p>&#10;<strong>进阶：</strong>你能迭代解决该问题吗？</div>
</details>
<details class="details custom-block"><summary>方法一 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 项由第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 项描述而来，没有更直接的通项公式。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>30</mn>
</math></span>，从 <code v-pre>&quot;1&quot;</code> 出发迭代 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 次即可。</p>
<p>每一项都是对上一项做行程长度编码：将连续相同字符写成「次数 + 字符」。我们可以用双指针扫描当前串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>，把每一段的长度与字符追加到新串。题目进阶要求使用迭代，可以避免递归带来的调用栈开销。</p>
</blockquote>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func countAndSay(n int) string {</span></span>
<span class="line"><span>	s := "1"</span></span>
<span class="line"><span>	for k := 0; k &#x3C; n-1; k++ {</span></span>
<span class="line"><span>		t := &#x26;strings.Builder{}</span></span>
<span class="line"><span>		i := 0</span></span>
<span class="line"><span>		for i &#x3C; len(s) {</span></span>
<span class="line"><span>			j := i</span></span>
<span class="line"><span>			for j &#x3C; len(s) &#x26;&#x26; s[j] == s[i] {</span></span>
<span class="line"><span>				j++</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			t.WriteString(strconv.Itoa(j - i))</span></span>
<span class="line"><span>			t.WriteByte(s[i])</span></span>
<span class="line"><span>			i = j</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		s = t.String()</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return s</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/count-and-say" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0000-0099/0038.Count%20and%20Say/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-58" tabindex="-1">58. 最后一个单词的长度 <a class="header-anchor" href="#q-58" aria-label="Permalink to &quot;58. 最后一个单词的长度 {#q-58}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个字符串 <code>s</code>，由若干单词组成，单词前后用一些空格字符隔开。返回字符串中 <strong>最后一个</strong> 单词的长度。</p>&#10;&#10;<p><strong>单词</strong> 是指仅由字母组成、不包含任何空格字符的最大<span>子字符串</span>。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;Hello World&quot;&#10;<strong>输出：</strong>5&#10;<strong>解释：</strong>最后一个单词是“World”，长度为 5。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;   fly me   to   the moon  &quot;&#10;<strong>输出：</strong>4<strong>&#10;解释：</strong>最后一个单词是“moon”，长度为 4。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;luffy is still joyboy&quot;&#10;<strong>输出：</strong>6&#10;<strong>解释：</strong>最后一个单词是长度为 6 的“joyboy”。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>&#10;	<li><code>s</code> 仅有英文字母和空格 <code>' '</code> 组成</li>&#10;	<li><code>s</code> 中至少存在一个单词</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：逆向遍历 + 双指针 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>题目保证至少有一个单词，答案只取决于最后一个单词的长度。若按空格切分再取末段， <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <msup>
    <mn>10</mn>
    <mn>4</mn>
  </msup>
</math></span> 可以通过，但会扫完整串并分配若干子串。</p>
<p>中间的单词无需处理。最后一个单词贴在串尾，其右侧可能还有空格。</p>
<p>因此从右向左先跳过尾部空格，再继续走到该单词的左边界，两端下标之差即为长度。</p>
</blockquote>
<p>我们从字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 末尾开始遍历，找到第一个不为空格的字符，即为最后一个单词的最后一个字符，下标记为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span>。然后继续向前遍历，找到第一个为空格的字符，即为最后一个单词的第一个字符的前一个字符，记为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span>。那么最后一个单词的长度即为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>&#x2212;</mo>
  <mi>j</mi>
</math></span>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 长度。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func lengthOfLastWord(s string) int {</span></span>
<span class="line"><span>	i := len(s) - 1</span></span>
<span class="line"><span>	for i >= 0 &#x26;&#x26; s[i] == ' ' {</span></span>
<span class="line"><span>		i--</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	j := i</span></span>
<span class="line"><span>	for j >= 0 &#x26;&#x26; s[j] != ' ' {</span></span>
<span class="line"><span>		j--</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return i - j</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/length-of-last-word" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0000-0099/0058.Length%20of%20Last%20Word/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-65" tabindex="-1">65. 有效数字 <a class="header-anchor" href="#q-65" aria-label="Permalink to &quot;65. 有效数字 {#q-65}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="困难">困难</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定一个字符串 <code>s</code> ，返回 <code>s</code> 是否是一个 <strong>有效数字</strong>。</p>&#10;&#10;<p>例如，下面的都是有效数字：<code>&quot;2&quot;, &quot;0089&quot;, &quot;-0.1&quot;, &quot;+3.14&quot;, &quot;4.&quot;, &quot;-.9&quot;, &quot;2e10&quot;, &quot;-90E3&quot;, &quot;3e+7&quot;, &quot;+6e-1&quot;, &quot;53.5e93&quot;, &quot;-123.456e789&quot;</code>，而接下来的不是：<code>&quot;abc&quot;, &quot;1a&quot;, &quot;1e&quot;, &quot;e3&quot;, &quot;99e2.5&quot;, &quot;--6&quot;, &quot;-+3&quot;, &quot;95a54e53&quot;</code>。</p>&#10;&#10;<p>一般的，一个 <strong>有效数字</strong> 可以用以下的规则之一定义：</p>&#10;&#10;<ol>&#10;	<li>一个 <strong>整数</strong> 后面跟着一个 <strong>可选指数</strong>。</li>&#10;	<li>一个 <strong>小数</strong> 后面跟着一个 <strong>可选指数</strong>。</li>&#10;</ol>&#10;&#10;<p>一个 <strong>整数</strong> 定义为一个 <strong>可选符号</strong> <code>'-'</code> 或 <code>'+'</code> 后面跟着 <strong>数字</strong>。</p>&#10;&#10;<p>一个 <strong>小数</strong> 定义为一个 <strong>可选符号 </strong><code>'-'</code> 或 <code>'+'</code> 后面跟着下述规则：</p>&#10;&#10;<ol>&#10;	<li><strong>数字 </strong>后跟着一个 <strong>小数点 <code>.</code></strong>。</li>&#10;	<li><strong>数字 </strong>后跟着一个 <strong>小数点 <code>.</code> </strong>再跟着<strong> 数位</strong>。</li>&#10;	<li>一个 <strong>小数点 <code>.</code> </strong>后跟着<strong> 数位</strong>。</li>&#10;</ol>&#10;&#10;<p><strong>指数</strong> 定义为指数符号 <code>'e'</code> 或 <code>'E'</code>，后面跟着一个 <b>整数</b>。</p>&#10;&#10;<p><strong>数字</strong> 定义为一个或多个数位。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>s = &quot;0&quot;</span></p>&#10;&#10;<p><strong>输出：</strong><span>true</span></p>&#10;</div>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>s = &quot;e&quot;</span></p>&#10;&#10;<p><strong>输出：</strong><span>false</span></p>&#10;</div>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>s = &quot;.&quot;</span></p>&#10;&#10;<p><strong>输出：</strong><span>false</span></p>&#10;</div>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 20</code></li>&#10;	<li><code>s</code> 仅含英文字母（大写和小写），数字（<code>0-9</code>），加号 <code>'+'</code> ，减号 <code>'-'</code> ，或者点 <code>'.'</code> 。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：分情况讨论 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>有效数字由可选符号、整数或小数，以及可选指数组成，形态较多。字符串长度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>20</mn>
</math></span>，用正则或语言自带的解析函数即可判定，但题目要求自行实现。</p>
<p>规则彼此约束：小数点不能出现在指数部分，<code v-pre>e</code> 或 <code v-pre>E</code> 前后均须有数字，指数仍可带符号，单独的 <code v-pre>.</code> 或 <code v-pre>+</code> 均不合法。因此从左至右扫描一遍即可：先处理开头的符号，再用 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
  <mi>o</mi>
  <mi>t</mi>
</math></span> 与 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>e</mi>
</math></span> 分别限制小数点与指数至多出现一次，遇非法字符或位置立即返回。额外空间为常数。</p>
</blockquote>
<p>首先，我们判断字符串是否以正负号开头，如果是，将指针 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 向后移动一位。如果此时指针 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 已经到达字符串末尾，说明字符串只有一个正负号，返回 <code v-pre>false</code>。</p>
<p>如果当前指针 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 指向的字符是小数点，并且小数点后面没有数字，或者小数点后是一个 <code v-pre>e</code> 或 <code v-pre>E</code>，返回 <code v-pre>false</code>。</p>
<p>接着，我们用两个变量 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
  <mi>o</mi>
  <mi>t</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>e</mi>
</math></span> 分别记录小数点和 <code v-pre>e</code> 或 <code v-pre>E</code> 的个数。</p>
<p>用指针 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span> 指向当前字符：</p>
<ul>
<li>如果当前字符是小数点，并且此前出现过小数点或者 <code v-pre>e</code> 或 <code v-pre>E</code>，返回 <code v-pre>false</code>。否则，我们将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
  <mi>o</mi>
  <mi>t</mi>
</math></span> 加一；</li>
<li>如果当前字符是 <code v-pre>e</code> 或 <code v-pre>E</code>，并且此前出现过 <code v-pre>e</code> 或 <code v-pre>E</code>，或者当前字符是开头或结尾，返回 <code v-pre>false</code>。否则，我们将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>e</mi>
</math></span> 加一；然后判断下一个字符是否是正负号，如果是，将指针 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span> 向后移动一位。如果此时指针 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span> 已经到达字符串末尾，返回 <code v-pre>false</code>；</li>
<li>如果当前字符不是数字，返回 <code v-pre>false</code>。</li>
</ul>
<p>遍历完字符串后，返回 <code v-pre>true</code>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串长度。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func isNumber(s string) bool {</span></span>
<span class="line"><span>	i, n := 0, len(s)</span></span>
<span class="line"><span>	if s[i] == '+' || s[i] == '-' {</span></span>
<span class="line"><span>		i++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	if i == n {</span></span>
<span class="line"><span>		return false</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	if s[i] == '.' &#x26;&#x26; (i+1 == n || s[i+1] == 'e' || s[i+1] == 'E') {</span></span>
<span class="line"><span>		return false</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	var dot, e int</span></span>
<span class="line"><span>	for j := i; j &#x3C; n; j++ {</span></span>
<span class="line"><span>		if s[j] == '.' {</span></span>
<span class="line"><span>			if e > 0 || dot > 0 {</span></span>
<span class="line"><span>				return false</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			dot++</span></span>
<span class="line"><span>		} else if s[j] == 'e' || s[j] == 'E' {</span></span>
<span class="line"><span>			if e > 0 || j == i || j == n-1 {</span></span>
<span class="line"><span>				return false</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			e++</span></span>
<span class="line"><span>			if s[j+1] == '+' || s[j+1] == '-' {</span></span>
<span class="line"><span>				j++</span></span>
<span class="line"><span>				if j == n-1 {</span></span>
<span class="line"><span>					return false</span></span>
<span class="line"><span>				}</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		} else if s[j] &#x3C; '0' || s[j] > '9' {</span></span>
<span class="line"><span>			return false</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return true</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/valid-number" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0000-0099/0065.Valid%20Number/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-68" tabindex="-1">68. 文本左右对齐 <a class="header-anchor" href="#q-68" aria-label="Permalink to &quot;68. 文本左右对齐 {#q-68}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="困难">困难</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、字符串、模拟</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定一个单词数组 <code>words</code> 和一个长度 <code>maxWidth</code> ，重新排版单词，使其成为每行恰好有 <code>maxWidth</code> 个字符，且左右两端对齐的文本。</p>&#10;&#10;<p>你应该使用 “<strong>贪心算法</strong>” 来放置给定的单词；也就是说，尽可能多地往每行中放置单词。必要时可用空格 <code>' '</code> 填充，使得每行恰好有 <em>maxWidth</em> 个字符。</p>&#10;&#10;<p>要求尽可能均匀分配单词间的空格数量。如果某一行单词间的空格不能均匀分配，则左侧放置的空格数要多于右侧的空格数。</p>&#10;&#10;<p>文本的最后一行应为左对齐，且单词之间不插入<strong>额外的</strong>空格。</p>&#10;&#10;<p><strong>注意:</strong></p>&#10;&#10;<ul>&#10;	<li>单词是指由非空格字符组成的字符序列。</li>&#10;	<li>每个单词的长度大于 0，小于等于 <em>maxWidth</em>。</li>&#10;	<li>输入单词数组 <code>words</code> 至少包含一个单词。</li>&#10;</ul>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1:</strong></p>&#10;&#10;<pre>&#10;<strong>输入: </strong>words = [&quot;This&quot;, &quot;is&quot;, &quot;an&quot;, &quot;example&quot;, &quot;of&quot;, &quot;text&quot;, &quot;justification.&quot;], maxWidth = 16&#10;<strong>输出:</strong>&#10;[&#10;   &quot;This    is    an&quot;,&#10;   &quot;example  of text&quot;,&#10;   &quot;justification.  &quot;&#10;]&#10;</pre>&#10;&#10;<p><strong>示例 2:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong>words = [&quot;What&quot;,&quot;must&quot;,&quot;be&quot;,&quot;acknowledgment&quot;,&quot;shall&quot;,&quot;be&quot;], maxWidth = 16&#10;<strong>输出:</strong>&#10;[&#10;  &quot;What   must   be&quot;,&#10;  &quot;acknowledgment  &quot;,&#10;  &quot;shall be        &quot;&#10;]&#10;<strong>解释: </strong>注意最后一行的格式应为 &quot;shall be    &quot; 而不是 &quot;shall     be&quot;,&#10;     因为最后一行应为左对齐，而不是左右两端对齐。       &#10;     第二行同样为左对齐，这是因为这行只包含一个单词。&#10;</pre>&#10;&#10;<p><strong>示例 3:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong>words = [&quot;Science&quot;,&quot;is&quot;,&quot;what&quot;,&quot;we&quot;,&quot;understand&quot;,&quot;well&quot;,&quot;enough&quot;,&quot;to&quot;,&quot;explain&quot;,&quot;to&quot;,&quot;a&quot;,&quot;computer.&quot;,&quot;Art&quot;,&quot;is&quot;,&quot;everything&quot;,&quot;else&quot;,&quot;we&quot;,&quot;do&quot;]，maxWidth = 20&#10;<strong>输出:</strong>&#10;[&#10;  &quot;Science  is  what we&quot;,&#10;  &quot;understand      well&quot;,&#10;  &quot;enough to explain to&quot;,&#10;  &quot;a  computer.  Art is&quot;,&#10;  &quot;everything  else  we&quot;,&#10;  &quot;do                  &quot;&#10;]&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示:</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= words.length &lt;= 300</code></li>&#10;	<li><code>1 &lt;= words[i].length &lt;= 20</code></li>&#10;	<li><code>words[i]</code> 由小写英文字母和符号组成</li>&#10;	<li><code>1 &lt;= maxWidth &lt;= 100</code></li>&#10;	<li><code>words[i].length &lt;= maxWidth</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>题目要求尽可能多地往每一行放置单词，再用空格补齐到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">maxWidth</mtext>
</math></span>。单词数不超过 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>300</mn>
</math></span>、行宽不超过 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>100</mn>
</math></span>，从左到右贪心取词即可，不必回溯。</p>
<p>复杂度并不构成瓶颈，需要仔细处理的是空格分配：最后一行以及只含一个单词的行必须左对齐；其余行应将多余空格尽量均分，不能均分时左侧间隙多放一格。因此先取出本行能放下的单词，再按是否为末行、单词数是否为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 分成两种排版。</p>
</blockquote>
<p>根据题意模拟即可，注意，如果是最后一行，或者这一行只有一个单词，那么要左对齐，否则要均匀分配空格。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>L</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>L</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>L</mi>
</math></span> 为所有单词的长度之和。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func fullJustify(words []string, maxWidth int) (ans []string) {</span></span>
<span class="line"><span>	for i, n := 0, len(words); i &#x3C; n; {</span></span>
<span class="line"><span>		t := []string{words[i]}</span></span>
<span class="line"><span>		cnt := len(words[i])</span></span>
<span class="line"><span>		i++</span></span>
<span class="line"><span>		for i &#x3C; n &#x26;&#x26; cnt+1+len(words[i]) &#x3C;= maxWidth {</span></span>
<span class="line"><span>			cnt += 1 + len(words[i])</span></span>
<span class="line"><span>			t = append(t, words[i])</span></span>
<span class="line"><span>			i++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if i == n || len(t) == 1 {</span></span>
<span class="line"><span>			left := strings.Join(t, " ")</span></span>
<span class="line"><span>			right := strings.Repeat(" ", maxWidth-len(left))</span></span>
<span class="line"><span>			ans = append(ans, left+right)</span></span>
<span class="line"><span>			continue</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		spaceWidth := maxWidth - (cnt - len(t) + 1)</span></span>
<span class="line"><span>		w := spaceWidth / (len(t) - 1)</span></span>
<span class="line"><span>		m := spaceWidth % (len(t) - 1)</span></span>
<span class="line"><span>		row := strings.Builder{}</span></span>
<span class="line"><span>		for j, s := range t[:len(t)-1] {</span></span>
<span class="line"><span>			row.WriteString(s)</span></span>
<span class="line"><span>			row.WriteString(strings.Repeat(" ", w))</span></span>
<span class="line"><span>			if j &#x3C; m {</span></span>
<span class="line"><span>				row.WriteString(" ")</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		row.WriteString(t[len(t)-1])</span></span>
<span class="line"><span>		ans = append(ans, row.String())</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/text-justification" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0000-0099/0068.Text%20Justification/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-214" tabindex="-1">214. 最短回文串 <a class="header-anchor" href="#q-214" aria-label="Permalink to &quot;214. 最短回文串 {#q-214}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="困难">困难</span><span>2 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串、字符串匹配、Manacher 算法、哈希函数、滚动哈希、KMP 算法、扩展 KMP</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定一个字符串 <em><strong>s</strong></em>，你可以通过在字符串前面添加字符将其转换为<span>回文串</span>。找到并返回可以用这种方式转换的最短回文串。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;aacecaaa&quot;&#10;<strong>输出：</strong>&quot;aaacecaaa&quot;&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;abcd&quot;&#10;<strong>输出：</strong>&quot;dcbabcd&quot;&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>0 &lt;= s.length &lt;= 5 * 10<sup>4</sup></code></li>&#10;	<li><code>s</code> 仅由小写英文字母组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：字符串哈希 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 前面补最少字符使其回文，等价于找出 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的最长回文前缀，再把剩余后缀反转接到前面。枚举前缀并判回文偏慢。</p>
<p>滚动维护前缀哈希与其反转哈希，二者相等则更新最长回文前缀长度；最后把未覆盖的后缀反转拼到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 前。</p>
</blockquote>
<p><strong>字符串哈希</strong>是把一个任意长度的字符串映射成一个非负整数，并且其冲突的概率几乎为 0。字符串哈希用于计算字符串哈希值，快速判断两个字符串是否相等。</p>
<p>取一固定值 BASE，把字符串看作是 BASE 进制数，并分配一个大于 0 的数值，代表每种字符。一般来说，我们分配的数值都远小于 BASE。例如，对于小写字母构成的字符串，可以令 a=1, b=2, ..., z=26。取一固定值 MOD，求出该 BASE 进制对 M 的余数，作为该字符串的 hash 值。</p>
<p>一般来说，取 BASE=131 或者 BASE=13331，此时 hash 值产生的冲突概率极低。只要两个字符串 hash 值相同，我们就认为两个字符串是相等的。通常 MOD 取 2^64，C++ 里，可以直接使用 unsigned long long 类型存储这个 hash 值，在计算时不处理算术溢出问题，产生溢出时相当于自动对 2^64 取模，这样可以避免低效取模运算。</p>
<p>除了在极特殊构造的数据上，上述 hash 算法很难产生冲突，一般情况下上述 hash 算法完全可以出现在题目的标准答案中。我们还可以多取一些恰当的 BASE 和 MOD 的值（例如大质数），多进行几组 hash 运算，当结果都相同时才认为原字符串相等，就更加难以构造出使这个 hash 产生错误的数据。</p>
<p>对于本题，问题等价于<strong>找到字符串 s 的最长回文前缀</strong>。</p>
<p>记 s 的长度为 n，其最长回文前缀的长度为 m，将 s 的后 n-m 个字符反序并添加到 s 的前面即可构成最短回文串。</p>
<p><strong>本站例解</strong>　输入 <code v-pre>abac</code> 时，正反哈希最后一次相等的前缀是 <code v-pre>aba</code>。不同字符串的哈希值也可能相等，可用方法二复核。<code v-pre>abac#caba</code> 的最长相同真前后缀为 <code v-pre>aba</code>，因此末尾哨兵对应的 <code v-pre>next[n-1]</code> 为 <code v-pre>3</code>。把剩下的 <code v-pre>c</code> 补到开头，得到 <code v-pre>cabac</code>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func shortestPalindrome(s string) string {</span></span>
<span class="line"><span>	n := len(s)</span></span>
<span class="line"><span>	base, mod := 131, int(1e9)+7</span></span>
<span class="line"><span>	prefix, suffix, mul := 0, 0, 1</span></span>
<span class="line"><span>	idx := 0</span></span>
<span class="line"><span>	for i, c := range s {</span></span>
<span class="line"><span>		t := int(c-'a') + 1</span></span>
<span class="line"><span>		prefix = (prefix*base + t) % mod</span></span>
<span class="line"><span>		suffix = (suffix + t*mul) % mod</span></span>
<span class="line"><span>		mul = (mul * base) % mod</span></span>
<span class="line"><span>		if prefix == suffix {</span></span>
<span class="line"><span>			idx = i + 1</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	if idx == n {</span></span>
<span class="line"><span>		return s</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	x := []byte(s[idx:])</span></span>
<span class="line"><span>	for i, j := 0, len(x)-1; i &#x3C; j; i, j = i+1, j-1 {</span></span>
<span class="line"><span>		x[i], x[j] = x[j], x[i]</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return string(x) + s</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<details class="details custom-block"><summary>方法二：KMP 算法 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>字符串哈希存在冲突可能。把 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 与其反串拼接后求 KMP 的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>e</mi>
  <mi>x</mi>
  <mi>t</mi>
</math></span>，末位值即为最长回文前缀长度。</p>
<p>从而在线性时间内得到同一构造，无需取模哈希。</p>
</blockquote>
<p>根据题目描述，我们需要将字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 反转，得到字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">rev</mtext>
</math></span>，然后求出字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>r</mi>
  <mi>e</mi>
  <mi>v</mi>
</math></span> 的后缀与字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的前缀的最长公共部分。我们可以使用 KMP 算法，将字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 与字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>r</mi>
  <mi>e</mi>
  <mi>v</mi>
</math></span> 连接起来，求出其最长前缀与最长后缀的最长公共部分。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func shortestPalindrome(s string) string {</span></span>
<span class="line"><span>	t := s + "#" + reverse(s) + "$"</span></span>
<span class="line"><span>	n := len(t)</span></span>
<span class="line"><span>	next := make([]int, n)</span></span>
<span class="line"><span>	next[0] = -1</span></span>
<span class="line"><span>	for i, j := 2, 0; i &#x3C; n; {</span></span>
<span class="line"><span>		if t[i-1] == t[j] {</span></span>
<span class="line"><span>			j++</span></span>
<span class="line"><span>			next[i] = j</span></span>
<span class="line"><span>			i++</span></span>
<span class="line"><span>		} else if j > 0 {</span></span>
<span class="line"><span>			j = next[j]</span></span>
<span class="line"><span>		} else {</span></span>
<span class="line"><span>			next[i] = 0</span></span>
<span class="line"><span>			i++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return reverse(s)[:len(s)-next[n-1]] + s</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func reverse(s string) string {</span></span>
<span class="line"><span>	t := []byte(s)</span></span>
<span class="line"><span>	for i, j := 0, len(t)-1; i &#x3C; j; i, j = i+1, j-1 {</span></span>
<span class="line"><span>		t[i], t[j] = t[j], t[i]</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return string(t)</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/shortest-palindrome" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0200-0299/0214.Shortest%20Palindrome/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-243" tabindex="-1">243. 最短单词距离 🔒 <a class="header-anchor" href="#q-243" aria-label="Permalink to &quot;243. 最短单词距离 🔒 {#q-243}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定一个字符串数组 <code>wordDict</code> 和两个已经存在于该数组中的不同的字符串 <code>word1</code> 和 <code>word2</code> 。返回列表中这两个单词之间的最短距离。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> wordsDict = [&quot;practice&quot;, &quot;makes&quot;, &quot;perfect&quot;, &quot;coding&quot;, &quot;makes&quot;], word1 = &quot;coding&quot;, word2 = &quot;practice&quot;&#10;<strong>输出:</strong> 3&#10;</pre>&#10;&#10;<p><strong>示例 2:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> wordsDict = [&quot;practice&quot;, &quot;makes&quot;, &quot;perfect&quot;, &quot;coding&quot;, &quot;makes&quot;], word1 = &quot;makes&quot;, word2 = &quot;coding&quot;&#10;<strong>输出:</strong> 1</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示:</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= wordsDict.length &lt;= 3 * 10<sup>4</sup></code></li>&#10;	<li><code>1 &lt;= wordsDict[i].length &lt;= 10</code></li>&#10;	<li><code>wordsDict[i]</code> 由小写英文字母组成</li>&#10;	<li><code>word1</code> 和 <code>word2</code> 在 <code>wordsDict</code> 中</li>&#10;	<li><code>word1 != word2</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：双指针 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
  <mi>o</mi>
  <mi>r</mi>
  <mi>d</mi>
  <mn>1</mn>
  <mo>&#x2260;</mo>
  <mi>w</mi>
  <mi>o</mi>
  <mi>r</mi>
  <mi>d</mi>
  <mn>2</mn>
</math></span>，最短距离是它们最近一次出现下标之差。记下各自最近位置，扫描时更新最小值即可。</p>
</blockquote>
<p>遍历数组 <code v-pre>wordsDict</code>，找到 <code v-pre>word1</code> 和 <code v-pre>word2</code> 的下标 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span>，求 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>&#x2212;</mo>
  <mi>j</mi>
</math></span> 的最小值。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为数组 <code v-pre>wordsDict</code> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func shortestDistance(wordsDict []string, word1 string, word2 string) int {</span></span>
<span class="line"><span>	ans := 0x3f3f3f3f</span></span>
<span class="line"><span>	i, j := -1, -1</span></span>
<span class="line"><span>	for k, w := range wordsDict {</span></span>
<span class="line"><span>		if w == word1 {</span></span>
<span class="line"><span>			i = k</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if w == word2 {</span></span>
<span class="line"><span>			j = k</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if i != -1 &#x26;&#x26; j != -1 {</span></span>
<span class="line"><span>			ans = min(ans, abs(i-j))</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func abs(x int) int {</span></span>
<span class="line"><span>	if x &#x3C; 0 {</span></span>
<span class="line"><span>		return -x</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return x</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/shortest-word-distance" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0200-0299/0243.Shortest%20Word%20Distance/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-245" tabindex="-1">245. 最短单词距离 III 🔒 <a class="header-anchor" href="#q-245" aria-label="Permalink to &quot;245. 最短单词距离 III 🔒 {#q-245}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定一个字符串数组 <code>wordsDict</code> 和两个字符串 <code>word1</code> 和 <code>word2</code> ，返回这两个单词在列表中出现的最短距离。</p>&#10;&#10;<p>注意：<code>word1</code> 和 <code>word2</code> 是有可能相同的，并且它们将分别表示为列表中 <strong>两个独立的单词</strong> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>wordsDict = [&quot;practice&quot;, &quot;makes&quot;, &quot;perfect&quot;, &quot;coding&quot;, &quot;makes&quot;], word1 = &quot;makes&quot;, word2 = &quot;coding&quot;&#10;<strong>输出：</strong>1&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>wordsDict = [&quot;practice&quot;, &quot;makes&quot;, &quot;perfect&quot;, &quot;coding&quot;, &quot;makes&quot;], word1 = &quot;makes&quot;, word2 = &quot;makes&quot;&#10;<strong>输出：</strong>3&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= wordsDict.length &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>1 &lt;= wordsDict[i].length &lt;= 10</code></li>&#10;	<li><code>wordsDict[i]</code> 由小写英文字母组成</li>&#10;	<li><code>word1</code> 和 <code>word2</code> 都在 <code>wordsDict</code> 中</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：分情况讨论 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
  <mi>o</mi>
  <mi>r</mi>
  <mi>d</mi>
  <mn>1</mn>
</math></span> 可以等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
  <mi>o</mi>
  <mi>r</mi>
  <mi>d</mi>
  <mn>2</mn>
</math></span>，此时最短距离是同一单词相邻两次出现的间距；否则仍是两个词最近出现之差。</p>
<p>分情况维护最近下标：相同则只记上一次出现，不同则分别更新。</p>
</blockquote>
<p>我们首先判断 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">word1</mtext>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">word2</mtext>
</math></span> 是否相等：</p>
<ul>
<li>如果相等，遍历数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">wordsDict</mtext>
</math></span>，找到两个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">word1</mtext>
</math></span> 的下标 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span>，求 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>&#x2212;</mo>
  <mi>j</mi>
</math></span> 的最小值。</li>
<li>如果不相等，遍历数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">wordsDict</mtext>
</math></span>，找到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">word1</mtext>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">word2</mtext>
</math></span> 的下标 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span>，求 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>&#x2212;</mo>
  <mi>j</mi>
</math></span> 的最小值。</li>
</ul>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">wordsDict</mtext>
</math></span> 的长度。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func shortestWordDistance(wordsDict []string, word1 string, word2 string) int {</span></span>
<span class="line"><span>	ans := len(wordsDict)</span></span>
<span class="line"><span>	if word1 == word2 {</span></span>
<span class="line"><span>		j := -1</span></span>
<span class="line"><span>		for i, w := range wordsDict {</span></span>
<span class="line"><span>			if w == word1 {</span></span>
<span class="line"><span>				if j != -1 {</span></span>
<span class="line"><span>					ans = min(ans, i-j)</span></span>
<span class="line"><span>				}</span></span>
<span class="line"><span>				j = i</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	} else {</span></span>
<span class="line"><span>		i, j := -1, -1</span></span>
<span class="line"><span>		for k, w := range wordsDict {</span></span>
<span class="line"><span>			if w == word1 {</span></span>
<span class="line"><span>				i = k</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			if w == word2 {</span></span>
<span class="line"><span>				j = k</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			if i != -1 &#x26;&#x26; j != -1 {</span></span>
<span class="line"><span>				ans = min(ans, abs(i-j))</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func abs(x int) int {</span></span>
<span class="line"><span>	if x &#x3C; 0 {</span></span>
<span class="line"><span>		return -x</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return x</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/shortest-word-distance-iii" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0200-0299/0245.Shortest%20Word%20Distance%20III/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-247" tabindex="-1">247. 中心对称数 II 🔒 <a class="header-anchor" href="#q-247" aria-label="Permalink to &quot;247. 中心对称数 II 🔒 {#q-247}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：递归、数组、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定一个整数 <code>n</code> ，返回所有长度为 <code>n</code> 的 <strong>中心对称数</strong> 。你可以以 <strong>任何顺序</strong> 返回答案。</p>&#10;&#10;<p><strong>中心对称数 </strong>是一个数字在旋转了 <code>180</code> 度之后看起来依旧相同的数字（或者上下颠倒地看）。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1:</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>n = 2&#10;<b>输出：</b>[&quot;11&quot;,&quot;69&quot;,&quot;88&quot;,&quot;96&quot;]&#10;</pre>&#10;&#10;<p><strong>示例 2:</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>n = 1&#10;<b>输出：</b>[&quot;0&quot;,&quot;1&quot;,&quot;8&quot;]</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= n &lt;= 14</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：递归 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 的中心对称数由更短的合法串左右加配对数字得到。长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 只有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
  <mo>,</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mn>8</mn>
</math></span>，长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span> 为空串。</p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
  <mi>f</mi>
  <mi>s</mi>
  <mo stretchy="false">(</mo>
  <mi>u</mi>
  <mo stretchy="false">)</mo>
</math></span> 在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
  <mi>f</mi>
  <mi>s</mi>
  <mo stretchy="false">(</mo>
  <mi>u</mi>
  <mo>&#x2212;</mo>
  <mn>2</mn>
  <mo stretchy="false">)</mo>
</math></span> 两侧加 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>11</mn>
  <mo>,</mo>
  <mn>88</mn>
  <mo>,</mo>
  <mn>69</mn>
  <mo>,</mo>
  <mn>96</mn>
</math></span>；仅当 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>u</mi>
  <mo>&#x2260;</mo>
  <mi>n</mi>
</math></span> 时才允许加 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>00</mn>
</math></span>，以免出现前导零。</p>
</blockquote>
<p>若长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，则中心对称数只有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
  <mo>,</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mn>8</mn>
</math></span>；若长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span>，则中心对称数只有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>11</mn>
  <mo>,</mo>
  <mn>69</mn>
  <mo>,</mo>
  <mn>88</mn>
  <mo>,</mo>
  <mn>96</mn>
</math></span>。</p>
<p>我们设计递归函数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
  <mi>f</mi>
  <mi>s</mi>
  <mo stretchy="false">(</mo>
  <mi>u</mi>
  <mo stretchy="false">)</mo>
</math></span>，其返回长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>u</mi>
</math></span> 的中心对称数。答案为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
  <mi>f</mi>
  <mi>s</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。</p>
<p>若 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>u</mi>
</math></span> 为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>，返回包含一个空串的列表，即 <code v-pre>[&quot;&quot;]</code>；若 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>u</mi>
</math></span> 为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，返回列表 <code v-pre>[&quot;0&quot;, &quot;1&quot;, &quot;8&quot;]</code>。</p>
<p>若 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>u</mi>
</math></span> 大于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，我们对长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>u</mi>
  <mo>&#x2212;</mo>
  <mn>2</mn>
</math></span> 的所有中心对称数进行遍历，对于每个中心对称数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
</math></span>，在其左右两侧分别添加 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
  <mo>,</mo>
  <mn>8</mn>
  <mo>,</mo>
  <mn>6</mn>
  <mo>,</mo>
  <mn>9</mn>
</math></span>，即可得到长度为 <code v-pre>u</code> 的中心对称数。</p>
<p>注意，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>u</mi>
  <mo>&#x2260;</mo>
  <mi>n</mi>
</math></span>，我们还可以在中心对称数的左右两侧分别添加 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>。</p>
<p>最终，我们将所有长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 的中心对称数返回即可。</p>
<p>时间复杂度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mn>2</mn>
    <mrow data-mjx-texclass="ORD">
      <mi>n</mi>
      <mo>+</mo>
      <mn>2</mn>
    </mrow>
  </msup>
  <mo stretchy="false">)</mo>
</math></span>。</p>
<p>相似题目：</p>
<ul>
<li><a href="https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0248.Strobogrammatic%20Number%20III/README.md" target="_blank" rel="noopener noreferrer">248. 中心对称数 III 🔒</a></li>
</ul>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func findStrobogrammatic(n int) []string {</span></span>
<span class="line"><span>	var dfs func(int) []string</span></span>
<span class="line"><span>	dfs = func(u int) []string {</span></span>
<span class="line"><span>		if u == 0 {</span></span>
<span class="line"><span>			return []string{""}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if u == 1 {</span></span>
<span class="line"><span>			return []string{"0", "1", "8"}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		var ans []string</span></span>
<span class="line"><span>		pairs := [][]string{{"1", "1"}, {"8", "8"}, {"6", "9"}, {"9", "6"}}</span></span>
<span class="line"><span>		for _, v := range dfs(u - 2) {</span></span>
<span class="line"><span>			for _, p := range pairs {</span></span>
<span class="line"><span>				ans = append(ans, p[0]+v+p[1])</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			if u != n {</span></span>
<span class="line"><span>				ans = append(ans, "0"+v+"0")</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		return ans</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return dfs(n)</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/strobogrammatic-number-ii" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0200-0299/0247.Strobogrammatic%20Number%20II/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-248" tabindex="-1">248. 中心对称数 III 🔒 <a class="header-anchor" href="#q-248" aria-label="Permalink to &quot;248. 中心对称数 III 🔒 {#q-248}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="困难">困难</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：递归、数组、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定两个字符串 low 和 high 表示两个整数 <code>low</code> 和 <code>high</code> ，其中 <code>low &lt;= high</code> ，返回 范围 <code>[low, high]</code> 内的 <strong>「中心对称数」</strong>总数  。</p>&#10;&#10;<p><strong>中心对称数 </strong>是一个数字在旋转了 <code>180</code> 度之后看起来依旧相同的数字（或者上下颠倒地看）。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> low = &quot;50&quot;, high = &quot;100&quot;&#10;<strong>输出:</strong> 3 &#10;</pre>&#10;&#10;<p><strong>示例 2:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> low = &quot;0&quot;, high = &quot;0&quot;&#10;<strong>输出:</strong> 1&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示:</strong></p>&#10;&#10;<p></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= low.length, high.length &lt;= 15</code></li>&#10;	<li><code>low</code> 和 <code>high</code> 只包含数字</li>&#10;	<li><code>low &lt;= high</code></li>&#10;	<li><code>low</code> and <code>high</code> 不包含任何前导零，除了零本身。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：递归 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>区间内逐个数判定中心对称偏慢。与上一题相同，按长度生成全部中心对称数，再判断是否落在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mtext mathvariant="italic">low</mtext>
  <mo>,</mo>
  <mtext mathvariant="italic">high</mtext>
  <mo stretchy="false">]</mo>
</math></span>。</p>
<p>长度从 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mtext mathvariant="italic">low</mtext>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
</math></span> 到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mtext mathvariant="italic">high</mtext>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
</math></span> 枚举，生成后转整数比较即可。</p>
</blockquote>
<p>若长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，则中心对称数只有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
  <mo>,</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mn>8</mn>
</math></span>；若长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span>，则中心对称数只有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>11</mn>
  <mo>,</mo>
  <mn>69</mn>
  <mo>,</mo>
  <mn>88</mn>
  <mo>,</mo>
  <mn>96</mn>
</math></span>。</p>
<p>我们设计递归函数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
  <mi>f</mi>
  <mi>s</mi>
  <mo stretchy="false">(</mo>
  <mi>u</mi>
  <mo stretchy="false">)</mo>
</math></span>，其返回长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>u</mi>
</math></span> 的中心对称数。</p>
<p>若 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>u</mi>
</math></span> 为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>，返回包含一个空串的列表，即 <code v-pre>[&quot;&quot;]</code>；若 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>u</mi>
</math></span> 为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，返回列表 <code v-pre>[&quot;0&quot;, &quot;1&quot;, &quot;8&quot;]</code>。</p>
<p>若 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>u</mi>
</math></span> 大于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，我们对长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>u</mi>
  <mo>&#x2212;</mo>
  <mn>2</mn>
</math></span> 的所有中心对称数进行遍历，对于每个中心对称数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
</math></span>，在其左右两侧分别添加 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
  <mo>,</mo>
  <mn>8</mn>
  <mo>,</mo>
  <mn>6</mn>
  <mo>,</mo>
  <mn>9</mn>
</math></span>，即可得到长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>u</mi>
</math></span> 的中心对称数。</p>
<p>注意，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>u</mi>
  <mo>&#x2260;</mo>
  <mi>n</mi>
</math></span>，我们还可以在中心对称数的左右两侧分别添加 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>。</p>
<p>设 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>l</mi>
  <mi>o</mi>
  <mi>w</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>h</mi>
  <mi>i</mi>
  <mi>g</mi>
  <mi>h</mi>
</math></span> 的长度分别为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>b</mi>
</math></span>。</p>
<p>接下来，我们在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mi>a</mi>
  <mo>,</mo>
  <mo>.</mo>
  <mo>.</mo>
  <mi>b</mi>
  <mo stretchy="false">]</mo>
</math></span> 范围内遍历所有长度，对于每个长度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span>，我们获取所有中心对称数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
  <mi>f</mi>
  <mi>s</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，然后判断是否在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mi>l</mi>
  <mi>o</mi>
  <mi>w</mi>
  <mo>,</mo>
  <mi>h</mi>
  <mi>i</mi>
  <mi>g</mi>
  <mi>h</mi>
  <mo stretchy="false">]</mo>
</math></span> 范围内，若在，答案加一。</p>
<p>时间复杂度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mn>2</mn>
    <mrow data-mjx-texclass="ORD">
      <mi>n</mi>
      <mo>+</mo>
      <mn>2</mn>
    </mrow>
  </msup>
  <mo>&#xD7;</mo>
  <mi>log</mi>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。</p>
<p>相似题目：</p>
<ul>
<li><a href="https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0247.Strobogrammatic%20Number%20II/README.md" target="_blank" rel="noopener noreferrer">247. 中心对称数 II</a></li>
</ul>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func strobogrammaticInRange(low string, high string) int {</span></span>
<span class="line"><span>	n := 0</span></span>
<span class="line"><span>	var dfs func(int) []string</span></span>
<span class="line"><span>	dfs = func(u int) []string {</span></span>
<span class="line"><span>		if u == 0 {</span></span>
<span class="line"><span>			return []string{""}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if u == 1 {</span></span>
<span class="line"><span>			return []string{"0", "1", "8"}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		var ans []string</span></span>
<span class="line"><span>		pairs := [][]string{{"1", "1"}, {"8", "8"}, {"6", "9"}, {"9", "6"}}</span></span>
<span class="line"><span>		for _, v := range dfs(u - 2) {</span></span>
<span class="line"><span>			for _, p := range pairs {</span></span>
<span class="line"><span>				ans = append(ans, p[0]+v+p[1])</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			if u != n {</span></span>
<span class="line"><span>				ans = append(ans, "0"+v+"0")</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		return ans</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	a, b := len(low), len(high)</span></span>
<span class="line"><span>	l, _ := strconv.Atoi(low)</span></span>
<span class="line"><span>	r, _ := strconv.Atoi(high)</span></span>
<span class="line"><span>	ans := 0</span></span>
<span class="line"><span>	for n = a; n &#x3C;= b; n++ {</span></span>
<span class="line"><span>		for _, s := range dfs(n) {</span></span>
<span class="line"><span>			v, _ := strconv.Atoi(s)</span></span>
<span class="line"><span>			if l &#x3C;= v &#x26;&#x26; v &#x3C;= r {</span></span>
<span class="line"><span>				ans++</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/strobogrammatic-number-iii" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0200-0299/0248.Strobogrammatic%20Number%20III/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-293" tabindex="-1">293. 翻转游戏 🔒 <a class="header-anchor" href="#q-293" aria-label="Permalink to &quot;293. 翻转游戏 🔒 {#q-293}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>你和朋友玩一个叫做「翻转游戏」的游戏。游戏规则如下：</p>&#10;&#10;<p>给你一个字符串 <code>currentState</code> ，其中只含 <code>'+'</code> 和 <code>'-'</code> 。你和朋友轮流将 <strong>连续 </strong>的两个 <code>&quot;++&quot;</code> 反转成 <code>&quot;--&quot;</code> 。当一方无法进行有效的翻转时便意味着游戏结束，则另一方获胜。</p>&#10;&#10;<p>计算并返回 <strong>一次有效操作</strong> 后，字符串 <code>currentState</code> 所有的可能状态，返回结果可以按 <strong>任意顺序</strong> 排列。如果不存在可能的有效操作，请返回一个空列表 <code>[]</code> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>currentState = &quot;++++&quot;&#10;<strong>输出：</strong>[&quot;--++&quot;,&quot;+--+&quot;,&quot;++--&quot;]&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>currentState = &quot;+&quot;&#10;<strong>输出：</strong>[]&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= currentState.length &lt;= 500</code></li>&#10;	<li><code>currentState[i]</code> 不是 <code>'+'</code> 就是 <code>'-'</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：遍历 + 模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>一步是把某一处连续两个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo>+</mo>
</math></span> 翻成 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo>&#x2212;</mo>
</math></span>。扫描相邻对，遇到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo>+</mo>
  <mo>+</mo>
</math></span> 则翻转为一种后继并还原，收集全部可能。</p>
</blockquote>
<p>我们遍历字符串，如果当前字符和下一个字符都是 <code v-pre>+</code>，那么我们就将这两个字符变成 <code v-pre>-</code>，然后将结果加入到结果数组中，再将这两个字符变回 <code v-pre>+</code>。</p>
<p>遍历结束后，返回结果数组即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>2</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 是字符串长度。忽略答案数组的空间复杂度，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span> 或 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func generatePossibleNextMoves(currentState string) (ans []string) {</span></span>
<span class="line"><span>	s := []byte(currentState)</span></span>
<span class="line"><span>	for i := 0; i &#x3C; len(s)-1; i++ {</span></span>
<span class="line"><span>		if s[i] == '+' &#x26;&#x26; s[i+1] == '+' {</span></span>
<span class="line"><span>			s[i], s[i+1] = '-', '-'</span></span>
<span class="line"><span>			ans = append(ans, string(s))</span></span>
<span class="line"><span>			s[i], s[i+1] = '+', '+'</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/flip-game" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0200-0299/0293.Flip%20Game/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-434" tabindex="-1">434. 字符串中的单词数 <a class="header-anchor" href="#q-434" aria-label="Permalink to &quot;434. 字符串中的单词数 {#q-434}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>2 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>统计字符串中的单词个数，这里的单词指的是连续的不是空格的字符。</p>&#10;&#10;<p>请注意，你可以假定字符串里不包括任何不可打印的字符。</p>&#10;&#10;<p><strong>示例:</strong></p>&#10;&#10;<pre><strong>输入:</strong> &quot;Hello, my name is John&quot;&#10;<strong>输出:</strong> 5&#10;<strong>解释: </strong>这里的单词是指连续的不是空格的字符，所以 &quot;Hello,&quot; 算作 1 个单词。&#10;</pre></div>
</details>
<details class="details custom-block"><summary>方法一：字符串分割 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>段由空格分隔。手写扫描要处理首尾与连续空格； <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="monospace">split</mtext>
</math></span> 默认按空白切开并丢掉空段，直接得到段数。</p>
<p>语言库一次遍历即可，适合作为第一解。</p>
</blockquote>
<p>我们将字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">s</mtext>
</math></span> 按照空格进行分割，然后统计不为空的单词个数。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">s</mtext>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func countSegments(s string) int {</span></span>
<span class="line"><span>	ans := 0</span></span>
<span class="line"><span>	for _, t := range strings.Split(s, " ") {</span></span>
<span class="line"><span>		if len(t) > 0 {</span></span>
<span class="line"><span>			ans++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<details class="details custom-block"><summary>方法二：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>方法一分配了单词列表。若只计数，遇到「非空格且前一格是空格（或位于开头）」即新段开始，额外空间降为常数。</p>
</blockquote>
<p>我们也可以直接遍历字符串的每个字符 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext>s[i]</mtext>
</math></span>，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext>s[i]</mtext>
</math></span> 不是空格且 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext>s[i-1]</mtext>
</math></span> 是空格或者 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>=</mo>
  <mn>0</mn>
</math></span>，那么就说明 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext>s[i]</mtext>
</math></span> 是一个新的单词的开始，我们就将答案加一。</p>
<p>遍历结束后，返回答案即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">s</mtext>
</math></span> 的长度。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func countSegments(s string) int {</span></span>
<span class="line"><span>	ans := 0</span></span>
<span class="line"><span>	for i, c := range s {</span></span>
<span class="line"><span>		if c != ' ' &#x26;&#x26; (i == 0 || s[i-1] == ' ') {</span></span>
<span class="line"><span>			ans++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/number-of-segments-in-a-string" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0400-0499/0434.Number%20of%20Segments%20in%20a%20String/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-459" tabindex="-1">459. 重复的子字符串 <a class="header-anchor" href="#q-459" aria-label="Permalink to &quot;459. 重复的子字符串 {#q-459}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串、字符串匹配、KMP 算法、扩展 KMP</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定一个非空的字符串 <code>s</code> ，检查是否可以通过由它的一个子串重复多次构成。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> s = &quot;abab&quot;&#10;<strong>输出:</strong> true&#10;<strong>解释:</strong> 可由子串 &quot;ab&quot; 重复两次构成。&#10;</pre>&#10;&#10;<p><strong>示例 2:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> s = &quot;aba&quot;&#10;<strong>输出:</strong> false&#10;</pre>&#10;&#10;<p><strong>示例 3:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> s = &quot;abcabcabcabc&quot;&#10;<strong>输出:</strong> true&#10;<strong>解释:</strong> 可由子串 &quot;abc&quot; 重复四次构成。 (或子串 &quot;abcabc&quot; 重复两次构成。)&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><b>提示：</b></p>&#10;&#10;<p></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>&#10;	<li><code>s</code> 由小写英文字母组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：双倍字符串 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>判断 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 是否由某一真前缀重复而成。枚举前缀长度并比较是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>2</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span>。</p>
<p>构造 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mo>+</mo>
  <mi>s</mi>
</math></span>，从下标 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 起查找 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>：若第一次出现的位置小于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span>，说明 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 在拼接串内部对齐，即存在周期。</p>
<p>查找从 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 开始是为了避开开头的平凡匹配；位置等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 表示只在正中间对齐，没有更小周期。</p>
</blockquote>
<p>若长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 的字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 由 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span> 个重复子串组成，将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 拼接在自身上，得到字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mi>s</mi>
</math></span>，长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
  <mi>n</mi>
</math></span>，此时若从下标 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 开始查找 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>，那么查找到的下标一定小于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的长度。</p>
<p>若长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 的字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 不由重复子串组成，将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 拼接在自身上，得到字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mi>s</mi>
</math></span>，长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
  <mi>n</mi>
</math></span>，此时若从下标 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 开始查找 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>，那么查找到的下标一定等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的长度。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func repeatedSubstringPattern(s string) bool {</span></span>
<span class="line"><span>	return strings.Index(s[1:]+s, s) &#x3C; len(s)-1</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/repeated-substring-pattern" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0400-0499/0459.Repeated%20Substring%20Pattern/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-468" tabindex="-1">468. 验证IP地址 <a class="header-anchor" href="#q-468" aria-label="Permalink to &quot;468. 验证IP地址 {#q-468}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定一个字符串 <code>queryIP</code>。如果是有效的 IPv4 地址，返回 <code>&quot;IPv4&quot;</code> ；如果是有效的 IPv6 地址，返回 <code>&quot;IPv6&quot;</code> ；如果不是上述类型的 IP 地址，返回 <code>&quot;Neither&quot;</code> 。</p>&#10;&#10;<p><strong>有效的IPv4地址</strong> 是 <code>“x1.x2.x3.x4”</code> 形式的IP地址。 其中 <code>0 &lt;= x<sub>i</sub> &lt;= 255</code> 且 <code>x<sub>i</sub></code> <strong>不能包含</strong> 前导零。例如: <code>“192.168.1.1”</code> 、 <code>“192.168.1.0”</code> 为有效IPv4地址， <code>“192.168.01.1”</code> 为无效IPv4地址; <code>“192.168.1.00”</code> 、 <code>“192.168@1.1”</code> 为无效IPv4地址。</p>&#10;&#10;<p><strong>一个有效的IPv6地址 </strong>是一个格式为<code>“x1:x2:x3:x4:x5:x6:x7:x8”</code> 的IP地址，其中:</p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= x<sub>i</sub>.length &lt;= 4</code></li>&#10;	<li><code>x<sub>i</sub></code> 是一个 <strong>十六进制字符串</strong> ，可以包含数字、小写英文字母( <code>'a'</code> 到 <code>'f'</code> )和大写英文字母( <code>'A'</code> 到 <code>'F'</code> )。</li>&#10;	<li>在 <code>x<sub>i</sub></code> 中允许前导零。</li>&#10;</ul>&#10;&#10;<p>例如 <code>&quot;2001:0db8:85a3:0000:0000:8a2e:0370:7334&quot;</code> 和 <code>&quot;2001:db8:85a3:0:0:8A2E:0370:7334&quot;</code> 是有效的 IPv6 地址，而 <code>&quot;2001:0db8:85a3::8A2E:037j:7334&quot;</code> 和 <code>&quot;02001:0db8:85a3:0000:0000:8a2e:0370:7334&quot;</code> 是无效的 IPv6 地址。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>queryIP = &quot;172.16.254.1&quot;&#10;<strong>输出：</strong>&quot;IPv4&quot;&#10;<strong>解释：</strong>有效的 IPv4 地址，返回 &quot;IPv4&quot;&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>queryIP = &quot;2001:0db8:85a3:0:0:8A2E:0370:7334&quot;&#10;<strong>输出：</strong>&quot;IPv6&quot;&#10;<strong>解释：</strong>有效的 IPv6 地址，返回 &quot;IPv6&quot;&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>queryIP = &quot;256.256.256.256&quot;&#10;<strong>输出：</strong>&quot;Neither&quot;&#10;<strong>解释：</strong>既不是 IPv4 地址，又不是 IPv6 地址&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>queryIP</code> 仅由英文字母，数字，字符 <code>'.'</code> 和 <code>':'</code> 组成。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>要区分 IPv4、IPv6 与非法。正则可以写，但前导零、空段、字符集等边界更容易在拆分后逐段检查。</p>
<p>按 <code v-pre>.</code> 分成 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>4</mn>
</math></span> 段判 IPv4：禁止前导零，必须是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>– <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>255</mn>
</math></span> 的数字。按 <code v-pre>:</code> 分成 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>8</mn>
</math></span> 段判 IPv6：长度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>– <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>4</mn>
</math></span> 且均为十六进制。都不满足则 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="monospace">Neither</mtext>
</math></span>。</p>
<p>先 IPv4 再 IPv6，两种格式的分隔符不同，不会同时成立。空段会在长度或 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="monospace">isdigit</mtext>
</math></span> 检查中失败。</p>
</blockquote>
<p>我们可以定义两个函数 <code v-pre>isIPv4</code> 和 <code v-pre>isIPv6</code> 来判断一个字符串是否是有效的 IPv4 地址和 IPv6 地址。</p>
<p>函数 <code v-pre>isIPv4</code> 的实现如下：</p>
<ol>
<li>我们首先判断字符串 <code v-pre>s</code> 是否以 <code v-pre>.</code> 结尾，如果是的话，说明 <code v-pre>s</code> 不是一个有效的 IPv4 地址，直接返回 <code v-pre>false</code>。</li>
<li>然后我们将字符串 <code v-pre>s</code> 以 <code v-pre>.</code> 分割成一个字符串数组 <code v-pre>ss</code>，如果 <code v-pre>ss</code> 的长度不等于 <code v-pre>4</code>，说明 <code v-pre>s</code> 不是一个有效的 IPv4 地址，直接返回 <code v-pre>false</code>。</li>
<li>对于数组 <code v-pre>ss</code> 中的每个字符串 <code v-pre>t</code>，我们判断：
<ul>
<li>如果 <code v-pre>t</code> 的长度大于 <code v-pre>1</code> 且 <code v-pre>t</code> 的第一个字符是 <code v-pre>0</code>，说明 <code v-pre>t</code> 不是一个有效的 IPv4 地址，直接返回 <code v-pre>false</code>。</li>
<li>如果 <code v-pre>t</code> 不是一个数字或者 <code v-pre>t</code> 不在 <code v-pre>0</code> 到 <code v-pre>255</code> 的范围内，说明 <code v-pre>t</code> 不是一个有效的 IPv4 地址，直接返回 <code v-pre>false</code>。</li>
</ul>
</li>
<li>如果上述条件都不满足，说明 <code v-pre>s</code> 是一个有效的 IPv4 地址，返回 <code v-pre>true</code>。</li>
</ol>
<p>函数 <code v-pre>isIPv6</code> 的实现如下：</p>
<ol>
<li>我们首先判断字符串 <code v-pre>s</code> 是否以 <code v-pre>:</code> 结尾，如果是的话，说明 <code v-pre>s</code> 不是一个有效的 IPv6 地址，直接返回 <code v-pre>false</code>。</li>
<li>然后我们将字符串 <code v-pre>s</code> 以 <code v-pre>:</code> 分割成一个字符串数组 <code v-pre>ss</code>，如果 <code v-pre>ss</code> 的长度不等于 <code v-pre>8</code>，说明 <code v-pre>s</code> 不是一个有效的 IPv6 地址，直接返回 <code v-pre>false</code>。</li>
<li>对于数组 <code v-pre>ss</code> 中的每个字符串 <code v-pre>t</code>，我们判断：
<ul>
<li>如果 <code v-pre>t</code> 的长度小于 <code v-pre>1</code> 或大于 <code v-pre>4</code>，说明 <code v-pre>t</code> 不是一个有效的 IPv6 地址，直接返回 <code v-pre>false</code>。</li>
<li>如果 <code v-pre>t</code> 中的字符不全是 <code v-pre>0</code> 到 <code v-pre>9</code> 和 <code v-pre>a</code> 到 <code v-pre>f</code>（不区分大小写），说明 <code v-pre>t</code> 不是一个有效的 IPv6 地址，直接返回 <code v-pre>false</code>。</li>
</ul>
</li>
<li>如果上述条件都不满足，说明 <code v-pre>s</code> 是一个有效的 IPv6 地址，返回 <code v-pre>true</code>。</li>
</ol>
<p>最后，我们调用 <code v-pre>isIPv4</code> 和 <code v-pre>isIPv6</code> 函数判断 <code v-pre>queryIP</code> 是不是一个有效的 IPv4 地址或 IPv6 地址，如果都不是，返回 <code v-pre>Neither</code>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <code v-pre>queryIP</code> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func validIPAddress(queryIP string) string {</span></span>
<span class="line"><span>	if isIPv4(queryIP) {</span></span>
<span class="line"><span>		return "IPv4"</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	if isIPv6(queryIP) {</span></span>
<span class="line"><span>		return "IPv6"</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return "Neither"</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func isIPv4(s string) bool {</span></span>
<span class="line"><span>	if strings.HasSuffix(s, ".") {</span></span>
<span class="line"><span>		return false</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	ss := strings.Split(s, ".")</span></span>
<span class="line"><span>	if len(ss) != 4 {</span></span>
<span class="line"><span>		return false</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for _, t := range ss {</span></span>
<span class="line"><span>		if len(t) == 0 || (len(t) > 1 &#x26;&#x26; t[0] == '0') {</span></span>
<span class="line"><span>			return false</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		x := convert(t)</span></span>
<span class="line"><span>		if x &#x3C; 0 || x > 255 {</span></span>
<span class="line"><span>			return false</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return true</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func isIPv6(s string) bool {</span></span>
<span class="line"><span>	if strings.HasSuffix(s, ":") {</span></span>
<span class="line"><span>		return false</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	ss := strings.Split(s, ":")</span></span>
<span class="line"><span>	if len(ss) != 8 {</span></span>
<span class="line"><span>		return false</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for _, t := range ss {</span></span>
<span class="line"><span>		if len(t) &#x3C; 1 || len(t) > 4 {</span></span>
<span class="line"><span>			return false</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		for _, c := range t {</span></span>
<span class="line"><span>			if !unicode.IsDigit(c) &#x26;&#x26; !strings.ContainsRune("0123456789abcdefABCDEF", c) {</span></span>
<span class="line"><span>				return false</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return true</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func convert(s string) int {</span></span>
<span class="line"><span>	x := 0</span></span>
<span class="line"><span>	for _, c := range s {</span></span>
<span class="line"><span>		if !unicode.IsDigit(c) {</span></span>
<span class="line"><span>			return -1</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		x = x*10 + int(c-'0')</span></span>
<span class="line"><span>		if x > 255 {</span></span>
<span class="line"><span>			return x</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return x</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/validate-ip-address" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0400-0499/0468.Validate%20IP%20Address/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-482" tabindex="-1">482. 密钥格式化 <a class="header-anchor" href="#q-482" aria-label="Permalink to &quot;482. 密钥格式化 {#q-482}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定一个许可密钥字符串 <code>s</code>，仅由字母、数字字符和破折号组成。字符串由 <code>n</code> 个破折号分成 <code>n + 1</code> 组。你也会得到一个整数 <code>k</code> 。</p>&#10;&#10;<p>我们想要重新格式化字符串 <code>s</code>，使每一组包含 <code>k</code> 个字符，除了第一组，它可以比 <code>k</code> 短，但仍然必须包含至少一个字符。此外，两组之间必须插入破折号，并且应该将所有小写字母转换为大写字母。</p>&#10;&#10;<p>返回 <em>重新格式化的许可密钥</em> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>S = &quot;5F3Z-2e-9-w&quot;, k = 4&#10;<strong>输出：</strong>&quot;5F3Z-2E9W&quot;&#10;<strong>解释：</strong>字符串 S 被分成了两个部分，每部分 4 个字符；&#10;     注意，两个额外的破折号需要删掉。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>S = &quot;2-5g-3-J&quot;, k = 2&#10;<strong>输出：</strong>&quot;2-5G-3J&quot;&#10;<strong>解释：</strong>字符串 S 被分成了 3 个部分，按照前面的规则描述，第一部分的字符可以少于给定的数量，其余部分皆为 2 个字符。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示:</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>s</code> 只包含字母、数字和破折号 <code>'-'</code>.</li>&#10;	<li><code>1 &lt;= k &lt;= 10<sup>4</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>去掉旧破折号后，从右每 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 个字符一组，第一组可以更短，字母须大写。从右扫描再反转也可以，但要先知道第一组长度。</p>
<p>有效字符个数对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 取模得到第一组长度（模为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span> 则整组为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span>）。从左写入大写，计数用尽就加破折号并重置为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span>，最后去掉可能多写的尾部破折号。</p>
<p>第一组长度先算出来，从左输出就能保持「首组较短」而不用二次反转。</p>
</blockquote>
<p>我们先统计出字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 中除去破折号之外的字符个数，并对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 取模，得到第一组字符的个数。如果为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>，则第一组字符个数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span>，否则为取模的结果。</p>
<p>接着我们遍历字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>，对于每个字符，如果是破折号，则跳过；否则将其转换为大写字母，并将其加入答案字符串中。同时，我们维护一个计数器 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span>，表示当前组还剩余的字符个数，当 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 减为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span> 时，我们需要更新 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span>，并且如果当前字符不是最后一个字符，我们需要在答案字符串中加入一个破折号。</p>
<p>最后，我们移除答案字符串末尾的破折号，并返回答案字符串。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的长度。忽略答案字符串的空间消耗，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func licenseKeyFormatting(s string, k int) string {</span></span>
<span class="line"><span>	n := len(s)</span></span>
<span class="line"><span>	cnt := (n - strings.Count(s, "-")) % k</span></span>
<span class="line"><span>	if cnt == 0 {</span></span>
<span class="line"><span>		cnt = k</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>	var ans strings.Builder</span></span>
<span class="line"><span>	for i := 0; i &#x3C; n; i++ {</span></span>
<span class="line"><span>		c := s[i]</span></span>
<span class="line"><span>		if c == '-' {</span></span>
<span class="line"><span>			continue</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if cnt == 0 {</span></span>
<span class="line"><span>			cnt = k</span></span>
<span class="line"><span>			ans.WriteByte('-')</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		ans.WriteRune(unicode.ToUpper(rune(c)))</span></span>
<span class="line"><span>		cnt--</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>	return ans.String()</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/license-key-formatting" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0400-0499/0482.License%20Key%20Formatting/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-520" tabindex="-1">520. 检测大写字母 <a class="header-anchor" href="#q-520" aria-label="Permalink to &quot;520. 检测大写字母 {#q-520}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>我们定义，在以下情况时，单词的大写用法是正确的：</p>&#10;&#10;<ul>&#10;	<li>全部字母都是大写，比如 <code>&quot;USA&quot;</code> 。</li>&#10;	<li>所有字母都不是大写，比如 <code>&quot;leetcode&quot;</code> 。</li>&#10;	<li>只有首字母大写， 比如 <code>&quot;Google&quot;</code> 。</li>&#10;</ul>&#10;&#10;<p>给你一个字符串 <code>word</code> 。如果大写用法正确，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>word = &quot;USA&quot;&#10;<strong>输出：</strong>true&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>word = &quot;FlaG&quot;&#10;<strong>输出：</strong>false&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= word.length &lt;= 100</code></li>&#10;	<li><code>word</code> 由小写和大写英文字母组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：统计大写字母的个数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>合法大小写只有三种：全小写、全大写、或仅首字母大写。扫描一遍统计大写个数即可区分。</p>
<p>大写个数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span> 或等于长度，或恰好为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 且首字母大写，三者之一即合法。无需多次正则或复制字符串。</p>
</blockquote>
<p>我们可以统计字符串中大写字母的个数，然后根据大写字母的个数判断是否符合题目要求。</p>
<ul>
<li>如果大写字母的个数为 0 或者等于字符串的长度，那么返回 <code v-pre>true</code>。</li>
<li>如果大写字母的个数为 1 并且第一个字母是大写字母，那么返回 <code v-pre>true</code>。</li>
<li>否则返回 <code v-pre>false</code>。</li>
</ul>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <code v-pre>word</code> 的长度。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func detectCapitalUse(word string) bool {</span></span>
<span class="line"><span>	cnt := 0</span></span>
<span class="line"><span>	for _, c := range word {</span></span>
<span class="line"><span>		if unicode.IsUpper(c) {</span></span>
<span class="line"><span>			cnt++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return cnt == 0 || cnt == len(word) || (cnt == 1 &#x26;&#x26; unicode.IsUpper(rune(word[0])))</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/detect-capital" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0500-0599/0520.Detect%20Capital/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-521" tabindex="-1">521. 最长特殊序列 Ⅰ <a class="header-anchor" href="#q-521" aria-label="Permalink to &quot;521. 最长特殊序列 Ⅰ {#q-521}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你两个字符串 <code>a</code> 和 <code>b</code>，请返回 <em>这两个字符串中 <strong>最长的特殊序列</strong> </em> 的长度。如果不存在，则返回 <code>-1</code> 。</p>&#10;&#10;<p><strong>「最长特殊序列」</strong> 定义如下：该序列为 <strong>某字符串独有的最长<span>子序列</span>（即不能是其他字符串的子序列）</strong> 。</p>&#10;&#10;<p>字符串 <code>s</code> 的子序列是在从 <code>s</code> 中删除任意数量的字符后可以获得的字符串。</p>&#10;&#10;<ul>&#10;	<li>例如，<code>&quot;abc&quot;</code> 是 <code>&quot;aebdc&quot;</code> 的子序列，因为删除 <code>&quot;a<em><strong>e</strong></em>b<strong><em>d</em></strong>c&quot;</code> 中斜体加粗的字符可以得到 <code>&quot;abc&quot;</code> 。 <code>&quot;aebdc&quot;</code> 的子序列还包括 <code>&quot;aebdc&quot;</code> 、 <code>&quot;aeb&quot;</code> 和 <code>&quot;&quot;</code> (空字符串)。</li>&#10;</ul>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> a = &quot;aba&quot;, b = &quot;cdc&quot;&#10;<strong>输出:</strong> 3&#10;<strong>解释:</strong> 最长特殊序列可为 &quot;aba&quot; (或 &quot;cdc&quot;)，两者均为自身的子序列且不是对方的子序列。</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>a = &quot;aaa&quot;, b = &quot;bbb&quot;&#10;<strong>输出：</strong>3&#10;<strong>解释:</strong> 最长特殊序列是 &quot;aaa&quot; 和 &quot;bbb&quot; 。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>a = &quot;aaa&quot;, b = &quot;aaa&quot;&#10;<strong>输出：</strong>-1&#10;<strong>解释:</strong> 字符串 a 的每个子序列也是字符串 b 的每个子序列。同样，字符串 b 的每个子序列也是字符串 a 的子序列。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= a.length, b.length &lt;= 100</code></li>&#10;	<li><code>a</code> 和 <code>b</code> 由小写英文字母组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：脑筋急转弯 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>子序列通过删字符得到。两串若完全相同，删完后仍彼此是对方的子序列，不存在「独有」的非空子序列。</p>
<p>若两串不等，较长者本身不可能是较短者的子序列，其长度就是最长独有子序列。比较长度并判断相等即可，不必枚举子序列。</p>
</blockquote>
<p>如果字符串 <code v-pre>a</code> 和 <code v-pre>b</code> 相等，那么它们没有特殊序列，返回 <code v-pre>-1</code>；否则，返回长度较长的字符串的长度。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <code v-pre>a</code> 和 <code v-pre>b</code> 中较长的字符串的长度。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func findLUSlength(a string, b string) int {</span></span>
<span class="line"><span>	if a == b {</span></span>
<span class="line"><span>		return -1</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	if len(a) > len(b) {</span></span>
<span class="line"><span>		return len(a)</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return len(b)</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/longest-uncommon-subsequence-i" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0500-0599/0521.Longest%20Uncommon%20Subsequence%20I/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-544" tabindex="-1">544. 输出比赛匹配对 🔒 <a class="header-anchor" href="#q-544" aria-label="Permalink to &quot;544. 输出比赛匹配对 🔒 {#q-544}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：递归、字符串、模拟</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p> </p>&#10;&#10;<p>在 NBA 季后赛期间，我们总是安排相对强大的球队与相对弱小的球队比赛，就像让排名第 <code>1</code> 的球队与排名第 <code>n</code> 的球队比赛一样，这是一种使比赛更加有趣的好策略。</p>&#10;&#10;<p>现给定 <code>n</code> 支球队，请以字符串的形式返回它们的最终的比赛匹配方案。</p>&#10;&#10;<p>这 <code>n</code> 支球队从 <code>1</code> 到 <code>n</code> 进行标记，代表它们的初始排名（即，排名 <code>1</code> 的是最强的球队，排名 <code>n</code> 的是最弱的球队）。</p>&#10;&#10;<p>我们将使用括号 <code>'('</code> 和 <code>')'</code> 以及逗号 <code>','</code> 来表示比赛的匹配情况。我们使用括号来表示匹配，逗号来表示分组。在每一轮的匹配过程中，你总是需要遵循使相对强大的球队与相对弱小的球队配对的策略。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> n = 4&#10;<strong>输出:</strong> &quot;((1,4),(2,3))&quot;&#10;<strong>解释:</strong> &#10;在第一轮，我们将队伍 1 和 4 配对，2 和 3 配对，以满足将强队和弱队搭配的效果。得到(1,4),(2,3).&#10;在第二轮，(1,4) 和 (2,3) 的赢家需要进行比赛以确定最终赢家，因此需要再在外面加一层括号。&#10;于是最终答案是((1,4),(2,3))。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> n = 8&#10;<strong>输出:</strong> &quot;(((1,8),(4,5)),((2,7),(3,6)))&quot;&#10;<strong>解释:</strong> &#10;第一轮: (1,8),(2,7),(3,6),(4,5)&#10;第二轮: ((1,8),(4,5)),((2,7),(3,6))&#10;第三轮 (((1,8),(4,5)),((2,7),(3,6)))&#10;由于第三轮会决出最终胜者，故输出答案为(((1,8),(4,5)),((2,7),(3,6)))。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>n == 2<sup>x</sup></code>，并且 <code>x</code> 在范围 <code>[1, 12]</code> 内。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>对阵按 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span>、 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 如此配对，并递归生成下一轮括号串。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 的幂，模拟即可。</p>
<p>用数组存当前轮的队伍（或已生成的对阵串），每一轮把 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 与 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo>&#x2212;</mo>
  <mi>i</mi>
</math></span> 包成 <code v-pre>(a,b)</code> 写回前半，长度减半，直到只剩一项。</p>
</blockquote>
<p>我们可以用一个长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 的数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 来存储每个队伍的编号，然后模拟比赛的过程。</p>
<p>每一轮比赛，我们将数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 中的前 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 个元素两两配对，然后将胜者的编号存入数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的前 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mrow data-mjx-texclass="ORD">
    <mo>/</mo>
  </mrow>
  <mn>2</mn>
</math></span> 个位置。然后，我们将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 减半，继续进行下一轮比赛，直到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 减半为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，此时数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 中的第一个元素即为最终的比赛匹配方案。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#xD7;</mo>
  <mi>log</mi>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#xD7;</mo>
  <mi>log</mi>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为队伍的数量。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func findContestMatch(n int) string {</span></span>
<span class="line"><span>	s := make([]string, n)</span></span>
<span class="line"><span>	for i := 0; i &#x3C; n; i++ {</span></span>
<span class="line"><span>		s[i] = strconv.Itoa(i + 1)</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for ; n > 1; n >>= 1 {</span></span>
<span class="line"><span>		for i := 0; i &#x3C; n>>1; i++ {</span></span>
<span class="line"><span>			s[i] = fmt.Sprintf("(%s,%s)", s[i], s[n-i-1])</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return s[0]</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/output-contest-matches" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0500-0599/0544.Output%20Contest%20Matches/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-551" tabindex="-1">551. 学生出勤记录 I <a class="header-anchor" href="#q-551" aria-label="Permalink to &quot;551. 学生出勤记录 I {#q-551}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个字符串 <code>s</code> 表示一个学生的出勤记录，其中的每个字符用来标记当天的出勤情况（缺勤、迟到、到场）。记录中只含下面三种字符：</p>&#10;&#10;<ul>&#10;	<li><code>'A'</code>：Absent，缺勤</li>&#10;	<li><code>'L'</code>：Late，迟到</li>&#10;	<li><code>'P'</code>：Present，到场</li>&#10;</ul>&#10;&#10;<p>如果学生能够 <strong>同时</strong> 满足下面两个条件，则可以获得出勤奖励：</p>&#10;&#10;<ul>&#10;	<li>按 <strong>总出勤</strong> 计，学生缺勤（<code>'A'</code>）<strong>严格</strong> 少于两天。</li>&#10;	<li>学生 <strong>不会</strong> 存在 <strong>连续</strong> 3 天或 <strong>连续</strong> 3 天以上的迟到（<code>'L'</code>）记录。</li>&#10;</ul>&#10;&#10;<p>如果学生可以获得出勤奖励，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;PPALLP&quot;&#10;<strong>输出：</strong>true&#10;<strong>解释：</strong>学生缺勤次数少于 2 次，且不存在 3 天或以上的连续迟到记录。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;PPALLL&quot;&#10;<strong>输出：</strong>false&#10;<strong>解释：</strong>学生最后三天连续迟到，所以不满足出勤奖励的条件。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 1000</code></li>&#10;	<li><code>s[i]</code> 为 <code>'A'</code>、<code>'L'</code> 或 <code>'P'</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：字符串遍历 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>合法记录至多一个 <code v-pre>'A'</code>，且不能有连续三个 <code v-pre>'L'</code>。扫描一遍计数即可，无需正则。</p>
<p>统计 <code v-pre>'A'</code> 的个数，并检查是否出现子串 <code v-pre>LLL</code>。两者同时满足则返回真。字符串长度不超过 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1000</mn>
</math></span>，线性扫描足够。</p>
</blockquote>
<p>我们可以遍历字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>，记录字符 <code v-pre>'A'</code> 和字符串 <code v-pre>&quot;LLL&quot;</code> 的出现次数。如果字符 <code v-pre>'A'</code> 的出现次数小于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span>，且字符串 <code v-pre>&quot;LLL&quot;</code> 没有出现过，则可以将该字符串视作记录合法，返回 <code v-pre>true</code>，否则返回 <code v-pre>false</code>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 是字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的长度。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func checkRecord(s string) bool {</span></span>
<span class="line"><span>	return strings.Count(s, "A") &#x3C; 2 &#x26;&#x26; !strings.Contains(s, "LLL")</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/student-attendance-record-i" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0500-0599/0551.Student%20Attendance%20Record%20I/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-657" tabindex="-1">657. 机器人能否返回原点 <a class="header-anchor" href="#q-657" aria-label="Permalink to &quot;657. 机器人能否返回原点 {#q-657}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串、模拟</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>在二维平面上，有一个机器人从原点 <code>(0, 0)</code> 开始。给出它的移动顺序，判断这个机器人在完成移动后是否在<strong> <code>(0, 0)</code> 处结束</strong>。</p>&#10;&#10;<p>移动顺序由字符串 <code>moves</code> 表示。字符 <code>move[i]</code> 表示其第 <code>i</code> 次移动。机器人的有效动作有 <code>R</code>（右），<code>L</code>（左），<code>U</code>（上）和 <code>D</code>（下）。</p>&#10;&#10;<p>如果机器人在完成所有动作后返回原点，则返回 <code>true</code>。否则，返回 <code>false</code>。</p>&#10;&#10;<p><strong>注意：</strong>机器人“面朝”的方向无关紧要。 <code>“R”</code> 将始终使机器人向右移动一次，<code>“L”</code> 将始终向左移动等。此外，假设每次移动机器人的移动幅度相同。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> moves = &quot;UD&quot;&#10;<strong>输出:</strong> true&#10;<strong>解释：</strong>机器人向上移动一次，然后向下移动一次。所有动作都具有相同的幅度，因此它最终回到它开始的原点。因此，我们返回 true。</pre>&#10;&#10;<p><strong>示例 2:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> moves = &quot;LL&quot;&#10;<strong>输出:</strong> false&#10;<strong>解释：</strong>机器人向左移动两次。它最终位于原点的左侧，距原点有两次 “移动” 的距离。我们返回 false，因为它在移动结束时没有返回原点。</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示:</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= moves.length &lt;= 2 * 10<sup>4</sup></code></li>&#10;	<li><code>moves</code> 只包含字符 <code>'U'</code>, <code>'D'</code>, <code>'L'</code> 和 <code>'R'</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：维护坐标 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>判断移动序列是否回到原点，只需净位移为零。</p>
<p>维护坐标 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>,</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span>，按 <code v-pre>UDLR</code> 加减，最后看是否都为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>。</p>
</blockquote>
<p>我们可以维护一个坐标 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>,</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span>，分别表示机器人在水平方向和竖直方向上的移动。</p>
<p>遍历字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">moves</mtext>
</math></span>，根据当前字符的不同，更新坐标 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>,</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span>：</p>
<ul>
<li>如果当前字符是 <code v-pre>'U'</code>，则 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>y</mi>
</math></span> 加 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>；</li>
<li>如果当前字符是 <code v-pre>'D'</code>，则 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>y</mi>
</math></span> 减 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>；</li>
<li>如果当前字符是 <code v-pre>'L'</code>，则 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 减 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>；</li>
<li>如果当前字符是 <code v-pre>'R'</code>，则 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 加 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>。</li>
</ul>
<p>最后，判断 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>y</mi>
</math></span> 是否都为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span> 即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">moves</mtext>
</math></span> 的长度。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func judgeCircle(moves string) bool {</span></span>
<span class="line"><span>	x, y := 0, 0</span></span>
<span class="line"><span>	for _, c := range moves {</span></span>
<span class="line"><span>		switch c {</span></span>
<span class="line"><span>		case 'U':</span></span>
<span class="line"><span>			y++</span></span>
<span class="line"><span>		case 'D':</span></span>
<span class="line"><span>			y--</span></span>
<span class="line"><span>		case 'L':</span></span>
<span class="line"><span>			x--</span></span>
<span class="line"><span>		case 'R':</span></span>
<span class="line"><span>			x++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return x == 0 &#x26;&#x26; y == 0</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/robot-return-to-origin" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0600-0699/0657.Robot%20Return%20to%20Origin/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-686" tabindex="-1">686. 重复叠加字符串匹配 <a class="header-anchor" href="#q-686" aria-label="Permalink to &quot;686. 重复叠加字符串匹配 {#q-686}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串、字符串匹配、KMP 算法、Boyer–Moore 算法、扩展 KMP</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定两个字符串 <code>a</code> 和 <code>b</code>，寻找重复叠加字符串 <code>a</code> 的最小次数，使得字符串 <code>b</code> 成为叠加后的字符串 <code>a</code> 的子串，如果不存在则返回 <code>-1</code>。</p>&#10;&#10;<p><strong>注意：</strong>字符串 <code>&quot;abc&quot;</code> 重复叠加 0 次是 <code>&quot;&quot;</code>，重复叠加 1 次是 <code>&quot;abc&quot;</code>，重复叠加 2 次是 <code>&quot;abcabc&quot;</code>。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><strong>输入：</strong>a = &quot;abcd&quot;, b = &quot;cdabcdab&quot;&#10;<strong>输出：</strong>3&#10;<strong>解释：</strong>a 重复叠加三遍后为 &quot;ab<strong>cdabcdab</strong>cd&quot;, 此时 b 是其子串。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><strong>输入：</strong>a = &quot;a&quot;, b = &quot;aa&quot;&#10;<strong>输出：</strong>2&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre><strong>输入：</strong>a = &quot;a&quot;, b = &quot;a&quot;&#10;<strong>输出：</strong>1&#10;</pre>&#10;&#10;<p><strong>示例 4：</strong></p>&#10;&#10;<pre><strong>输入：</strong>a = &quot;abc&quot;, b = &quot;wxyz&quot;&#10;<strong>输出：</strong>-1&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= a.length &lt;= 10<sup>4</sup></code></li>&#10;	<li><code>1 &lt;= b.length &lt;= 10<sup>4</sup></code></li>&#10;	<li><code>a</code> 和 <code>b</code> 由小写英文字母组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
</math></span> 重复若干次后要包含 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>b</mi>
</math></span>。次数下界是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo fence="false" stretchy="false">&#x2308;</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi>b</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mrow data-mjx-texclass="ORD">
    <mo>/</mo>
  </mrow>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi>a</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo fence="false" stretchy="false">&#x2309;</mo>
</math></span>，再多两三次即可覆盖跨边界的匹配； <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi>a</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo>,</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi>b</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
</math></span> 不大，直接拼接判断即可。</p>
<p>从该下界起至多再追加 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
</math></span> 个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
</math></span>，若 <code v-pre>b in t</code> 则返回次数，否则无法构成。</p>
</blockquote>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func repeatedStringMatch(a string, b string) int {</span></span>
<span class="line"><span>	m, n := len(a), len(b)</span></span>
<span class="line"><span>	ans := (n + m - 1) / m</span></span>
<span class="line"><span>	t := strings.Repeat(a, ans)</span></span>
<span class="line"><span>	for i := 0; i &#x3C; 3; i++ {</span></span>
<span class="line"><span>		if strings.Contains(t, b) {</span></span>
<span class="line"><span>			return ans</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		ans++</span></span>
<span class="line"><span>		t += a</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return -1</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/repeated-string-match" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0600-0699/0686.Repeated%20String%20Match/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-709" tabindex="-1">709. 转换成小写字母 <a class="header-anchor" href="#q-709" aria-label="Permalink to &quot;709. 转换成小写字母 {#q-709}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个字符串 <code>s</code> ，将该字符串中的大写字母转换成相同的小写字母，返回新的字符串。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;Hello&quot;&#10;<strong>输出：</strong>&quot;hello&quot;&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;here&quot;&#10;<strong>输出：</strong>&quot;here&quot;&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;LOVELY&quot;&#10;<strong>输出：</strong>&quot;lovely&quot;&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 100</code></li>&#10;	<li><code>s</code> 由 ASCII 字符集中的可打印字符组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>将字符串中的大写字母改为小写，长度不超过 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>100</mn>
</math></span>。直接调用库函数即可，也可以按 ASCII 自行转换。</p>
<p>大写与对应小写恰好相差 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>32</mn>
</math></span>，在二进制上等价于把第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>5</mn>
</math></span> 位置 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>。对大写字母做按位或 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>32</mn>
</math></span> 便得到小写，其余字符保持不变。</p>
<p>遍历每个字符，若为大写则 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>ord</mi>
  <mo stretchy="false">(</mo>
  <mi>c</mi>
  <mo stretchy="false">)</mo>
  <mstyle scriptlevel="0">
    <mspace width="0.167em"></mspace>
  </mstyle>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mstyle scriptlevel="0">
    <mspace width="0.167em"></mspace>
  </mstyle>
  <mn>32</mn>
</math></span>，再拼回字符串。时间 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</blockquote>
<p>我们可以遍历字符串，对于每个大写字母，将其转换为小写字母。最后返回转换后的字符串即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串的长度。忽略答案的空间消耗，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func toLowerCase(s string) string {</span></span>
<span class="line"><span>	cs := []byte(s)</span></span>
<span class="line"><span>	for i, c := range cs {</span></span>
<span class="line"><span>		if c >= 'A' &#x26;&#x26; c &#x3C;= 'Z' {</span></span>
<span class="line"><span>			cs[i] |= 32</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return string(cs)</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/to-lower-case" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0700-0799/0709.To%20Lower%20Case/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-722" tabindex="-1">722. 删除注释 <a class="header-anchor" href="#q-722" aria-label="Permalink to &quot;722. 删除注释 {#q-722}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给一个 C++ 程序，删除程序中的注释。这个程序<code>source</code>是一个数组，其中<code>source[i]</code>表示第 <code>i</code> 行源码。 这表示每行源码由 <code>'\\n'</code> 分隔。</p>&#10;&#10;<p>在 C++ 中有两种注释风格，行内注释和块注释。</p>&#10;&#10;<ul>&#10;	<li>字符串<code>//</code> 表示行注释，表示<code>//</code>和其右侧的其余字符应该被忽略。</li>&#10;	<li>字符串<code>/*</code> 表示一个块注释，它表示直到下一个（非重叠）出现的<code>*/</code>之间的所有字符都应该被忽略。（阅读顺序为从左到右）非重叠是指，字符串<code>/*/</code>并没有结束块注释，因为注释的结尾与开头相重叠。</li>&#10;</ul>&#10;&#10;<p>第一个有效注释优先于其他注释。</p>&#10;&#10;<ul>&#10;	<li>如果字符串<code>//</code>出现在块注释中会被忽略。</li>&#10;	<li>同样，如果字符串<code>/*</code>出现在行或块注释中也会被忽略。</li>&#10;</ul>&#10;&#10;<p>如果一行在删除注释之后变为空字符串，那么<strong>不要</strong>输出该行。即，答案列表中的每个字符串都是非空的。</p>&#10;&#10;<p>样例中<strong>没有</strong>控制字符，单引号或双引号字符。</p>&#10;&#10;<ul>&#10;	<li>比如，<code>source = &quot;string s = &quot;/* Not a comment. */&quot;;&quot;</code> 不会出现在测试样例里。</li>&#10;</ul>&#10;&#10;<p>此外，没有其他内容（如定义或宏）会干扰注释。</p>&#10;&#10;<p>我们保证每一个块注释最终都会被闭合， 所以在行或块注释之外的<code>/*</code>总是开始新的注释。</p>&#10;&#10;<p>最后，隐式换行符<strong>可以</strong>通过块注释删除。 有关详细信息，请参阅下面的示例。</p>&#10;&#10;<p>从源代码中删除注释后，需要以相同的格式返回源代码。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> source = [&quot;/*Test program */&quot;, &quot;int main()&quot;, &quot;{ &quot;, &quot;  // variable declaration &quot;, &quot;int a, b, c;&quot;, &quot;/* This is a test&quot;, &quot;   multiline  &quot;, &quot;   comment for &quot;, &quot;   testing */&quot;, &quot;a = b + c;&quot;, &quot;}&quot;]&#10;<strong>输出:</strong> [&quot;int main()&quot;,&quot;{ &quot;,&quot;  &quot;,&quot;int a, b, c;&quot;,&quot;a = b + c;&quot;,&quot;}&quot;]&#10;<strong>解释:</strong> 示例代码可以编排成这样:&#10;/*Test program */&#10;int main()&#10;{ &#10;  // variable declaration &#10;int a, b, c;&#10;/* This is a test&#10;   multiline  &#10;   comment for &#10;   testing */&#10;a = b + c;&#10;}&#10;第 1 行和第 6-9 行的字符串 /* 表示块注释。第 4 行的字符串 // 表示行注释。&#10;编排后: &#10;int main()&#10;{ &#10;  &#10;int a, b, c;&#10;a = b + c;&#10;}</pre>&#10;&#10;<p><strong>示例 2:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> source = [&quot;a/*comment&quot;, &quot;line&quot;, &quot;more_comment*/b&quot;]&#10;<strong>输出:</strong> [&quot;ab&quot;]&#10;<strong>解释:</strong> 原始的 source 字符串是 &quot;a/*comment<strong>\\n</strong>line<strong>\\n</strong>more_comment*/b&quot;, 其中我们用粗体显示了换行符。删除注释后，隐含的换行符被删除，留下字符串 &quot;ab&quot; 用换行符分隔成数组时就是 [&quot;ab&quot;].&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示:</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= source.length &lt;= 100</code></li>&#10;	<li><code>0 &lt;= source[i].length &lt;= 80</code></li>&#10;	<li><code>source[i]</code> 由可打印的 <strong>ASCII</strong> 字符组成。</li>&#10;	<li>每个块注释都会被闭合。</li>&#10;	<li>给定的源码中不会有单引号、双引号或其他控制字符。</li>&#10;</ul>&#10;<span><span><span><span><span><span><span> </span></span></span></span></span></span>​​​​​​</span></div>
</details>
<details class="details custom-block"><summary>方法一：分情况讨论 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>要从源码中去掉行注释与块注释，并保留跨行块注释之外的有效字符。源码总长有限，一次扫描即可，难点在状态：是否正处在块注释中，以及行注释会吃掉本行剩余部分。</p>
<p>块注释可以跨行，因此状态必须带到下一行；行注释只作用于当前行。两种注释都以两字符记号开头，扫描时要优先识别 <code v-pre>/*</code>、<code v-pre>*/</code>、<code v-pre>//</code>，避免把记号拆开当普通字符。</p>
<p>用 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">blockComment</mtext>
</math></span> 与缓冲 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
</math></span>：块内只寻找结束符；块外遇 <code v-pre>//</code> 结束本行，遇 <code v-pre>/*</code> 进入块，否则收入 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
</math></span>。一行结束且不在块内、缓冲非空时才形成答案的一行，这样跨行拼接也自然成立。</p>
</blockquote>
<p>我们用一个变量 来表示当前是否处于块注释中，初始时 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">blockComment</mtext>
</math></span> 为 <code v-pre>false</code>；用一个变量 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
</math></span> 来存储当前行的有效字符。</p>
<p>接下来，遍历每一行，分情况讨论：</p>
<p>如果当前处于块注释中，那么如果当前字符和下一个字符是 <code v-pre>'*/'</code>，说明块注释结束，我们将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">blockComment</mtext>
</math></span> 置为 <code v-pre>false</code>，并且跳过这两个字符；否则，我们继续保持块注释状态，不做任何操作；</p>
<p>如果当前不处于块注释中，那么如果当前字符和下一个字符是 <code v-pre>'/*'</code>，说明块注释开始，我们将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">blockComment</mtext>
</math></span> 置为 <code v-pre>true</code>，并且跳过这两个字符；如果当前字符和下一个字符是 <code v-pre>'//'</code>，那么说明行注释开始，我们直接退出当前行的遍历；否则，说明当前字符是有效字符，我们将其加入 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
</math></span> 中；</p>
<p>遍历完当前行后，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">blockComment</mtext>
</math></span> 为 <code v-pre>false</code>，并且 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
</math></span> 不为空，说明当前行是有效行，我们将其加入答案数组中，并且清空 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
</math></span>。继续遍历下一行。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>L</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>L</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>L</mi>
</math></span> 是源代码的总长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func removeComments(source []string) (ans []string) {</span></span>
<span class="line"><span>	t := []byte{}</span></span>
<span class="line"><span>	blockComment := false</span></span>
<span class="line"><span>	for _, s := range source {</span></span>
<span class="line"><span>		m := len(s)</span></span>
<span class="line"><span>		for i := 0; i &#x3C; m; i++ {</span></span>
<span class="line"><span>			if blockComment {</span></span>
<span class="line"><span>				if i+1 &#x3C; m &#x26;&#x26; s[i] == '*' &#x26;&#x26; s[i+1] == '/' {</span></span>
<span class="line"><span>					blockComment = false</span></span>
<span class="line"><span>					i++</span></span>
<span class="line"><span>				}</span></span>
<span class="line"><span>			} else {</span></span>
<span class="line"><span>				if i+1 &#x3C; m &#x26;&#x26; s[i] == '/' &#x26;&#x26; s[i+1] == '*' {</span></span>
<span class="line"><span>					blockComment = true</span></span>
<span class="line"><span>					i++</span></span>
<span class="line"><span>				} else if i+1 &#x3C; m &#x26;&#x26; s[i] == '/' &#x26;&#x26; s[i+1] == '/' {</span></span>
<span class="line"><span>					break</span></span>
<span class="line"><span>				} else {</span></span>
<span class="line"><span>					t = append(t, s[i])</span></span>
<span class="line"><span>				}</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if !blockComment &#x26;&#x26; len(t) > 0 {</span></span>
<span class="line"><span>			ans = append(ans, string(t))</span></span>
<span class="line"><span>			t = []byte{}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/remove-comments" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0700-0799/0722.Remove%20Comments/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-796" tabindex="-1">796. 旋转字符串 <a class="header-anchor" href="#q-796" aria-label="Permalink to &quot;796. 旋转字符串 {#q-796}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串、字符串匹配</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定两个字符串, <code>s</code> 和 <code>goal</code>。如果在若干次旋转操作之后，<code>s</code> 能变成 <code>goal</code> ，那么返回 <code>true</code> 。</p>&#10;&#10;<p><code>s</code> 的 <strong>旋转操作</strong> 就是将 <code>s</code> 最左边的字符移动到最右边。 </p>&#10;&#10;<ul>&#10;	<li>例如, 若 <code>s = 'abcde'</code>，在旋转一次之后结果就是<code>'bcdea'</code> 。</li>&#10;</ul>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong> <span>s = &quot;abcde&quot;, goal = &quot;cdeab&quot;</span></p>&#10;&#10;<p><strong>输出：</strong> <span>true</span></p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<p>将 <code>s</code> 向左旋转 2 个位置，即可将 <code>&quot;ab&quot;</code> 移动到字符串末尾，得到 <code>&quot;cdeab&quot;</code>，与 <code>goal</code> 相等。</p>&#10;</div>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong> <span>s = &quot;abcde&quot;, goal = &quot;abced&quot;</span></p>&#10;&#10;<p><strong>输出：</strong> <span>false</span></p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<p>无论对 <code>s</code> 进行多少次旋转，都无法得到 <code>&quot;abced&quot;</code>。由于字符的相对顺序不同，因此 <code>goal</code> 不是 <code>s</code> 的旋转结果。</p>&#10;</div>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示:</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length, goal.length &lt;= 100</code></li>&#10;	<li><code>s</code> 和 <code>goal</code> 由小写英文字母组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>判断 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>g</mi>
  <mi>o</mi>
  <mi>a</mi>
  <mi>l</mi>
</math></span> 是否为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的旋转。长度不同则否；否则 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>g</mi>
  <mi>o</mi>
  <mi>a</mi>
  <mi>l</mi>
</math></span> 必是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mo>+</mo>
  <mi>s</mi>
</math></span> 的子串，一次查找即可。</p>
</blockquote>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func rotateString(s string, goal string) bool {</span></span>
<span class="line"><span>	return len(s) == len(goal) &#x26;&#x26; strings.Contains(s+s, goal)</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/rotate-string" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0700-0799/0796.Rotate%20String/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-806" tabindex="-1">806. 写字符串需要的行数 <a class="header-anchor" href="#q-806" aria-label="Permalink to &quot;806. 写字符串需要的行数 {#q-806}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>我们要把给定的字符串 <code>S</code> 从左到右写到每一行上，每一行的最大宽度为100个单位，如果我们在写某个字母的时候会使这行超过了100 个单位，那么我们应该把这个字母写到下一行。我们给定了一个数组 <code>widths</code> ，这个数组 widths[0] 代表 'a' 需要的单位， widths[1] 代表 'b' 需要的单位，...， widths[25] 代表 'z' 需要的单位。</p>&#10;&#10;<p>现在回答两个问题：至少多少行能放下<code>S</code>，以及最后一行使用的宽度是多少个单位？将你的答案作为长度为2的整数列表返回。</p>&#10;&#10;<pre>&#10;<strong>示例 1:</strong>&#10;<strong>输入:</strong> &#10;widths = [10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10]&#10;S = &quot;abcdefghijklmnopqrstuvwxyz&quot;&#10;<strong>输出:</strong> [3, 60]&#10;<strong>解释: &#10;</strong>所有的字符拥有相同的占用单位10。所以书写所有的26个字母，&#10;我们需要2个整行和占用60个单位的一行。&#10;</pre>&#10;&#10;<pre>&#10;<strong>示例 2:</strong>&#10;<strong>输入:</strong> &#10;widths = [4,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10]&#10;S = &quot;bbbcccdddaaa&quot;&#10;<strong>输出:</strong> [2, 4]&#10;<strong>解释: &#10;</strong>除去字母'a'所有的字符都是相同的单位10，并且字符串 &quot;bbbcccdddaa&quot; 将会覆盖 9 * 10 + 2 * 4 = 98 个单位.&#10;最后一个字母 'a' 将会被写到第二行，因为第一行只剩下2个单位了。&#10;所以，这个答案是2行，第二行有4个单位宽度。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>注:</strong></p>&#10;&#10;<ul>&#10;	<li>字符串 <code>S</code> 的长度在 [1, 1000] 的范围。</li>&#10;	<li><code>S</code> 只包含小写字母。</li>&#10;	<li><code>widths</code> 是长度为 <code>26</code>的数组。</li>&#10;	<li><code>widths[i]</code> 值的范围在 <code>[2, 10]</code>。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>字母宽度已知、每行宽度固定为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>100</mn>
</math></span>，需要模拟书写过程得到行数与最后一行占用宽度。字符串长度有限，按字母依次累加即可。</p>
<p>若当前行剩余宽度放不下该字母，则换行并把该字母作为新行的起始宽度。最后返回行数与最后一行的宽度。</p>
</blockquote>
<p>我们定义两个变量 <code v-pre>lines</code> 和 <code v-pre>last</code>，分别表示行数和最后一行的宽度，初始时 <code v-pre>lines = 1</code>，<code v-pre>last = 0</code>。</p>
<p>遍历字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>，对于每个字符 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
</math></span>，计算其宽度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
</math></span>，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>l</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>t</mi>
  <mo>+</mo>
  <mi>w</mi>
  <mo>&#x2264;</mo>
  <mn>100</mn>
</math></span>，则将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
</math></span> 加到 <code v-pre>last</code> 上，否则行数 <code v-pre>lines</code> 加一，并且 <code v-pre>last</code> 重置为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
</math></span>。</p>
<p>最后返回 <code v-pre>lines</code> 和 <code v-pre>last</code> 构成的数组。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的长度。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func numberOfLines(widths []int, s string) []int {</span></span>
<span class="line"><span>	lines, last := 1, 0</span></span>
<span class="line"><span>	for _, c := range s {</span></span>
<span class="line"><span>		w := widths[c-'a']</span></span>
<span class="line"><span>		if last+w &#x3C;= 100 {</span></span>
<span class="line"><span>			last += w</span></span>
<span class="line"><span>		} else {</span></span>
<span class="line"><span>			lines++</span></span>
<span class="line"><span>			last = w</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return []int{lines, last}</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/number-of-lines-to-write-string" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0800-0899/0806.Number%20of%20Lines%20To%20Write%20String/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-824" tabindex="-1">824. 山羊拉丁文 <a class="header-anchor" href="#q-824" aria-label="Permalink to &quot;824. 山羊拉丁文 {#q-824}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个由若干单词组成的句子 <code>sentence</code> ，单词间由空格分隔。每个单词仅由大写和小写英文字母组成。</p>&#10;&#10;<p>请你将句子转换为 <em>“</em>山羊拉丁文（<em>Goat Latin</em>）<em>”</em>（一种类似于 猪拉丁文 - Pig Latin 的虚构语言）。山羊拉丁文的规则如下：</p>&#10;&#10;<ul>&#10;	<li>如果单词以元音开头（<code>'a'</code>, <code>'e'</code>, <code>'i'</code>, <code>'o'</code>, <code>'u'</code>），在单词后添加<code>&quot;ma&quot;</code>。&#10;&#10;    <ul>&#10;    	<li>例如，单词 <code>&quot;apple&quot;</code> 变为 <code>&quot;applema&quot;</code> 。</li>&#10;    </ul>&#10;    </li>&#10;    <li>如果单词以辅音字母开头（即，非元音字母），移除第一个字符并将它放到末尾，之后再添加<code>&quot;ma&quot;</code>。&#10;    <ul>&#10;    	<li>例如，单词 <code>&quot;goat&quot;</code> 变为 <code>&quot;oatgma&quot;</code> 。</li>&#10;    </ul>&#10;    </li>&#10;    <li>根据单词在句子中的索引，在单词最后添加与索引相同数量的字母<code>'a'</code>，索引从 <code>1</code> 开始。&#10;    <ul>&#10;    	<li>例如，在第一个单词后添加 <code>&quot;a&quot;</code> ，在第二个单词后添加 <code>&quot;aa&quot;</code> ，以此类推。</li>&#10;    </ul>&#10;    </li>&#10;&#10;</ul>&#10;&#10;<p>返回将 <code>sentence</code> 转换为山羊拉丁文后的句子。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>sentence = &quot;I speak Goat Latin&quot;&#10;<strong>输出：</strong>&quot;Imaa peaksmaaa oatGmaaaa atinLmaaaaa&quot;&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>sentence = &quot;The quick brown fox jumped over the lazy dog&quot;&#10;<strong>输出：</strong>&quot;heTmaa uickqmaaa rownbmaaaa oxfmaaaaa umpedjmaaaaaa overmaaaaaaa hetmaaaaaaaa azylmaaaaaaaaa ogdmaaaaaaaaaa&quot;&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= sentence.length &lt;= 150</code></li>&#10;	<li><code>sentence</code> 由英文字母和空格组成</li>&#10;	<li><code>sentence</code> 不含前导或尾随空格</li>&#10;	<li><code>sentence</code> 中的所有单词由单个空格分隔</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：Go 解法（本站整理） · Go 实现</summary>
<p><a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0800-0899/0824.Goat%20Latin/README.md" target="_blank" rel="noopener noreferrer">Doocs 参考题解</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></p>
<div v-pre>
<blockquote>
<p>本站根据题意与 Doocs 参考思路整理为 Go，非上游原文。按 CC BY-SA 4.0 共享。</p>
</blockquote>
<p>按单词处理：若以辅音开头，将首字母移到末尾；随后添加 ma 和与单词序号相同数量的 a。元音判断同时接受大小写。设原文长 n、单词数 k，时间和输出空间为 O(n+k²)，因为新增 a 的数量本身是 k(k+1)/2。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>import "strings"</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func toGoatLatin(sentence string) string {</span></span>
<span class="line"><span>	words := strings.Fields(sentence)</span></span>
<span class="line"><span>	for i, w := range words {</span></span>
<span class="line"><span>		if !strings.ContainsRune("aeiouAEIOU", rune(w[0])) {</span></span>
<span class="line"><span>			w = w[1:] + w[:1]</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		words[i] = w + "ma" + strings.Repeat("a", i+1)</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return strings.Join(words, " ")</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/goat-latin" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0800-0899/0824.Goat%20Latin/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-830" tabindex="-1">830. 较大分组的位置 <a class="header-anchor" href="#q-830" aria-label="Permalink to &quot;830. 较大分组的位置 {#q-830}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>在一个由小写字母构成的字符串 <code>s</code> 中，包含由一些连续的相同字符所构成的分组。</p>&#10;&#10;<p>例如，在字符串 <code>s = &quot;abbxxxxzyy&quot;</code> 中，就含有 <code>&quot;a&quot;</code>, <code>&quot;bb&quot;</code>, <code>&quot;xxxx&quot;</code>, <code>&quot;z&quot;</code> 和 <code>&quot;yy&quot;</code> 这样的一些分组。</p>&#10;&#10;<p>分组可以用区间 <code>[start, end]</code> 表示，其中 <code>start</code> 和 <code>end</code> 分别表示该分组的起始和终止位置的下标。上例中的 <code>&quot;xxxx&quot;</code> 分组用区间表示为 <code>[3,6]</code> 。</p>&#10;&#10;<p>我们称所有包含大于或等于三个连续字符的分组为 <strong>较大分组</strong> 。</p>&#10;&#10;<p>找到每一个 <strong>较大分组</strong> 的区间，<strong>按起始位置下标递增顺序排序后</strong>，返回结果。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;abbxxxxzzy&quot;&#10;<strong>输出：</strong>[[3,6]]&#10;<strong>解释</strong><strong>：</strong><code>&quot;xxxx&quot; 是一个起始于 3 且终止于 6 的较大分组</code>。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;abc&quot;&#10;<strong>输出：</strong>[]&#10;<strong>解释：</strong>&quot;a&quot;,&quot;b&quot; 和 &quot;c&quot; 均不是符合要求的较大分组。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;abcdddeeeeaabbbcd&quot;&#10;<strong>输出：</strong>[[3,5],[6,9],[12,14]]&#10;<strong>解释：</strong>较大分组为 &quot;ddd&quot;, &quot;eeee&quot; 和 &quot;bbb&quot;</pre>&#10;&#10;<p><strong>示例 4：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;aba&quot;&#10;<strong>输出：</strong>[]&#10;</pre>&#10;&#10; &#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 1000</code></li>&#10;	<li><code>s</code> 仅含小写英文字母</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：双指针 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>大分组是长度至少为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
</math></span> 的连续相同字母段。串由小写字母组成，一次扫描找出所有这样的区间即可。</p>
<p>双指针圈定每一段，长度达到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
</math></span> 则记下起止下标，然后跳到下一段。</p>
</blockquote>
<p>我们用双指针 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span> 找到每个分组的起始位置和终止位置，然后判断分组长度是否大于等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
</math></span>，若是则将其加入结果数组。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func largeGroupPositions(s string) [][]int {</span></span>
<span class="line"><span>	i, n := 0, len(s)</span></span>
<span class="line"><span>	ans := [][]int{}</span></span>
<span class="line"><span>	for i &#x3C; n {</span></span>
<span class="line"><span>		j := i</span></span>
<span class="line"><span>		for j &#x3C; n &#x26;&#x26; s[j] == s[i] {</span></span>
<span class="line"><span>			j++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if j-i >= 3 {</span></span>
<span class="line"><span>			ans = append(ans, []int{i, j - 1})</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		i = j</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/positions-of-large-groups" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0800-0899/0830.Positions%20of%20Large%20Groups/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-831" tabindex="-1">831. 隐藏个人信息 <a class="header-anchor" href="#q-831" aria-label="Permalink to &quot;831. 隐藏个人信息 {#q-831}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一条个人信息字符串 <code>s</code> ，可能表示一个 <strong>邮箱地址</strong> ，也可能表示一串 <strong>电话号码</strong> 。返回按如下规则 <strong>隐藏</strong> 个人信息后的结果：</p>&#10;&#10;<p><u><strong>电子邮件地址：</strong></u></p>&#10;&#10;<p>一个电子邮件地址由以下部分组成：</p>&#10;&#10;<ul>&#10;	<li>一个 <strong>名字</strong> ，由大小写英文字母组成，后面跟着</li>&#10;	<li>一个 <code>'@'</code> 字符，后面跟着</li>&#10;	<li>一个 <strong>域名</strong> ，由大小写英文字母和一个位于中间的 <code>'.'</code> 字符组成。<code>'.'</code> 不会是域名的第一个或者最后一个字符。</li>&#10;</ul>&#10;&#10;<p>要想隐藏电子邮件地址中的个人信息：</p>&#10;&#10;<ul>&#10;	<li><strong>名字</strong> 和 <strong>域名</strong> 部分的大写英文字母应当转换成小写英文字母。</li>&#10;	<li><strong>名字</strong> 中间的字母（即，除第一个和最后一个字母外）必须用 5 个 <code>&quot;*****&quot;</code> 替换。</li>&#10;</ul>&#10;&#10;<p><u><strong>电话号码：</strong></u></p>&#10;&#10;<p>一个电话号码应当按下述格式组成：</p>&#10;&#10;<ul>&#10;	<li>电话号码可以由 10-13 位数字组成</li>&#10;	<li>后 10 位构成 <strong>本地号码</strong></li>&#10;	<li>前面剩下的 0-3 位，构成 <strong>国家代码</strong></li>&#10;	<li>利用 <code>{'+', '-', '(', ')', ' '}</code> 这些 <strong>分隔字符</strong> 按某种形式对上述数字进行分隔</li>&#10;</ul>&#10;&#10;<p>要想隐藏电话号码中的个人信息：</p>&#10;&#10;<ul>&#10;	<li>移除所有 <strong>分隔字符</strong></li>&#10;	<li>隐藏个人信息后的电话号码应该遵从这种格式：&#10;	<ul>&#10;		<li><code>&quot;***-***-XXXX&quot;</code> 如果国家代码为 0 位数字</li>&#10;		<li><code>&quot;+*-***-***-XXXX&quot;</code> 如果国家代码为 1 位数字</li>&#10;		<li><code>&quot;+**-***-***-XXXX&quot;</code> 如果国家代码为 2 位数字</li>&#10;		<li><code>&quot;+***-***-***-XXXX&quot;</code> 如果国家代码为 3 位数字</li>&#10;	</ul>&#10;	</li>&#10;	<li><code>&quot;XXXX&quot;</code> 是最后 4 位 <strong>本地号码</strong></li>&#10;</ul>&#10; &#10;&#10;<div>&#10;<div>&#10;<div>&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;LeetCode@LeetCode.com&quot;&#10;<strong>输出：</strong>&quot;l*****e@leetcode.com&quot;&#10;<strong>解释：</strong>s 是一个电子邮件地址。&#10;名字和域名都转换为小写，名字的中间用 5 个 * 替换。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;AB@qq.com&quot;&#10;<strong>输出：</strong>&quot;a*****b@qq.com&quot;&#10;<strong>解释：</strong>s 是一个电子邮件地址。&#10;名字和域名都转换为小写，名字的中间用 5 个 * 替换。&#10;注意，尽管 &quot;ab&quot; 只有两个字符，但中间仍然必须有 5 个 * 。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;1(234)567-890&quot;&#10;<strong>输出：</strong>&quot;***-***-7890&quot;&#10;<strong>解释：</strong>s 是一个电话号码。&#10;共计 10 位数字，所以本地号码为 10 位数字，国家代码为 0 位数字。&#10;因此，隐藏后的电话号码应该是 &quot;***-***-7890&quot; 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>s</code> 是一个 <strong>有效</strong> 的电子邮件或者电话号码</li>&#10;	<li>如果 <code>s</code> 是一个电子邮件：&#10;	<ul>&#10;		<li><code>8 &lt;= s.length &lt;= 40</code></li>&#10;		<li><code>s</code> 是由大小写英文字母，恰好一个 <code>'@'</code> 字符，以及 <code>'.'</code> 字符组成</li>&#10;	</ul>&#10;	</li>&#10;	<li>如果 <code>s</code> 是一个电话号码：&#10;	<ul>&#10;		<li><code>10 &lt;= s.length &lt;= 20</code></li>&#10;		<li><code>s</code> 是由数字、空格、字符 <code>'('</code>、<code>')'</code>、<code>'-'</code> 和 <code>'+'</code> 组成</li>&#10;	</ul>&#10;	</li>&#10;</ul>&#10;</div>&#10;</div>&#10;</div></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>输入保证是合法邮箱或电话，按第一种字符是否为字母分支处理即可，无需复杂解析。</p>
<p>邮箱转小写后保留首尾字母与域名；电话只留数字，按国家码位数决定是否加 <code v-pre>+***-</code> 前缀，本地号统一掩成后四位可见。</p>
</blockquote>
<p>根据题目描述，我们可以先判断字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 是电子邮件还是电话号码，然后分别处理。</p>
<p>时间复杂度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func maskPII(s string) string {</span></span>
<span class="line"><span>	i := strings.Index(s, "@")</span></span>
<span class="line"><span>	if i != -1 {</span></span>
<span class="line"><span>		s = strings.ToLower(s)</span></span>
<span class="line"><span>		return s[0:1] + "*****" + s[i-1:]</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	t := []rune{}</span></span>
<span class="line"><span>	for _, c := range s {</span></span>
<span class="line"><span>		if c >= '0' &#x26;&#x26; c &#x3C;= '9' {</span></span>
<span class="line"><span>			t = append(t, c)</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	s = string(t)</span></span>
<span class="line"><span>	cnt := len(s) - 10</span></span>
<span class="line"><span>	suf := "***-***-" + s[len(s)-4:]</span></span>
<span class="line"><span>	if cnt == 0 {</span></span>
<span class="line"><span>		return suf</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return "+" + strings.Repeat("*", cnt) + "-" + suf</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/masking-personal-information" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0800-0899/0831.Masking%20Personal%20Information/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-944" tabindex="-1">944. 删列造序 <a class="header-anchor" href="#q-944" aria-label="Permalink to &quot;944. 删列造序 {#q-944}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、字符串、最长上升子序列</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你由 <code>n</code> 个小写字母字符串组成的数组 <code>strs</code>，其中每个字符串长度相等。</p>&#10;&#10;<p>这些字符串可以每个一行，排成一个网格。例如，<code>strs = [&quot;abc&quot;, &quot;bce&quot;, &quot;cae&quot;]</code> 可以排列为：</p>&#10;&#10;<pre>&#10;abc&#10;bce&#10;cae</pre>&#10;&#10;<p>你需要找出并删除 <strong>不是按字典序非严格递增排列的</strong> 列。在上面的例子（下标从 0 开始）中，列 0（<code>'a'</code>, <code>'b'</code>, <code>'c'</code>）和列 2（<code>'c'</code>, <code>'e'</code>, <code>'e'</code>）都是按字典序非严格递增排列的，而列 1（<code>'b'</code>, <code>'c'</code>, <code>'a'</code>）不是，所以要删除列 1 。</p>&#10;&#10;<p>返回你需要删除的列数。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>strs = [&quot;cba&quot;,&quot;daf&quot;,&quot;ghi&quot;]&#10;<strong>输出：</strong>1&#10;<strong>解释：</strong>网格示意如下：&#10;  cba&#10;  daf&#10;  ghi&#10;列 0 和列 2 按升序排列，但列 1 不是，所以只需要删除列 1 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>strs = [&quot;a&quot;,&quot;b&quot;]&#10;<strong>输出：</strong>0&#10;<strong>解释：</strong>网格示意如下：&#10;  a&#10;  b&#10;只有列 0 这一列，且已经按升序排列，所以不用删除任何列。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>strs = [&quot;zyx&quot;,&quot;wvu&quot;,&quot;tsr&quot;]&#10;<strong>输出：</strong>3&#10;<strong>解释：</strong>网格示意如下：&#10;  zyx&#10;  wvu&#10;  tsr&#10;所有 3 列都是非升序排列的，所以都要删除。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>n == strs.length</code></li>&#10;	<li><code>1 &lt;= n &lt;= 100</code></li>&#10;	<li><code>1 &lt;= strs[i].length &lt;= 1000</code></li>&#10;	<li><code>strs[i]</code> 由小写英文字母组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：逐列比较 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>删除最少列使每一列从上到下非降。列之间独立，一列只要存在相邻逆序就必须删。逐列比较相邻行，发现逆序即计数并处理下一列。</p>
</blockquote>
<p>我们记字符串数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">strs</mtext>
</math></span> 的行数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span>，列数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span>。</p>
<p>遍历每一列，从第二行开始，逐列比较当前行和上一行的字符，如果当前行的字符小于上一行的字符，说明当前列不是按字典序非严格递增排列的，需要删除，结果加一，然后跳出内层循环。</p>
<p>最后返回结果即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>L</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>L</mi>
</math></span> 为字符串数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">strs</mtext>
</math></span> 的长度。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func minDeletionSize(strs []string) (ans int) {</span></span>
<span class="line"><span>	m, n := len(strs[0]), len(strs)</span></span>
<span class="line"><span>	for j := 0; j &#x3C; m; j++ {</span></span>
<span class="line"><span>		for i := 1; i &#x3C; n; i++ {</span></span>
<span class="line"><span>			if strs[i][j] &#x3C; strs[i-1][j] {</span></span>
<span class="line"><span>				ans++</span></span>
<span class="line"><span>				break</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/delete-columns-to-make-sorted" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/0900-0999/0944.Delete%20Columns%20to%20Make%20Sorted/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details></div>`},null,-1)])])}const u=s(o,[["render",p]]);export{h as __pageData,u as default};
