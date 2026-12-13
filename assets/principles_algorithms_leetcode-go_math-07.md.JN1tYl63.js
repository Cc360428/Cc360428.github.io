import{_ as s,o as a,c as t,a as e}from"./chunks/framework.DCmveqyh.js";const d=JSON.parse('{"title":"LeetCode Go · 数学与几何（7）","description":"数学与几何分类，第 2447–2739 题，共 30 题，含题目、可折叠解法与 Go 实现。","frontmatter":{"title":"LeetCode Go · 数学与几何（7）","description":"数学与几何分类，第 2447–2739 题，共 30 题，含题目、可折叠解法与 Go 实现。","showdocs":{"topics":[{"id":"leetcode","title":"LeetCode","link":"/topics/leetcode/"}],"kind":"实践案例","scope":"general","audience":"general","group":"原理与设计","summary":"数学与几何分类，第 2447–2739 题，共 30 题，含题目、可折叠解法与 Go 实现。","status":"active","related":[{"title":"LeetCode Go · 数学与几何（5）","link":"/principles/algorithms/leetcode-go/math-05","kind":"实践案例","scope":"general","audience":"general"},{"title":"LeetCode Go · 数学与几何（9）","link":"/principles/algorithms/leetcode-go/math-09","kind":"实践案例","scope":"general","audience":"general"},{"title":"LeetCode Go · 数学与几何（4）","link":"/principles/algorithms/leetcode-go/math-04","kind":"实践案例","scope":"general","audience":"general"}],"prev":{"text":"LeetCode Go · 数学与几何（6）","link":"/principles/algorithms/leetcode-go/math-06"},"next":{"text":"LeetCode Go · 数学与几何（8）","link":"/principles/algorithms/leetcode-go/math-08"}},"layout":"ReadingPage","navbar":false,"sidebar":false,"aside":false,"prev":{"text":"LeetCode Go · 数学与几何（6）","link":"/principles/algorithms/leetcode-go/math-06"},"next":{"text":"LeetCode Go · 数学与几何（8）","link":"/principles/algorithms/leetcode-go/math-08"}},"headers":[],"relativePath":"principles/algorithms/leetcode-go/math-07.md","filePath":"principles/algorithms/leetcode-go/math-07.md"}'),m={name:"principles/algorithms/leetcode-go/math-07.md"};function o(p,n,l,i,c,h){return a(),t("div",null,[...n[0]||(n[0]=[e("div",{innerHTML:`<div class="leetcode-reading"><h1 id="leetcode-go-·-数学与几何-7" tabindex="-1">LeetCode Go · 数学与几何（7） <a class="header-anchor" href="#leetcode-go-·-数学与几何-7" aria-label="Permalink to &quot;LeetCode Go · 数学与几何（7）&quot;">&ZeroWidthSpace;</a></h1>
<p><a href="/principles/algorithms/leetcode-go/index">返回题库与筛选</a> · <a href="/principles/algorithms/leetcode-go/coverage">收录范围与使用说明</a></p>
<details class="leetcode-attribution"><summary>来源与许可</summary><p>题目版权归 LeetCode；题解来自 <a href="https://github.com/doocs/leetcode" target="_blank" rel="noopener noreferrer">Doocs/leetcode</a>，按 <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> 共享。补充 Go 代码来自<a href="https://github.com/EndlessCheng/codeforces-go/tree/e0fea933e2d713fd302622d2bb82a60f959a198e" target="_blank" rel="noopener noreferrer">灵茶山艾府</a>、<a href="https://github.com/halfrost/LeetCode-Go/tree/1dde49c8ab37a08f21a4fb249d7bd90af4a9c58e" target="_blank" rel="noopener noreferrer">halfrost</a>，保留 MIT 许可及逐题署名。本站提取 Go、调整分类及折叠排版；标注“本站整理”的 Go 解法依据题意与参考思路补写，按 CC BY-SA 4.0 共享。收录日期：2026-10-31；主题源版本：<a href="https://github.com/doocs/leetcode/tree/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011" target="_blank" rel="noopener noreferrer">91ef8c241a5e</a>。</p></details>
<p class="leetcode-reading-hint">本卷 30 题 · 点击题目展开，先独立思考，再查看解法。</p><details class="leetcode-question" name="leetcode-questions" open>
<summary class="leetcode-question-heading"><h2 id="q-2447" tabindex="-1">2447. 最大公因数等于 K 的子数组数目 <a class="header-anchor" href="#q-2447" aria-label="Permalink to &quot;2447. 最大公因数等于 K 的子数组数目 {#q-2447}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、数学、数论</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> ，请你统计并返回 <code>nums</code> 的子数组中元素的最大公因数等于 <code>k</code> 的子数组数目。</p>&#10;&#10;<p><strong>子数组</strong> 是数组中一个连续的非空序列。</p>&#10;&#10;<p><strong>数组的最大公因数</strong> 是能整除数组中所有元素的最大整数。</p>&#10;&#10;<p> </p>&#10;&#10;<p><b>示例 1：</b></p>&#10;&#10;<pre><b>输入：</b>nums = [9,3,1,2,6,3], k = 3&#10;<b>输出：</b>4&#10;<b>解释：</b>nums 的子数组中，以 3 作为最大公因数的子数组如下：&#10;- [9,<strong><em>3</em></strong>,1,2,6,3]&#10;- [9,3,1,2,6,<em><strong>3</strong></em>]&#10;- [<strong><em>9,3</em></strong>,1,2,6,3]&#10;- [9,3,1,2,<em><strong>6,3</strong></em>]&#10;</pre>&#10;&#10;<p><b>示例 2：</b></p>&#10;&#10;<pre><b>输入：</b>nums = [4], k = 7&#10;<b>输出：</b>0&#10;<b>解释：</b>不存在以 7 作为最大公因数的子数组。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><b>提示：</b></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>&#10;	<li><code>1 &lt;= nums[i], k &lt;= 10<sup>9</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：直接枚举 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <msup>
    <mn>10</mn>
    <mn>3</mn>
  </msup>
</math></span>，枚举左端 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 并向右延伸，维护当前 GCD。GCD 单调不增且很快降到约数，双重循环加 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>g</mi>
  <mi>c</mi>
  <mi>d</mi>
</math></span> 可过。每当 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>g</mi>
  <mo>=</mo>
  <mi>k</mi>
</math></span> 则计一。</p>
</blockquote>
<p>我们可以枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
</math></span> 作为子数组的左端点，然后枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
</math></span> 作为子数组的右端点，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>&#x2264;</mo>
  <mi>j</mi>
</math></span>。在枚举右端点的过程中，我们可以用一个变量 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>g</mi>
</math></span> 来维护当前子数组的最大公因数，每次枚举到一个新的右端点时，我们更新最大公因数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>g</mi>
  <mo>=</mo>
  <mo data-mjx-texclass="OP" movablelimits="true">gcd</mo>
  <mo stretchy="false">(</mo>
  <mi>g</mi>
  <mo>,</mo>
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
  <mo stretchy="false">)</mo>
</math></span>。如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>g</mi>
  <mo>=</mo>
  <mi>k</mi>
</math></span>，那么当前子数组的最大公因数等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span>，我们就将答案增加 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>。</p>
<p>枚举结束后，返回答案即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#xD7;</mo>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>+</mo>
  <mi>log</mi>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mi>M</mi>
  <mo stretchy="false">)</mo>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>M</mi>
</math></span> 分别是数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 的长度和数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 中的最大值。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func subarrayGCD(nums []int, k int) (ans int) {</span></span>
<span class="line"><span>	for i := range nums {</span></span>
<span class="line"><span>		g := 0</span></span>
<span class="line"><span>		for _, x := range nums[i:] {</span></span>
<span class="line"><span>			g = gcd(g, x)</span></span>
<span class="line"><span>			if g == k {</span></span>
<span class="line"><span>				ans++</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func gcd(a, b int) int {</span></span>
<span class="line"><span>	if b == 0 {</span></span>
<span class="line"><span>		return a</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return gcd(b, a%b)</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/number-of-subarrays-with-gcd-equal-to-k" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2400-2499/2447.Number%20of%20Subarrays%20With%20GCD%20Equal%20to%20K/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2450" tabindex="-1">2450. 应用操作后不同二进制字符串的数量 🔒 <a class="header-anchor" href="#q-2450" aria-label="Permalink to &quot;2450. 应用操作后不同二进制字符串的数量 🔒 {#q-2450}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数学、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定一个 <strong>二进制 </strong>字符串 <code>s</code> 和一个正整数 <code>k</code>。</p>&#10;&#10;<p>你可以对字符串应用以下操作 <strong>任意 </strong>次数:</p>&#10;&#10;<ul>&#10;	<li>从 <code>s</code> 中选择任何大小为 <code>k</code> 的子字符串，将其所有字符 <strong>翻转</strong>，即将所有 <code>1</code> 都变成 <code>0</code>，所有 <code>0</code> 都变成 <code>1</code>。</li>&#10;</ul>&#10;&#10;<p>返回<em>您可以获得的 <strong>不同 </strong>字符串的数量。</em>因为答案可能太大，所以对 <code>10<sup>9</sup> + 7</code> <strong>取模 </strong>后返回。</p>&#10;&#10;<p><b>注意</b>:</p>&#10;&#10;<ul>&#10;	<li>二进制字符串是 <strong>仅由 </strong>字符 <code>0</code> 和 <code>1</code> 组成的字符串。</li>&#10;	<li>&#10;	<p>子字符串是字符串的连续部分。</p>&#10;	</li>&#10;</ul>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> s = &quot;1001&quot;, k = 3&#10;<strong>输出:</strong> 4&#10;<strong>解释:</strong> 我们可以获得以下字符串:&#10;- 对字符串不应用任何操作将得到 s = &quot;1001&quot;。&#10;- 对从下标 0 开始的子字符串应用一个操作，得到 s = &quot;<u><strong>011</strong></u>1&quot;。&#10;- 对从下标 1 开始的子字符串应用一个操作，得到 s = &quot;1<u><strong>110</strong></u>&quot;。&#10;- 对从下标 0 和 1 开始的两个子字符串都应用一个操作，得到 s = &quot;<u><strong>0000</strong></u>&quot;。&#10;可以证明，我们不能获得任何其他字符串，所以答案是 4。</pre>&#10;&#10;<p><strong>示例 2:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> s = &quot;10110&quot;, k = 5&#10;<strong>输出:</strong> 2&#10;<strong>解释:</strong> 我们可以获得以下字符串:&#10;- 对字符串不执行任何操作，将得到 s = &quot;10110&quot;。&#10;- 对整个字符串应用一个操作将得到 s = &quot;01001&quot;。&#10;可以证明，我们不能获得任何其他字符串，所以答案是 2。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示:</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= k &lt;= s.length &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>s[i]</code> 是 <code>0</code> 或 <code>1</code>。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：数学 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 的窗口翻转 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
  <mrow data-mjx-texclass="ORD">
    <mo>/</mo>
  </mrow>
  <mn>1</mn>
</math></span> 互不影响最终可区分的串，每个窗口有选或不选两种。长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 时这样的窗口有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mi>k</mi>
  <mo>+</mo>
  <mn>1</mn>
</math></span> 个，且不同翻转集合给出不同串，故答案为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>2</mn>
    <mrow data-mjx-texclass="ORD">
      <mi>n</mi>
      <mo>&#x2212;</mo>
      <mi>k</mi>
      <mo>+</mo>
      <mn>1</mn>
    </mrow>
  </msup>
</math></span> 取模。</p>
</blockquote>
<p>假设字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span>，那么长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 的子串共有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mi>k</mi>
  <mo>+</mo>
  <mn>1</mn>
</math></span> 个，每个子串都可以翻转，因此共有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>2</mn>
    <mrow data-mjx-texclass="ORD">
      <mi>n</mi>
      <mo>&#x2212;</mo>
      <mi>k</mi>
      <mo>+</mo>
      <mn>1</mn>
    </mrow>
  </msup>
</math></span> 种翻转方式。</p>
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
</math></span> 为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func countDistinctStrings(s string, k int) int {</span></span>
<span class="line"><span>	const mod int = 1e9 + 7</span></span>
<span class="line"><span>	ans := 1</span></span>
<span class="line"><span>	for i := 0; i &#x3C; len(s)-k+1; i++ {</span></span>
<span class="line"><span>		ans = (ans * 2) % mod</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/number-of-distinct-binary-strings-after-applying-operations" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2400-2499/2450.Number%20of%20Distinct%20Binary%20Strings%20After%20Applying%20Operations/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2455" tabindex="-1">2455. 可被三整除的偶数的平均值 <a class="header-anchor" href="#q-2455" aria-label="Permalink to &quot;2455. 可被三整除的偶数的平均值 {#q-2455}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、数学</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个由正整数组成的整数数组 <code>nums</code> ，返回其中可被 <code>3</code> 整除的所有偶数的平均值。</p>&#10;&#10;<p>注意：<code>n</code> 个元素的平均值等于 <code>n</code> 个元素 <strong>求和</strong> 再除以 <code>n</code> ，结果 <strong>向下取整</strong> 到最接近的整数。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [1,3,6,10,12,15]&#10;<strong>输出：</strong>9&#10;<strong>解释：</strong>6 和 12 是可以被 3 整除的偶数。(6 + 12) / 2 = 9 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [1,2,4,7,10]&#10;<strong>输出：</strong>0&#10;<strong>解释：</strong>不存在满足题目要求的整数，所以返回 0 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>&#10;	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>1000</mn>
</math></span>，同时为偶数且整除 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
</math></span> 即整除 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>6</mn>
</math></span>。累加这些数的和与个数，个数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span> 则返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>，否则整除平均。</p>
</blockquote>
<p>我们注意到，可被 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
</math></span> 整除的偶数一定是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>6</mn>
</math></span> 的倍数，因此我们只需要遍历数组，统计所有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>6</mn>
</math></span> 的倍数的和与个数，然后计算平均值即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 是数组的长度。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func averageValue(nums []int) int {</span></span>
<span class="line"><span>	var s, n int</span></span>
<span class="line"><span>	for _, x := range nums {</span></span>
<span class="line"><span>		if x%6 == 0 {</span></span>
<span class="line"><span>			s += x</span></span>
<span class="line"><span>			n++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	if n == 0 {</span></span>
<span class="line"><span>		return 0</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return s / n</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/average-value-of-even-numbers-that-are-divisible-by-three" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2400-2499/2455.Average%20Value%20of%20Even%20Numbers%20That%20Are%20Divisible%20by%20Three/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2469" tabindex="-1">2469. 温度转换 <a class="header-anchor" href="#q-2469" aria-label="Permalink to &quot;2469. 温度转换 {#q-2469}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数学</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个四舍五入到两位小数的非负浮点数 <code>celsius</code> 来表示温度，以 <strong>摄氏度</strong>（<strong>Celsius</strong>）为单位。</p>&#10;&#10;<p>你需要将摄氏度转换为 <strong>开氏度</strong>（<strong>Kelvin</strong>）和 <strong>华氏度</strong>（<strong>Fahrenheit</strong>），并以数组 <code>ans = [kelvin, fahrenheit]</code> 的形式返回结果。</p>&#10;&#10;<p>返回数组<em> <code>ans</code></em> 。与实际答案误差不超过 <code>10<sup>-5</sup></code> 的会视为正确答案<strong>。</strong></p>&#10;&#10;<p><strong>注意：</strong></p>&#10;&#10;<ul>&#10;	<li><code>开氏度 = 摄氏度 + 273.15</code></li>&#10;	<li><code>华氏度 = 摄氏度 * 1.80 + 32.00</code></li>&#10;</ul>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1 ：</strong></p>&#10;&#10;<pre><strong>输入：</strong>celsius = 36.50&#10;<strong>输出：</strong>[309.65000,97.70000]&#10;<strong>解释：</strong>36.50 摄氏度：转换为开氏度是 309.65 ，转换为华氏度是 97.70 。</pre>&#10;&#10;<p><strong>示例 2 ：</strong></p>&#10;&#10;<pre><strong>输入：</strong>celsius = 122.11&#10;<strong>输出：</strong>[395.26000,251.79800]&#10;<strong>解释：</strong>122.11 摄氏度：转换为开氏度是 395.26 ，转换为华氏度是 251.798 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>0 &lt;= celsius &lt;= 1000</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>开氏与华氏都是摄氏的仿射变换，按公式各算一次即可。</p>
</blockquote>
<p>直接根据题意模拟即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func convertTemperature(celsius float64) []float64 {</span></span>
<span class="line"><span>	return []float64{celsius + 273.15, celsius*1.8 + 32}</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/convert-the-temperature" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2400-2499/2469.Convert%20the%20Temperature/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2470" tabindex="-1">2470. 最小公倍数等于 K 的子数组数目 <a class="header-anchor" href="#q-2470" aria-label="Permalink to &quot;2470. 最小公倍数等于 K 的子数组数目 {#q-2470}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、数学、数论</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> ，请你统计并返回 <code>nums</code> 的 <strong>子数组</strong> 中满足 <em>元素最小公倍数为 <code>k</code> </em>的子数组数目。</p>&#10;&#10;<p><strong>子数组</strong> 是数组中一个连续非空的元素序列。</p>&#10;&#10;<p><strong>数组的最小公倍数</strong> 是可被所有数组元素整除的最小正整数。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1 ：</strong></p>&#10;&#10;<pre><strong>输入：</strong>nums = [3,6,2,7,1], k = 6&#10;<strong>输出：</strong>4&#10;<strong>解释：</strong>以 6 为最小公倍数的子数组是：&#10;- [<em><strong>3</strong></em>,<em><strong>6</strong></em>,2,7,1]&#10;- [<em><strong>3</strong></em>,<em><strong>6</strong></em>,<em><strong>2</strong></em>,7,1]&#10;- [3,<em><strong>6</strong></em>,2,7,1]&#10;- [3,<em><strong>6</strong></em>,<em><strong>2</strong></em>,7,1]&#10;</pre>&#10;&#10;<p><strong>示例 2 ：</strong></p>&#10;&#10;<pre><strong>输入：</strong>nums = [3], k = 2&#10;<strong>输出：</strong>0&#10;<strong>解释：</strong>不存在以 2 为最小公倍数的子数组。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>&#10;	<li><code>1 &lt;= nums[i], k &lt;= 1000</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：枚举 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>1000</mn>
</math></span>，可以从每个左端点向右扫描。某个元素不能整除 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 时，包含它的连续段的最小公倍数也不可能是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span>，因此立刻停止。停止之前，运行中的最小公倍数始终整除 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span>，从而不超过 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span>。若先把两数相乘再除以最大公约数， <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mo>&#xD7;</mo>
  <mi>b</mi>
</math></span> 会在真正的最小公倍数仍不超过 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>2</mn>
    <mrow data-mjx-texclass="ORD">
      <mn>31</mn>
    </mrow>
  </msup>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 时溢出，把本不是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 的段误判为答案。</p>
</blockquote>
<p>枚举每个下标作为左端点并向右延伸。遇到不能整除 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 的元素就停止。延伸过程中运行的最小公倍数始终整除 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span>，等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 时答案加一。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>2</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func subarrayLCM(nums []int, k int) (ans int) {</span></span>
<span class="line"><span>	for i := range nums {</span></span>
<span class="line"><span>		a := 1</span></span>
<span class="line"><span>		for _, b := range nums[i:] {</span></span>
<span class="line"><span>			if k%b != 0 {</span></span>
<span class="line"><span>				break</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			a = lcm(a, b)</span></span>
<span class="line"><span>			if a == k {</span></span>
<span class="line"><span>				ans++</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func gcd(a, b int) int {</span></span>
<span class="line"><span>	if b == 0 {</span></span>
<span class="line"><span>		return a</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return gcd(b, a%b)</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func lcm(a, b int) int {</span></span>
<span class="line"><span>	return a / gcd(a, b) * b</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/number-of-subarrays-with-lcm-equal-to-k" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2400-2499/2470.Number%20of%20Subarrays%20With%20LCM%20Equal%20to%20K/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2481" tabindex="-1">2481. 分割圆的最少切割次数 <a class="header-anchor" href="#q-2481" aria-label="Permalink to &quot;2481. 分割圆的最少切割次数 {#q-2481}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：几何、数学</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>圆内一个 <strong>有效切割</strong> ，符合以下二者之一：</p>&#10;&#10;<ul>&#10;	<li>该切割是两个端点在圆上的线段，且该线段经过圆心。</li>&#10;	<li>该切割是一端在圆心另一端在圆上的线段。</li>&#10;</ul>&#10;&#10;<p>一些有效和无效的切割如下图所示。</p>&#10;&#10;<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2400-2499/2481.Minimum%20Cuts%20to%20Divide%20a%20Circle/images/alldrawio.png" loading="lazy"></p>&#10;&#10;<p>给你一个整数 <code>n</code> ，请你返回将圆切割成相等的 <code>n</code> 等分的 <strong>最少</strong> 切割次数。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2400-2499/2481.Minimum%20Cuts%20to%20Divide%20a%20Circle/images/11drawio.png" loading="lazy"></p>&#10;&#10;<pre>&#10;<b>输入：</b>n = 4&#10;<b>输出：</b>2&#10;<b>解释：</b>&#10;上图展示了切割圆 2 次，得到四等分。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2400-2499/2481.Minimum%20Cuts%20to%20Divide%20a%20Circle/images/22drawio.png" loading="lazy"></p>&#10;&#10;<pre>&#10;<b>输入：</b>n = 3&#10;<b>输出：</b>3&#10;<strong>解释：</strong>&#10;最少需要切割 3 次，将圆切成三等分。&#10;少于 3 次切割无法将圆切成大小相等面积相同的 3 等分。&#10;同时可以观察到，第一次切割无法将圆切割开。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= n &lt;= 100</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：分类讨论 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>一刀是一条过圆心的直径方向。一块扇形不需要切割； <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为奇数时没有两条半径共线，需要 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 刀； <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为偶数时可两两共线，只需 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mrow data-mjx-texclass="ORD">
    <mo>/</mo>
  </mrow>
  <mn>2</mn>
</math></span> 刀。按奇偶分类即可。</p>
</blockquote>
<ul>
<li>当 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>=</mo>
  <mn>1</mn>
</math></span> 时，不需要切割，即切割次数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>；</li>
<li>当 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为奇数时，不存在共线的情况，最少需要 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 次切割；</li>
<li>当 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为偶数时，可以两两共线，最少需要 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mfrac>
    <mi>n</mi>
    <mn>2</mn>
  </mfrac>
</math></span> 次切割。</li>
</ul>
<p>综上，可以得到：</p>
<span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block">
  <mtext mathvariant="italic">ans</mtext>
  <mo>=</mo>
  <mrow data-mjx-texclass="INNER">
    <mo data-mjx-texclass="OPEN">{</mo>
    <mtable columnalign="left left" columnspacing="1em" rowspacing=".2em">
      <mtr>
        <mtd>
          <mi>n</mi>
          <mo>,</mo>
        </mtd>
        <mtd>
          <mi>n</mi>
          <mo>&gt;</mo>
          <mn>1</mn>
          <mtext mathvariant="italic">&#xA0;&#x4E14;&#xA0;</mtext>
          <mi>n</mi>
          <mtext mathvariant="italic">&#xA0;&#x4E3A;&#x5947;&#x6570;</mtext>
        </mtd>
      </mtr>
      <mtr>
        <mtd>
          <mfrac>
            <mi>n</mi>
            <mn>2</mn>
          </mfrac>
          <mo>,</mo>
        </mtd>
        <mtd>
          <mi>n</mi>
          <mtext mathvariant="italic">&#xA0;&#x4E3A;&#x5176;&#x5B83;</mtext>
        </mtd>
      </mtr>
    </mtable>
    <mo data-mjx-texclass="CLOSE" fence="true" stretchy="true" symmetric="true"></mo>
  </mrow>
</math></span><p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func numberOfCuts(n int) int {</span></span>
<span class="line"><span>	if n > 1 &#x26;&#x26; n%2 == 1 {</span></span>
<span class="line"><span>		return n</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return n >> 1</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/minimum-cuts-to-divide-a-circle" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2400-2499/2481.Minimum%20Cuts%20to%20Divide%20a%20Circle/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2507" tabindex="-1">2507. 使用质因数之和替换后可以取到的最小值 <a class="header-anchor" href="#q-2507" aria-label="Permalink to &quot;2507. 使用质因数之和替换后可以取到的最小值 {#q-2507}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数学、数论、素性测试、筛法、模拟、素数筛法、质因数分解</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个正整数 <code>n</code> 。</p>&#10;&#10;<p>请你将 <code>n</code> 的值替换为 <code>n</code> 的 <strong>质因数</strong> 之和，重复这一过程。</p>&#10;&#10;<ul>&#10;	<li>注意，如果 <code>n</code> 能够被某个质因数多次整除，则在求和时，应当包含这个质因数同样次数。</li>&#10;</ul>&#10;&#10;<p>返回<em> </em><code>n</code><em> </em>可以取到的最小值。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><strong>输入：</strong>n = 15&#10;<strong>输出：</strong>5&#10;<strong>解释：</strong>最开始，n = 15 。&#10;15 = 3 * 5 ，所以 n 替换为 3 + 5 = 8 。&#10;8 = 2 * 2 * 2 ，所以 n 替换为 2 + 2 + 2 = 6 。&#10;6 = 2 * 3 ，所以 n 替换为 2 + 3 = 5 。&#10;5 是 n 可以取到的最小值。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><strong>输入：</strong>n = 3&#10;<strong>输出：</strong>3&#10;<strong>解释：</strong>最开始，n = 3 。&#10;3 是 n 可以取到的最小值。</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：暴力模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>每次把 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 替换为其全部质因数之和，直至不再变化。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <msup>
    <mn>10</mn>
    <mn>5</mn>
  </msup>
</math></span>，直接模拟即可；质因数之和在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 合数时严格变小，素数时等于自身，故过程必然终止。</p>
<p>对当前值做试除分解并累加因子，若和等于原值则已到达不动点，否则继续。单次分解 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msqrt>
    <mi>n</mi>
  </msqrt>
  <mo stretchy="false">)</mo>
</math></span>，迭代次数很少。</p>
</blockquote>
<p>根据题意，我们可以得到一个质因数分解的过程，即将一个数不断地分解为质因数，分解不能分解。过程中将每次分解的质因数相加，递归或者迭代地进行即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msqrt>
    <mi>n</mi>
  </msqrt>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func smallestValue(n int) int {</span></span>
<span class="line"><span>	for {</span></span>
<span class="line"><span>		t, s := n, 0</span></span>
<span class="line"><span>		for i := 2; i &#x3C;= n/i; i++ {</span></span>
<span class="line"><span>			for n%i == 0 {</span></span>
<span class="line"><span>				s += i</span></span>
<span class="line"><span>				n /= i</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if n > 1 {</span></span>
<span class="line"><span>			s += n</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if s == t {</span></span>
<span class="line"><span>			return s</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		n = s</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/smallest-value-after-replacing-with-sum-of-prime-factors" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2500-2599/2507.Smallest%20Value%20After%20Replacing%20With%20Sum%20of%20Prime%20Factors/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2514" tabindex="-1">2514. 统计同位异构字符串数目 <a class="header-anchor" href="#q-2514" aria-label="Permalink to &quot;2514. 统计同位异构字符串数目 {#q-2514}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="困难">困难</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、数学、字符串、组合数学、计数、费马小定理</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个字符串 <code>s</code> ，它包含一个或者多个单词。单词之间用单个空格 <code>' '</code> 隔开。</p>&#10;&#10;<p>如果字符串 <code>t</code> 中第 <code>i</code> 个单词是 <code>s</code> 中第 <code>i</code> 个单词的一个 <strong>排列</strong> ，那么我们称字符串 <code>t</code> 是字符串 <code>s</code> 的同位异构字符串。</p>&#10;&#10;<ul>&#10;	<li>比方说，<code>&quot;acb dfe&quot;</code> 是 <code>&quot;abc def&quot;</code> 的同位异构字符串，但是 <code>&quot;def cab&quot;</code> 和 <code>&quot;adc bef&quot;</code> 不是。</li>&#10;</ul>&#10;&#10;<p>请你返回<em> </em><code>s</code> 的同位异构字符串的数目，由于答案可能很大，请你将它对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 后返回。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><b>输入：</b>s = &quot;too hot&quot;&#10;<b>输出：</b>18&#10;<b>解释：</b>输入字符串的一些同位异构字符串为 &quot;too hot&quot; ，&quot;oot hot&quot; ，&quot;oto toh&quot; ，&quot;too toh&quot; 以及 &quot;too oht&quot; 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><b>输入：</b>s = &quot;aa&quot;&#10;<b>输出：</b>1&#10;<strong>解释：</strong>输入字符串只有一个同位异构字符串。</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>s</code> 只包含小写英文字母和空格 <code>' '</code> 。</li>&#10;	<li>相邻单词之间由单个空格隔开。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>原串按空格分成若干单词，答案是各单词变位词个数的乘积，对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>10</mn>
    <mn>9</mn>
  </msup>
  <mo>+</mo>
  <mn>7</mn>
</math></span> 取模。单词长度之和达 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>10</mn>
    <mn>5</mn>
  </msup>
</math></span>，不能对每个单词枚举排列。</p>
<p>单词 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
</math></span> 的变位词数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi>w</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo>!</mo>
  <mstyle scriptlevel="0">
    <mspace width="0.167em"></mspace>
  </mstyle>
  <mrow data-mjx-texclass="ORD">
    <mo>/</mo>
  </mrow>
  <mstyle scriptlevel="0">
    <mspace width="0.167em"></mspace>
  </mstyle>
  <mo data-mjx-texclass="OP">&#x220F;</mo>
  <mo stretchy="false">(</mo>
  <msub>
    <mi>c</mi>
    <mi>i</mi>
  </msub>
  <mo>!</mo>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msub>
    <mi>c</mi>
    <mi>i</mi>
  </msub>
</math></span> 为各字母出现次数。从左到右扫描时， <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">ans</mtext>
</math></span> 累乘当前位置下标（即阶乘）， <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">mul</mtext>
</math></span> 累乘当前字母已出现次数（即分母）。最后乘 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">mul</mtext>
</math></span> 的模逆元即可一次算完所有单词。</p>
</blockquote>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>const mod int = 1e9 + 7</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func countAnagrams(s string) int {</span></span>
<span class="line"><span>	ans, mul := 1, 1</span></span>
<span class="line"><span>	for _, w := range strings.Split(s, " ") {</span></span>
<span class="line"><span>		cnt := [26]int{}</span></span>
<span class="line"><span>		for i, c := range w {</span></span>
<span class="line"><span>			i++</span></span>
<span class="line"><span>			cnt[c-'a']++</span></span>
<span class="line"><span>			ans = ans * i % mod</span></span>
<span class="line"><span>			mul = mul * cnt[c-'a'] % mod</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans * pow(mul, mod-2) % mod</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func pow(x, n int) int {</span></span>
<span class="line"><span>	res := 1</span></span>
<span class="line"><span>	for ; n > 0; n >>= 1 {</span></span>
<span class="line"><span>		if n&#x26;1 > 0 {</span></span>
<span class="line"><span>			res = res * x % mod</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		x = x * x % mod</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return res</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/count-anagrams" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2500-2599/2514.Count%20Anagrams/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2520" tabindex="-1">2520. 统计能整除数字的位数 <a class="header-anchor" href="#q-2520" aria-label="Permalink to &quot;2520. 统计能整除数字的位数 {#q-2520}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数学</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个整数 <code>num</code> ，返回 <code>num</code> 中能整除 <code>num</code> 的数位的数目。</p>&#10;&#10;<p>如果满足 <code>nums % val == 0</code> ，则认为整数 <code>val</code> 可以整除 <code>nums</code> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><strong>输入：</strong>num = 7&#10;<strong>输出：</strong>1&#10;<strong>解释：</strong>7 被自己整除，因此答案是 1 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><strong>输入：</strong>num = 121&#10;<strong>输出：</strong>2&#10;<strong>解释：</strong>121 可以被 1 整除，但无法被 2 整除。由于 1 出现两次，所以返回 2 。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre><strong>输入：</strong>num = 1248&#10;<strong>输出：</strong>4&#10;<strong>解释：</strong>1248 可以被它每一位上的数字整除，因此答案是 4 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= num &lt;= 10<sup>9</sup></code></li>&#10;	<li><code>num</code> 的数位中不含 <code>0</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：枚举 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>统计 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
</math></span> 中能整除自身的数位个数。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
</math></span> 至多十位，枚举每一位即可。</p>
<p>用除十取余依次取出数位 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
  <mi>a</mi>
  <mi>l</mi>
</math></span>，判断 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mo lspace="thickmathspace" rspace="thickmathspace">mod</mo>
  <mi>v</mi>
  <mi>a</mi>
  <mi>l</mi>
  <mo>=</mo>
  <mn>0</mn>
</math></span>。题目保证不含 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>，故无需处理除零。</p>
</blockquote>
<p>我们直接枚举整数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
</math></span> 的每一位上的数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
  <mi>a</mi>
  <mi>l</mi>
</math></span>，若 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
  <mi>a</mi>
  <mi>l</mi>
</math></span> 能够整除 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
</math></span>，那么答案加一。</p>
<p>枚举结束后，返回答案即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>log</mi>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func countDigits(num int) (ans int) {</span></span>
<span class="line"><span>	for x := num; x > 0; x /= 10 {</span></span>
<span class="line"><span>		if num%(x%10) == 0 {</span></span>
<span class="line"><span>			ans++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/count-the-digits-that-divide-a-number" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2500-2599/2520.Count%20the%20Digits%20That%20Divide%20a%20Number/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2521" tabindex="-1">2521. 数组乘积中的不同质因数数目 <a class="header-anchor" href="#q-2521" aria-label="Permalink to &quot;2521. 数组乘积中的不同质因数数目 {#q-2521}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、数学、最大公约数、数论、素性测试、筛法、素数筛法、质因数分解、欧几里得算法</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个正整数数组 <code>nums</code> ，对 <code>nums</code> 所有元素求积之后，找出并返回乘积中 <strong>不同质因数</strong> 的数目。</p>&#10;&#10;<p><strong>注意：</strong></p>&#10;&#10;<ul>&#10;	<li><strong>质数</strong> 是指大于 <code>1</code> 且仅能被 <code>1</code> 及自身整除的数字。</li>&#10;	<li>如果 <code>val2 / val1</code> 是一个整数，则整数 <code>val1</code> 是另一个整数 <code>val2</code> 的一个因数。</li>&#10;</ul>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><strong>输入：</strong>nums = [2,4,3,7,10,6]&#10;<strong>输出：</strong>4&#10;<strong>解释：</strong>&#10;nums 中所有元素的乘积是：2 * 4 * 3 * 7 * 10 * 6 = 10080 = 2<sup>5</sup> * 3<sup>2</sup> * 5 * 7 。&#10;共有 4 个不同的质因数，所以返回 4 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><strong>输入：</strong>nums = [2,4,8,16]&#10;<strong>输出：</strong>1&#10;<strong>解释：</strong>&#10;nums 中所有元素的乘积是：2 * 4 * 8 * 16 = 1024 = 2<sup>10</sup> 。&#10;共有 1 个不同的质因数，所以返回 1 。</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>&#10;	<li><code>2 &lt;= nums[i] &lt;= 1000</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 + 质因数分解 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>所求是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="OP">&#x220F;</mo>
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
</math></span> 的不同质因数个数。先算出乘积再分解， <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msub>
    <mi>m</mi>
    <mi>i</mi>
  </msub>
  <mo>&#x2264;</mo>
  <msup>
    <mn>10</mn>
    <mn>3</mn>
  </msup>
</math></span>、 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <msup>
    <mn>10</mn>
    <mn>4</mn>
  </msup>
</math></span> 时乘积会溢出且无必要：乘积的质因数就是各元素质因数的并。</p>
<p>对每个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 试除分解，把因子放入集合，最后返回集合大小。单次分解 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msqrt>
    <mi>m</mi>
  </msqrt>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</blockquote>
<p>对于数组中的每个元素，先对其进行质因数分解，然后将分解出的质因数加入哈希表中。最后返回哈希表的大小即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#xD7;</mo>
  <msqrt>
    <mi>m</mi>
  </msqrt>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mfrac>
    <mi>m</mi>
    <mrow>
      <mi>log</mi>
      <mo data-mjx-texclass="NONE">&#x2061;</mo>
      <mi>m</mi>
    </mrow>
  </mfrac>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span> 分别为数组的长度和数组中元素的最大值。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func distinctPrimeFactors(nums []int) int {</span></span>
<span class="line"><span>	s := map[int]bool{}</span></span>
<span class="line"><span>	for _, n := range nums {</span></span>
<span class="line"><span>		for i := 2; i &#x3C;= n/i; i++ {</span></span>
<span class="line"><span>			if n%i == 0 {</span></span>
<span class="line"><span>				s[i] = true</span></span>
<span class="line"><span>				for n%i == 0 {</span></span>
<span class="line"><span>					n /= i</span></span>
<span class="line"><span>				}</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if n > 1 {</span></span>
<span class="line"><span>			s[n] = true</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return len(s)</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/distinct-prime-factors-of-product-of-array" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2500-2599/2521.Distinct%20Prime%20Factors%20of%20Product%20of%20Array/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2523" tabindex="-1">2523. 范围内最接近的两个质数 <a class="header-anchor" href="#q-2523" aria-label="Permalink to &quot;2523. 范围内最接近的两个质数 {#q-2523}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数学、数论、素性测试、筛法、素数筛法</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你两个正整数 <code>left</code> 和 <code>right</code> ，请你找到两个整数 <code>num1</code> 和 <code>num2</code> ，它们满足：</p>&#10;&#10;<ul>&#10;	<li><code>left &lt;= nums1 &lt; nums2 &lt;= right </code> 。</li>&#10;	<li><code>nums1</code> 和 <code>nums2</code> 都是 <strong><span>质数</span></strong> 。</li>&#10;	<li><code>nums2 - nums1</code> 是满足上述条件的质数对中的 <strong>最小值</strong> 。</li>&#10;</ul>&#10;&#10;<p>请你返回正整数数组 <code>ans = [nums1, nums2]</code> 。如果有多个整数对满足上述条件，请你返回 <code>nums1</code> 最小的质数对。如果不存在符合题意的质数对，请你返回 <code>[-1, -1]</code> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>left = 10, right = 19&#10;<b>输出：</b>[11,13]&#10;<b>解释：</b>10 到 19 之间的质数为 11 ，13 ，17 和 19 。&#10;质数对的最小差值是 2 ，[11,13] 和 [17,19] 都可以得到最小差值。&#10;由于 11 比 17 小，我们返回第一个质数对。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>left = 4, right = 6&#10;<b>输出：</b>[-1,-1]&#10;<b>解释：</b>给定范围内只有一个质数，所以题目条件无法被满足。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= left &lt;= right &lt;= 10<sup>6</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：线性筛 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mtext mathvariant="italic">left</mtext>
  <mo>,</mo>
  <mtext mathvariant="italic">right</mtext>
  <mo stretchy="false">]</mo>
</math></span> 中找差最小的相邻质数对。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">right</mtext>
  <mo>&#x2264;</mo>
  <msup>
    <mn>10</mn>
    <mn>6</mn>
  </msup>
</math></span>，对区间内每个数单独判素会重复做试除。</p>
<p>线性筛一次求出 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mn>2</mn>
  <mo>,</mo>
  <mtext mathvariant="italic">right</mtext>
  <mo stretchy="false">]</mo>
</math></span> 的全部质数，再过滤落在区间内的部分，扫描相邻差并记录最小者。区间内质数不足两个则返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo stretchy="false">]</mo>
</math></span>。</p>
</blockquote>
<p>对于给定的范围 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mtext mathvariant="italic">left</mtext>
  <mo>,</mo>
  <mtext mathvariant="italic">right</mtext>
  <mo stretchy="false">]</mo>
</math></span>，我们可以使用线性筛求出所有质数，然后从小到大遍历质数，找到相邻的两个质数，其差值最小的质数对即为答案。</p>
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
  <mo>=</mo>
  <mtext mathvariant="italic">right</mtext>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func closestPrimes(left int, right int) []int {</span></span>
<span class="line"><span>	cnt := 0</span></span>
<span class="line"><span>	st := make([]bool, right+1)</span></span>
<span class="line"><span>	prime := make([]int, right+1)</span></span>
<span class="line"><span>	for i := 2; i &#x3C;= right; i++ {</span></span>
<span class="line"><span>		if !st[i] {</span></span>
<span class="line"><span>			prime[cnt] = i</span></span>
<span class="line"><span>			cnt++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		for j := 0; prime[j] &#x3C;= right/i; j++ {</span></span>
<span class="line"><span>			st[prime[j]*i] = true</span></span>
<span class="line"><span>			if i%prime[j] == 0 {</span></span>
<span class="line"><span>				break</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	i, j := -1, -1</span></span>
<span class="line"><span>	for k := 0; k &#x3C; cnt; k++ {</span></span>
<span class="line"><span>		if prime[k] >= left &#x26;&#x26; prime[k] &#x3C;= right {</span></span>
<span class="line"><span>			if i == -1 {</span></span>
<span class="line"><span>				i = k</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			j = k</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	ans := []int{-1, -1}</span></span>
<span class="line"><span>	if i == j || i == -1 {</span></span>
<span class="line"><span>		return ans</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	mi := 1 &#x3C;&#x3C; 30</span></span>
<span class="line"><span>	for k := i; k &#x3C; j; k++ {</span></span>
<span class="line"><span>		d := prime[k+1] - prime[k]</span></span>
<span class="line"><span>		if d &#x3C; mi {</span></span>
<span class="line"><span>			mi = d</span></span>
<span class="line"><span>			ans[0], ans[1] = prime[k], prime[k+1]</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/closest-prime-numbers-in-range" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2500-2599/2523.Closest%20Prime%20Numbers%20in%20Range/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2525" tabindex="-1">2525. 根据规则将箱子分类 <a class="header-anchor" href="#q-2525" aria-label="Permalink to &quot;2525. 根据规则将箱子分类 {#q-2525}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>2 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数学</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你四个整数 <code>length</code> ，<code>width</code> ，<code>height</code> 和 <code>mass</code> ，分别表示一个箱子的三个维度和质量，请你返回一个表示箱子 <strong>类别</strong> 的字符串。</p>&#10;&#10;<ul>&#10;	<li>如果满足以下条件，那么箱子是 <code>&quot;Bulky&quot;</code> 的：&#10;&#10;    <ul>&#10;    	<li>箱子 <strong>至少有一个</strong> 维度大于等于 <code>10<sup>4</sup></code> 。</li>&#10;    	<li>或者箱子的 <strong>体积</strong> 大于等于 <code>10<sup>9</sup></code> 。</li>&#10;    </ul>&#10;    </li>&#10;    <li>如果箱子的质量大于等于 <code>100</code> ，那么箱子是 <code>&quot;Heavy&quot;</code> 的。</li>&#10;    <li>如果箱子同时是 <code>&quot;Bulky&quot;</code> 和 <code>&quot;Heavy&quot;</code> ，那么返回类别为 <code>&quot;Both&quot;</code> 。</li>&#10;    <li>如果箱子既不是 <code>&quot;Bulky&quot;</code> ，也不是 <code>&quot;Heavy&quot;</code> ，那么返回类别为 <code>&quot;Neither&quot;</code> 。</li>&#10;    <li>如果箱子是 <code>&quot;Bulky&quot;</code> 但不是 <code>&quot;Heavy&quot;</code> ，那么返回类别为 <code>&quot;Bulky&quot;</code> 。</li>&#10;    <li>如果箱子是 <code>&quot;Heavy&quot;</code> 但不是 <code>&quot;Bulky&quot;</code> ，那么返回类别为 <code>&quot;Heavy&quot;</code> 。</li>&#10;&#10;</ul>&#10;&#10;<p><strong>注意</strong>，箱子的体积等于箱子的长度、宽度和高度的乘积。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>length = 1000, width = 35, height = 700, mass = 300&#10;<b>输出：</b>&quot;Heavy&quot;&#10;<b>解释：</b>&#10;箱子没有任何维度大于等于 10<sup>4 </sup>。&#10;体积为 24500000 &lt;= 10<sup>9 </sup>。所以不能归类为 &quot;Bulky&quot; 。&#10;但是质量 >= 100 ，所以箱子是 &quot;Heavy&quot; 的。&#10;由于箱子不是 &quot;Bulky&quot; 但是是 &quot;Heavy&quot; ，所以我们返回 &quot;Heavy&quot; 。</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>length = 200, width = 50, height = 800, mass = 50&#10;<b>输出：</b>&quot;Neither&quot;&#10;<b>解释：</b>&#10;箱子没有任何维度大于等于 10<sup>4</sup> 。&#10;体积为 8 * 10<sup>6</sup> &lt;= 10<sup>9</sup> 。所以不能归类为 &quot;Bulky&quot; 。&#10;质量小于 100 ，所以不能归类为 &quot;Heavy&quot; 。&#10;由于不属于上述两者任何一类，所以我们返回 &quot;Neither&quot; 。</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= length, width, height &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>1 &lt;= mass &lt;= 10<sup>3</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>箱子按边长、体积是否达到“笨重”阈值以及质量是否达到“沉重”阈值分成四类。判断条件均为常数次比较。</p>
<p>把 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">bulky</mtext>
</math></span>、 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">heavy</mtext>
</math></span> 作成 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
  <mrow data-mjx-texclass="ORD">
    <mo>/</mo>
  </mrow>
  <mn>1</mn>
</math></span>，用 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">heavy</mtext>
  <mo>&#x226A;</mo>
  <mn>1</mn>
  <mo>&#x2223;</mo>
  <mtext mathvariant="italic">bulky</mtext>
</math></span> 作为下标，在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mtext mathvariant="italic">Neither</mtext>
  <mo>,</mo>
  <mtext mathvariant="italic">Bulky</mtext>
  <mo>,</mo>
  <mtext mathvariant="italic">Heavy</mtext>
  <mo>,</mo>
  <mtext mathvariant="italic">Both</mtext>
  <mo stretchy="false">]</mo>
</math></span> 中取值，避免多层分支。</p>
</blockquote>
<p>根据题意模拟即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
<p><strong>本站例解</strong>　固定质量看尺寸，再固定尺寸看质量。边长 <code v-pre>10000</code> 或体积 <code v-pre>10^9</code> 恰好达标时都算大件。</p>
<table tabindex="0">
<thead>
<tr>
<th>长、宽、高</th>
<th>质量为 99</th>
<th>质量为 100</th>
</tr>
</thead>
<tbody>
<tr>
<td><code v-pre>1, 1, 1</code></td>
<td><code v-pre>Neither</code></td>
<td><code v-pre>Heavy</code></td>
</tr>
<tr>
<td><code v-pre>10000, 1, 1</code> 或 <code v-pre>1000, 1000, 1000</code></td>
<td><code v-pre>Bulky</code></td>
<td><code v-pre>Both</code></td>
</tr>
</tbody>
</table>
<p>三边最大均为 <code v-pre>10^5</code>，体积可达 <code v-pre>10^15</code>。若平台的 <code v-pre>int</code> 只有 32 位，应先将三边转为 <code v-pre>int64</code> 再相乘。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func categorizeBox(length int, width int, height int, mass int) string {</span></span>
<span class="line"><span>	v := length * width * height</span></span>
<span class="line"><span>	i := 0</span></span>
<span class="line"><span>	if length >= 10000 || width >= 10000 || height >= 10000 || v >= 1000000000 {</span></span>
<span class="line"><span>		i |= 1</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	if mass >= 100 {</span></span>
<span class="line"><span>		i |= 2</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	d := [4]string{"Neither", "Bulky", "Heavy", "Both"}</span></span>
<span class="line"><span>	return d[i]</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<details class="details custom-block"><summary>方法二：分别判断尺寸与质量 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>方法一用位组合映射四类。若更看重可读性，则按“同时成立 / 仅笨重 / 仅沉重 / 皆否”依次判断，结果与映射表一致。</p>
</blockquote>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func categorizeBox(length int, width int, height int, mass int) string {</span></span>
<span class="line"><span>	v := length * width * height</span></span>
<span class="line"><span>	bulky := length >= 1e4 || width >= 1e4 || height >= 1e4 || v >= 1e9</span></span>
<span class="line"><span>	heavy := mass >= 100</span></span>
<span class="line"><span>	if bulky &#x26;&#x26; heavy {</span></span>
<span class="line"><span>		return "Both"</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	if bulky {</span></span>
<span class="line"><span>		return "Bulky"</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	if heavy {</span></span>
<span class="line"><span>		return "Heavy"</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return "Neither"</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/categorize-box-according-to-criteria" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2500-2599/2525.Categorize%20Box%20According%20to%20Criteria/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2535" tabindex="-1">2535. 数组元素和与数字和的绝对差 <a class="header-anchor" href="#q-2535" aria-label="Permalink to &quot;2535. 数组元素和与数字和的绝对差 {#q-2535}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、数学</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个正整数数组 <code>nums</code> 。</p>&#10;&#10;<ul>&#10;	<li><strong>元素和</strong> 是 <code>nums</code> 中的所有元素相加求和。</li>&#10;	<li><strong>数字和</strong> 是 <code>nums</code> 中每一个元素的每一数位（重复数位需多次求和）相加求和。</li>&#10;</ul>&#10;&#10;<p>返回 <strong>元素和</strong> 与 <strong>数字和</strong> 的绝对差。</p>&#10;&#10;<p><strong>注意：</strong>两个整数 <code>x</code> 和 <code>y</code> 的绝对差定义为 <code>|x - y|</code> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [1,15,6,3]&#10;<strong>输出：</strong>9&#10;<strong>解释：</strong>&#10;nums 的元素和是 1 + 15 + 6 + 3 = 25 。&#10;nums 的数字和是 1 + 1 + 5 + 6 + 3 = 16 。&#10;元素和与数字和的绝对差是 |25 - 16| = 9 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [1,2,3,4]&#10;<strong>输出：</strong>0&#10;<strong>解释：</strong>&#10;nums 的元素和是 1 + 2 + 3 + 4 = 10 。&#10;nums 的数字和是 1 + 2 + 3 + 4 = 10 。&#10;元素和与数字和的绝对差是 |10 - 10| = 0 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums.length &lt;= 2000</code></li>&#10;	<li><code>1 &lt;= nums[i] &lt;= 2000</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>元素和减去各位数字之和的绝对值。每个数拆位即可，无需额外结构。</p>
<p>遍历时累加原值到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>，同时除十取余累加到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>y</mi>
</math></span>。元素和从不小于数字和，直接返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>&#x2212;</mo>
  <mi>y</mi>
</math></span>。</p>
</blockquote>
<p>我们遍历数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">nums</mtext>
</math></span>，计算元素和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 和数字和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>y</mi>
</math></span>，最后返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi>x</mi>
  <mo>&#x2212;</mo>
  <mi>y</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
</math></span> 即可。由于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 一定大于等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>y</mi>
</math></span>，所以我们也可以直接返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>&#x2212;</mo>
  <mi>y</mi>
</math></span>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#xD7;</mo>
  <msub>
    <mi>log</mi>
    <mrow data-mjx-texclass="ORD">
      <mn>10</mn>
    </mrow>
  </msub>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mi>M</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>M</mi>
</math></span> 分别是数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">nums</mtext>
</math></span> 的长度和数组中元素的最大值。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func differenceOfSum(nums []int) int {</span></span>
<span class="line"><span>	var x, y int</span></span>
<span class="line"><span>	for _, v := range nums {</span></span>
<span class="line"><span>		x += v</span></span>
<span class="line"><span>		for ; v > 0; v /= 10 {</span></span>
<span class="line"><span>			y += v % 10</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return x - y</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/difference-between-element-sum-and-digit-sum-of-an-array" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2500-2599/2535.Difference%20Between%20Element%20Sum%20and%20Digit%20Sum%20of%20an%20Array/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2539" tabindex="-1">2539. 好子序列的个数 🔒 <a class="header-anchor" href="#q-2539" aria-label="Permalink to &quot;2539. 好子序列的个数 🔒 {#q-2539}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、数学、字符串、组合数学、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>如果字符串的某个 <strong>子序列</strong> 不为空，且其中每一个字符出现的频率都相同，就认为该子序列是一个好子序列。</p>&#10;&#10;<p>给你一个字符串 <code>s</code> ，请你统计并返回它的好子序列的个数。由于答案的值可能非常大，请返回对 <code>10<sup>9</sup> + 7</code> 取余的结果作为答案。</p>&#10;&#10;<p>字符串的 <strong>子序列</strong> 是指，通过删除一些（也可以不删除）字符且不改变剩余字符相对位置所组成的新字符串。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;aabb&quot;&#10;<strong>输出：</strong>11&#10;<strong>解释：</strong>s 的子序列的总数为 <code>2<sup>4 </sup>= 16 。其中，有 5 个子序列不是好子序列，分别是 </code>&quot;<em><strong>aab</strong></em>b&quot;，&quot;a<em><strong>abb</strong></em>&quot;，&quot;<strong><em>a</em></strong>a<em><strong>bb</strong></em>&quot;，&quot;<em><strong>aa</strong></em>b<em><strong>b</strong></em>&quot; 以及空字符串。因此，好子序列的个数为 16 <code>- 5 = 11</code> 。</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;leet&quot;&#10;<strong>输出：</strong>12&#10;<strong>解释：</strong>s 的子序列的总数为 <code>2<sup>4 </sup>= 16 。</code>其中，<code>有 4 个子序列不是好子序列，分别是 </code>&quot;<em><strong>lee</strong></em>t&quot;，&quot;l<em><strong>eet</strong></em>&quot;，&quot;<em><strong>leet</strong></em>&quot; 以及空字符串。因此，好子序列的个数为 16 <code>- 4 = 12</code> 。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;abcd&quot;&#10;<strong>输出：</strong>15&#10;<strong>解释：</strong>s 所有非空子序列均为好子序列。因此，好子序列的个数为 16<code> - 1 = 15</code> 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>&#10;	<li><code>s</code> 仅由小写英文字母组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：枚举 + 组合计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>好子序列要求其中出现过的每种字母次数相同且非空。子序列个数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>2</mn>
    <mi>n</mi>
  </msup>
</math></span>，不能枚举；字母只有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>26</mn>
</math></span> 种，真正约束的是各字母频次。</p>
<p>枚举公共次数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>=</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mo>&#x2026;</mo>
  <mo>,</mo>
  <mi>m</mi>
  <mi>x</mi>
</math></span>。对频次 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
  <mo>&#x2265;</mo>
  <mi>i</mi>
</math></span> 的字母，可选 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mrow data-mjx-texclass="ORD">
    <mrow data-mjx-texclass="OPEN">
      <mo minsize="1.2em" maxsize="1.2em">(</mo>
    </mrow>
    <mfrac linethickness="0">
      <mi>v</mi>
      <mi>i</mi>
    </mfrac>
    <mrow data-mjx-texclass="CLOSE">
      <mo minsize="1.2em" maxsize="1.2em">)</mo>
    </mrow>
  </mrow>
</math></span> 种取法或完全不取，方案数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mrow data-mjx-texclass="ORD">
    <mrow data-mjx-texclass="OPEN">
      <mo minsize="1.2em" maxsize="1.2em">(</mo>
    </mrow>
    <mfrac linethickness="0">
      <mi>v</mi>
      <mi>i</mi>
    </mfrac>
    <mrow data-mjx-texclass="CLOSE">
      <mo minsize="1.2em" maxsize="1.2em">)</mo>
    </mrow>
  </mrow>
  <mo>+</mo>
  <mn>1</mn>
</math></span>；频次不足 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 的字母必须不出现。各字母方案相乘后减去全不选，再对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 求和。阶乘与逆元预处理组合数。</p>
</blockquote>
<p>由于题目说的是子序列中字母出现的次数，因此，我们可以先用一个数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 统计字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 中每个字母出现的次数，记最大的次数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>x</mi>
</math></span>。</p>
<p>接下来，我们在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mn>2.</mn>
  <mo>.</mo>
  <mi>m</mi>
  <mi>x</mi>
  <mo stretchy="false">]</mo>
</math></span> 范围内枚举子序列中字母出现的次数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span>，然后枚举所有出现过的字母，如果该字母 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
</math></span> 的出现次数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
  <mo stretchy="false">[</mo>
  <mi>c</mi>
  <mo stretchy="false">]</mo>
</math></span> 大于等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span>，那么我们可以从这 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
  <mo stretchy="false">[</mo>
  <mi>c</mi>
  <mo stretchy="false">]</mo>
</math></span> 个相同字母中选择其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 个，也可以一个都不选，那么当前字母的可选方案数就是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>o</mi>
  <mi>m</mi>
  <mi>b</mi>
  <mo stretchy="false">(</mo>
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
  <mo stretchy="false">[</mo>
  <mi>c</mi>
  <mo stretchy="false">]</mo>
  <mo>,</mo>
  <mi>i</mi>
  <mo stretchy="false">)</mo>
  <mo>+</mo>
  <mn>1</mn>
</math></span>，将所有可选方案数相乘，可以得到当前次数的所有子序列次数，将次数减去 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 累加到答案中。</p>
<p>那么问题的关键在于如何快速求出 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>o</mi>
  <mi>m</mi>
  <mi>b</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>,</mo>
  <mi>k</mi>
  <mo stretchy="false">)</mo>
</math></span>，我们可以用逆元来求解，具体实现见代码。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#xD7;</mo>
  <mi>C</mi>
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
</math></span> 的长度，而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>C</mi>
</math></span> 是字符集的大小，本题中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>C</mi>
  <mo>=</mo>
  <mn>26</mn>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>const n = 1e4 + 1</span></span>
<span class="line"><span>const mod = 1e9 + 7</span></span>
<span class="line"><span></span></span>
<span class="line"><span>var f = make([]int, n)</span></span>
<span class="line"><span>var g = make([]int, n)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func qmi(a, k, p int) int {</span></span>
<span class="line"><span>	res := 1</span></span>
<span class="line"><span>	for k != 0 {</span></span>
<span class="line"><span>		if k&#x26;1 == 1 {</span></span>
<span class="line"><span>			res = res * a % p</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		k >>= 1</span></span>
<span class="line"><span>		a = a * a % p</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return res</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func init() {</span></span>
<span class="line"><span>	f[0], g[0] = 1, 1</span></span>
<span class="line"><span>	for i := 1; i &#x3C; n; i++ {</span></span>
<span class="line"><span>		f[i] = f[i-1] * i % mod</span></span>
<span class="line"><span>		g[i] = qmi(f[i], mod-2, mod)</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func comb(n, k int) int {</span></span>
<span class="line"><span>	return (f[n] * g[k] % mod) * g[n-k] % mod</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func countGoodSubsequences(s string) (ans int) {</span></span>
<span class="line"><span>	cnt := [26]int{}</span></span>
<span class="line"><span>	mx := 1</span></span>
<span class="line"><span>	for _, c := range s {</span></span>
<span class="line"><span>		cnt[c-'a']++</span></span>
<span class="line"><span>		mx = max(mx, cnt[c-'a'])</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for i := 1; i &#x3C;= mx; i++ {</span></span>
<span class="line"><span>		x := 1</span></span>
<span class="line"><span>		for _, v := range cnt {</span></span>
<span class="line"><span>			if v >= i {</span></span>
<span class="line"><span>				x = (x * (comb(v, i) + 1)) % mod</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		ans = (ans + x - 1) % mod</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/count-the-number-of-good-subsequences" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2500-2599/2539.Count%20the%20Number%20of%20Good%20Subsequences/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2543" tabindex="-1">2543. 判断一个点是否可以到达 <a class="header-anchor" href="#q-2543" aria-label="Permalink to &quot;2543. 判断一个点是否可以到达 {#q-2543}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="困难">困难</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数学、最大公约数、数论、欧几里得算法</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个无穷大的网格图。一开始你在 <code>(1, 1)</code> ，你需要通过有限步移动到达点 <code>(targetX, targetY)</code> 。</p>&#10;&#10;<p><b>每一步</b> ，你可以从点 <code>(x, y)</code> 移动到以下点之一：</p>&#10;&#10;<ul>&#10;	<li><code>(x, y - x)</code></li>&#10;	<li><code>(x - y, y)</code></li>&#10;	<li><code>(2 * x, y)</code></li>&#10;	<li><code>(x, 2 * y)</code></li>&#10;</ul>&#10;&#10;<p>给你两个整数 <code>targetX</code> 和 <code>targetY</code> ，分别表示你最后需要到达点的 X 和 Y 坐标。如果你可以从 <code>(1, 1)</code> 出发到达这个点，请你返回<code>true</code> ，否则返回<em> </em><code>false</code><em> </em>。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><b>输入：</b>targetX = 6, targetY = 9&#10;<b>输出：</b>false&#10;<b>解释：</b>没法从 (1,1) 出发到达 (6,9) ，所以返回 false 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><b>输入：</b>targetX = 4, targetY = 7&#10;<b>输出：</b>true&#10;<b>解释：</b>你可以按照以下路径到达：(1,1) -> (1,2) -> (1,4) -> (1,8) -> (1,7) -> (2,7) -> (4,7) 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= targetX, targetY &lt;= 10<sup>9</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：数学 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>从 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span> 出发，可把当前点变为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>+</mo>
  <mi>y</mi>
  <mo>,</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span>、 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>,</mo>
  <mi>x</mi>
  <mo>+</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span> 或把某一坐标翻倍。坐标可达 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>10</mn>
    <mn>9</mn>
  </msup>
</math></span>，不能搜索。</p>
<p>前两种移动不改变 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="OP" movablelimits="true">gcd</mo>
</math></span>，后两种只把 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="OP" movablelimits="true">gcd</mo>
</math></span> 乘上 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 的幂，故终点的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="OP" movablelimits="true">gcd</mo>
</math></span> 必须是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 的幂。反之，从终点反复除二并把较大奇数换成 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mtext mathvariant="italic">x</mtext>
  <mo>+</mo>
  <mtext mathvariant="italic">y</mtext>
  <mo stretchy="false">)</mo>
  <mrow data-mjx-texclass="ORD">
    <mo>/</mo>
  </mrow>
  <mn>2</mn>
</math></span> 可一直缩小到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。因此判断 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="OP" movablelimits="true">gcd</mo>
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>,</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span> 是否为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 的幂即可，即 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mi mathvariant="normal">&amp;</mi>
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
  <mo>=</mo>
  <mn>0</mn>
</math></span>。</p>
</blockquote>
<p>我们注意到，前两种移动方式不会改变横、纵坐标的最大公约数，而后两种移动方式可以使得横、纵坐标的最大公约数乘上 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 的幂次。也就是说，最后的横、纵坐标的最大公约数必须是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 的幂次。最大公约数不是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 的幂次，那么就无法到达。</p>
<p>接下来，我们证明，任意满足 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>g</mi>
  <mi>c</mi>
  <mi>d</mi>
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>,</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
  <mo>=</mo>
  <msup>
    <mn>2</mn>
    <mi>k</mi>
  </msup>
</math></span> 的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>,</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span> 均可达。</p>
<p>我们将移动方式反转一下，即从终点往回走，那么 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>,</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span> 可以移动到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>,</mo>
  <mi>x</mi>
  <mo>+</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span>, <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>+</mo>
  <mi>y</mi>
  <mo>,</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span>, <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mfrac>
    <mi>x</mi>
    <mn>2</mn>
  </mfrac>
  <mo>,</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>,</mo>
  <mfrac>
    <mi>y</mi>
    <mn>2</mn>
  </mfrac>
  <mo stretchy="false">)</mo>
</math></span>。</p>
<p>只要 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 或 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>y</mi>
</math></span> 是偶数，我们就将其除以 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span>，直到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>y</mi>
</math></span> 均为奇数。此时，若 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>&#x2260;</mo>
  <mi>y</mi>
</math></span>，不妨设 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>&gt;</mo>
  <mi>y</mi>
</math></span>，那么 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mfrac>
    <mrow>
      <mi>x</mi>
      <mo>+</mo>
      <mi>y</mi>
    </mrow>
    <mn>2</mn>
  </mfrac>
  <mo>&lt;</mo>
  <mi>x</mi>
</math></span>。由于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>+</mo>
  <mi>y</mi>
</math></span> 是偶数，我们可以通过操作从 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>,</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span> 移动到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>+</mo>
  <mi>y</mi>
  <mo>,</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span>，再移动到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mfrac>
    <mrow>
      <mi>x</mi>
      <mo>+</mo>
      <mi>y</mi>
    </mrow>
    <mn>2</mn>
  </mfrac>
  <mo>,</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span>。也就是说，我们总能让 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>y</mi>
</math></span> 不断变小。循环结束时，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>=</mo>
  <mi>y</mi>
  <mo>=</mo>
  <mn>1</mn>
</math></span>，说明可以到达。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>log</mi>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mo stretchy="false">(</mo>
  <mo data-mjx-texclass="OP" movablelimits="true">min</mo>
  <mo stretchy="false">(</mo>
  <mi>t</mi>
  <mi>a</mi>
  <mi>r</mi>
  <mi>g</mi>
  <mi>e</mi>
  <mi>t</mi>
  <mi>X</mi>
  <mo>,</mo>
  <mi>t</mi>
  <mi>a</mi>
  <mi>r</mi>
  <mi>g</mi>
  <mi>e</mi>
  <mi>t</mi>
  <mi>Y</mi>
  <mo stretchy="false">)</mo>
  <mo stretchy="false">)</mo>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func isReachable(targetX int, targetY int) bool {</span></span>
<span class="line"><span>	x := gcd(targetX, targetY)</span></span>
<span class="line"><span>	return x&#x26;(x-1) == 0</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func gcd(a, b int) int {</span></span>
<span class="line"><span>	if b == 0 {</span></span>
<span class="line"><span>		return a</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return gcd(b, a%b)</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/check-if-point-is-reachable" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2500-2599/2543.Check%20if%20Point%20Is%20Reachable/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2544" tabindex="-1">2544. 交替数字和 <a class="header-anchor" href="#q-2544" aria-label="Permalink to &quot;2544. 交替数字和 {#q-2544}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数学</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个正整数 <code>n</code> 。<code>n</code> 中的每一位数字都会按下述规则分配一个符号：</p>&#10;&#10;<ul>&#10;	<li><strong>最高有效位</strong> 上的数字分配到 <strong>正</strong> 号。</li>&#10;	<li>剩余每位上数字的符号都与其相邻数字相反。</li>&#10;</ul>&#10;&#10;<p>返回所有数字及其对应符号的和。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>n = 521&#10;<strong>输出：</strong>4&#10;<strong>解释：</strong>(+5) + (-2) + (+1) = 4</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>n = 111&#10;<strong>输出：</strong>1&#10;<strong>解释：</strong>(+1) + (-1) + (+1) = 1&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>n = 886996&#10;<strong>输出：</strong>0&#10;<strong>解释：</strong>(+8) + (-8) + (+6) + (-9) + (+9) + (-6) = 0&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>&#10;</ul>&#10;&#10;<p> </p></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>从最高位起正负交替求和。位数很少，转成十进制字符串后按下标奇偶加权即可。</p>
</blockquote>
<p>直接根据题目描述模拟即可。</p>
<p>我们定义一个初始符号 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mi>i</mi>
  <mi>g</mi>
  <mi>n</mi>
  <mo>=</mo>
  <mn>1</mn>
</math></span>，然后从最高有效位开始，每次取出一位数字 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>，与 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mi>i</mi>
  <mi>g</mi>
  <mi>n</mi>
</math></span> 相乘，将结果加到答案中，然后将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mi>i</mi>
  <mi>g</mi>
  <mi>n</mi>
</math></span> 取反，继续处理下一位数字，直到处理完所有数字。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>log</mi>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>log</mi>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为给定数字。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func alternateDigitSum(n int) (ans int) {</span></span>
<span class="line"><span>	sign := 1</span></span>
<span class="line"><span>	for _, c := range strconv.Itoa(n) {</span></span>
<span class="line"><span>		x := int(c - '0')</span></span>
<span class="line"><span>		ans += sign * x</span></span>
<span class="line"><span>		sign *= -1</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/alternating-digit-sum" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2500-2599/2544.Alternating%20Digit%20Sum/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2549" tabindex="-1">2549. 统计桌面上的不同数字 <a class="header-anchor" href="#q-2549" aria-label="Permalink to &quot;2549. 统计桌面上的不同数字 {#q-2549}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、数学、模拟</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个正整数 <code>n</code> ，开始时，它放在桌面上。在 <code>10<sup>9</sup></code> 天内，每天都要执行下述步骤：</p>&#10;&#10;<ul>&#10;	<li>对于出现在桌面上的每个数字 <code>x</code> ，找出符合 <code>1 &lt;= i &lt;= n</code> 且满足 <code>x % i == 1</code> 的所有数字 <code>i</code> 。</li>&#10;	<li>然后，将这些数字放在桌面上。</li>&#10;</ul>&#10;&#10;<p>返回在 <code>10<sup>9</sup></code> 天之后，出现在桌面上的 <strong>不同</strong> 整数的数目。</p>&#10;&#10;<p><strong>注意：</strong></p>&#10;&#10;<ul>&#10;	<li>一旦数字放在桌面上，则会一直保留直到结束。</li>&#10;	<li><code>%</code> 表示取余运算。例如，<code>14 % 3</code> 等于 <code>2</code> 。</li>&#10;</ul>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>n = 5&#10;<strong>输出：</strong>4&#10;<strong>解释：</strong>最开始，5 在桌面上。 &#10;第二天，2 和 4 也出现在桌面上，因为 5 % 2 == 1 且 5 % 4 == 1 。 &#10;再过一天 3 也出现在桌面上，因为 4 % 3 == 1 。 &#10;在十亿天结束时，桌面上的不同数字有 2 、3 、4 、5 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>n = 3 &#10;<strong>输出：</strong>2&#10;<strong>解释：</strong> &#10;因为 3 % 2 == 1 ，2 也出现在桌面上。 &#10;在十亿天结束时，桌面上的不同数字只有两个：2 和 3 。 &#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= n &lt;= 100</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：脑筋急转弯 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>每天若 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 在黑板上且 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
  <mo>&lt;</mo>
  <mi>y</mi>
  <mo>&lt;</mo>
  <mi>x</mi>
</math></span>、 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo lspace="thickmathspace" rspace="thickmathspace">mod</mo>
  <mi>y</mi>
  <mo>=</mo>
  <mn>1</mn>
</math></span>，则可写入 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>y</mi>
</math></span>。从 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 出发， <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo lspace="thickmathspace" rspace="thickmathspace">mod</mo>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
  <mo>=</mo>
  <mn>1</mn>
</math></span>（ <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&gt;</mo>
  <mn>1</mn>
</math></span>），故 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 必然出现，进而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>2</mn>
  <mo>,</mo>
  <mo>&#x2026;</mo>
  <mo>,</mo>
  <mn>2</mn>
</math></span> 都会出现， <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 永远写不上去。</p>
<p>不同数字个数因此为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>，并在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>=</mo>
  <mn>1</mn>
</math></span> 时为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>。无需模拟过程。</p>
</blockquote>
<p>由于每一次对桌面上的数字 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 进行操作，会使得数字 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 也出现在桌面上，因此最终桌面上的数字为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mn>2</mn>
  <mo>,</mo>
  <mo>.</mo>
  <mo>.</mo>
  <mo>.</mo>
  <mi>n</mi>
  <mo stretchy="false">]</mo>
</math></span>，共 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 个数字。</p>
<p>注意到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 可能为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，因此需要特判。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func distinctIntegers(n int) int {</span></span>
<span class="line"><span>	return max(1, n-1)</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/count-distinct-numbers-on-board" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2500-2599/2549.Count%20Distinct%20Numbers%20on%20Board/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2550" tabindex="-1">2550. 猴子碰撞的方法数 <a class="header-anchor" href="#q-2550" aria-label="Permalink to &quot;2550. 猴子碰撞的方法数 {#q-2550}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：递归、数学</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>现在有一个正凸多边形，其上共有 <code>n</code> 个顶点。顶点按顺时针方向从 <code>0</code> 到 <code>n - 1</code> 依次编号。每个顶点上 <strong>正好有一只猴子</strong> 。下图中是一个 6 个顶点的凸多边形。</p>&#10;&#10;<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2500-2599/2550.Count%20Collisions%20of%20Monkeys%20on%20a%20Polygon/images/hexagon.jpg" loading="lazy"></p>&#10;&#10;<p>每个猴子同时移动到相邻的顶点。顶点 <code>i</code> 的相邻顶点可以是：</p>&#10;&#10;<ul>&#10;	<li>顺时针方向的顶点 <code>(i + 1) % n</code> ，或</li>&#10;	<li>逆时针方向的顶点 <code>(i - 1 + n) % n</code> 。</li>&#10;</ul>&#10;&#10;<p>如果移动后至少有两只猴子停留在同一个顶点上或者相交在一条边上，则会发生 <strong>碰撞</strong> 。</p>&#10;&#10;<p>返回猴子至少发生 <strong>一次碰撞 </strong>的移动方法数。由于答案可能非常大，请返回对 <code>10<sup>9</sup>+7</code> 取余后的结果。</p>&#10;&#10;<p><strong>注意</strong>，每只猴子只能移动一次。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>n = 3&#10;<strong>输出：</strong>6&#10;<strong>解释：</strong>共计 8 种移动方式。&#10;下面列出两种会发生碰撞的方式：&#10;- 猴子 1 顺时针移动；猴子 2 逆时针移动；猴子 3 顺时针移动。猴子 1 和猴子 2 碰撞。&#10;- 猴子 1 逆时针移动；猴子 2 逆时针移动；猴子 3 顺时针移动。猴子 1 和猴子 3 碰撞。&#10;可以证明，有 6 种让猴子碰撞的方法。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>n = 4&#10;<strong>输出：</strong>14&#10;<strong>解释：</strong>可以证明，有 14 种让猴子碰撞的方法。</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>3 &lt;= n &lt;= 10<sup>9</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：数学（快速幂） · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>正多边形顶点上的猴子同时顺时针或逆时针走一步，求会发生碰撞的走法数。每只猴子两种方向，共 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>2</mn>
    <mi>n</mi>
  </msup>
</math></span> 种；仅全体同向的两种不会相遇。</p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 可达 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>10</mn>
    <mn>9</mn>
  </msup>
</math></span>，不能枚举。快速幂求 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>2</mn>
    <mi>n</mi>
  </msup>
  <mo lspace="thickmathspace" rspace="thickmathspace">mod</mo>
  <mo stretchy="false">(</mo>
  <msup>
    <mn>10</mn>
    <mn>9</mn>
  </msup>
  <mo>+</mo>
  <mn>7</mn>
  <mo stretchy="false">)</mo>
</math></span> 再减 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span>，注意减法借位。</p>
</blockquote>
<p>根据题目描述，每一只猴子都有两种移动方式，即顺时针或逆时针。因此，一共有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>2</mn>
    <mi>n</mi>
  </msup>
</math></span> 种移动方式。不碰撞的移动方式只有两种，即所有猴子都顺时针移动或所有猴子都逆时针移动。因此，碰撞的移动方式有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>2</mn>
    <mi>n</mi>
  </msup>
  <mo>&#x2212;</mo>
  <mn>2</mn>
</math></span> 种。</p>
<p>我们可以用快速幂求出 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>2</mn>
    <mi>n</mi>
  </msup>
</math></span> 的值，然后用 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>2</mn>
    <mi>n</mi>
  </msup>
  <mo>&#x2212;</mo>
  <mn>2</mn>
</math></span> 求出碰撞的移动方式数，最后对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>10</mn>
    <mn>9</mn>
  </msup>
  <mo>+</mo>
  <mn>7</mn>
</math></span> 取余即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>log</mi>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为猴子的数量。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func monkeyMove(n int) int {</span></span>
<span class="line"><span>	const mod = 1e9 + 7</span></span>
<span class="line"><span>	qpow := func(a, n int) int {</span></span>
<span class="line"><span>		ans := 1</span></span>
<span class="line"><span>		for ; n > 0; n >>= 1 {</span></span>
<span class="line"><span>			if n&#x26;1 == 1 {</span></span>
<span class="line"><span>				ans = ans * a % mod</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			a = a * a % mod</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		return ans</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return (qpow(2, n) - 2 + mod) % mod</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/count-collisions-of-monkeys-on-a-polygon" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2500-2599/2550.Count%20Collisions%20of%20Monkeys%20on%20a%20Polygon/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2575" tabindex="-1">2575. 找出字符串的可整除数组 <a class="header-anchor" href="#q-2575" aria-label="Permalink to &quot;2575. 找出字符串的可整除数组 {#q-2575}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、数学、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个下标从 <strong>0</strong> 开始的字符串 <code>word</code> ，长度为 <code>n</code> ，由从 <code>0</code> 到 <code>9</code> 的数字组成。另给你一个正整数 <code>m</code> 。</p>&#10;&#10;<p><code>word</code> 的 <strong>可整除数组</strong> <code>div</code>  是一个长度为 <code>n</code> 的整数数组，并满足：</p>&#10;&#10;<ul>&#10;	<li>如果 <code>word[0,...,i]</code> 所表示的 <strong>数值</strong> 能被 <code>m</code> 整除，<code>div[i] = 1</code></li>&#10;	<li>否则，<code>div[i] = 0</code></li>&#10;</ul>&#10;&#10;<p>返回<em> </em><code>word</code> 的可整除数组。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>word = &quot;998244353&quot;, m = 3&#10;<strong>输出：</strong>[1,1,0,0,0,1,1,0,0]&#10;<strong>解释：</strong>仅有 4 个前缀可以被 3 整除：&quot;9&quot;、&quot;99&quot;、&quot;998244&quot; 和 &quot;9982443&quot; 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>word = &quot;1010&quot;, m = 10&#10;<strong>输出：</strong>[0,1,0,1]&#10;<strong>解释：</strong>仅有 2 个前缀可以被 10 整除：&quot;10&quot; 和 &quot;1010&quot; 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>word.length == n</code></li>&#10;	<li><code>word</code> 由数字 <code>0</code> 到 <code>9</code> 组成</li>&#10;	<li><code>1 &lt;= m &lt;= 10<sup>9</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：遍历 + 取模 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>判断每个前缀表示的整数能否被 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span> 整除。前缀长度达 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>10</mn>
    <mn>5</mn>
  </msup>
</math></span>，不能真的构造大整数。</p>
<p>模运算可递推： <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo stretchy="false">&#x2190;</mo>
  <mo stretchy="false">(</mo>
  <mn>10</mn>
  <mi>x</mi>
  <mo>+</mo>
  <mi>d</mi>
  <mo stretchy="false">)</mo>
  <mo lspace="thickmathspace" rspace="thickmathspace">mod</mo>
  <mi>m</mi>
</math></span>。当前余数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span> 则该位记 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，否则记 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>。</p>
</blockquote>
<p>我们遍历字符串 <code v-pre>word</code>，用变量 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 记录当前前缀与 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span> 的取模结果，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>，则当前位置的可整除数组值为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，否则为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>。</p>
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
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func divisibilityArray(word string, m int) (ans []int) {</span></span>
<span class="line"><span>	x := 0</span></span>
<span class="line"><span>	for _, c := range word {</span></span>
<span class="line"><span>		x = (x*10 + int(c-'0')) % m</span></span>
<span class="line"><span>		if x == 0 {</span></span>
<span class="line"><span>			ans = append(ans, 1)</span></span>
<span class="line"><span>		} else {</span></span>
<span class="line"><span>			ans = append(ans, 0)</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/find-the-divisibility-array-of-a-string" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2500-2599/2575.Find%20the%20Divisibility%20Array%20of%20a%20String/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2579" tabindex="-1">2579. 统计染色格子数 <a class="header-anchor" href="#q-2579" aria-label="Permalink to &quot;2579. 统计染色格子数 {#q-2579}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数学</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>有一个无穷大的二维网格图，一开始所有格子都未染色。给你一个正整数 <code>n</code> ，表示你需要执行以下步骤 <code>n</code> 分钟：</p>&#10;&#10;<ul>&#10;	<li>第一分钟，将 <strong>任一</strong> 格子染成蓝色。</li>&#10;	<li>之后的每一分钟，将与蓝色格子相邻的 <strong>所有</strong> 未染色格子染成蓝色。</li>&#10;</ul>&#10;&#10;<p>下图分别是 1、2、3 分钟后的网格图。</p>&#10;<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2500-2599/2579.Count%20Total%20Number%20of%20Colored%20Cells/images/example-copy-2.png" loading="lazy">&#10;<p>请你返回 <code>n</code> 分钟之后 <strong>被染色的格子 </strong>数目。</p>&#10;&#10;<p> </p>&#10;&#10;<p><b>示例 1：</b></p>&#10;&#10;<pre><b>输入：</b>n = 1&#10;<b>输出：</b>1&#10;<b>解释：</b>1 分钟后，只有 1 个蓝色的格子，所以返回 1 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><b>输入：</b>n = 2&#10;<b>输出：</b>5&#10;<b>解释：</b>2 分钟后，有 4 个在边缘的蓝色格子和 1 个在中间的蓝色格子，所以返回 5 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：数学 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 分钟涂一格，之后每分钟在已涂格子的四邻新涂一圈。模拟 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 分钟在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <msup>
    <mn>10</mn>
    <mn>5</mn>
  </msup>
</math></span> 时格子数量平方增长，不必落盘。</p>
<p>第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 分钟的图形是菱形，十字方向各有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 格，面积为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
  <mo>+</mo>
  <mn>4</mn>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo>+</mo>
  <mn>2</mn>
  <mo>+</mo>
  <mo>&#x22EF;</mo>
  <mo>+</mo>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
  <mo stretchy="false">)</mo>
  <mo>=</mo>
  <mn>2</mn>
  <mi>n</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
  <mo>+</mo>
  <mn>1</mn>
</math></span>。</p>
</blockquote>
<p>我们观察发现，第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 分钟后，网格中共有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
  <mo>&#xD7;</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 列，每一列上的数字分别为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
  <mo>,</mo>
  <mn>3</mn>
  <mo>,</mo>
  <mn>5</mn>
  <mo>,</mo>
  <mo>&#x22EF;</mo>
  <mo>,</mo>
  <mn>2</mn>
  <mo>&#xD7;</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mn>2</mn>
  <mo>&#xD7;</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>3</mn>
  <mo>,</mo>
  <mo>&#x22EF;</mo>
  <mo>,</mo>
  <mn>3</mn>
  <mo>,</mo>
  <mn>1</mn>
</math></span>。左右两部分均为等差数列，求和可以得到答案 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
  <mo>&#xD7;</mo>
  <mi>n</mi>
  <mo>&#xD7;</mo>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
  <mo>+</mo>
  <mn>1</mn>
</math></span>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func coloredCells(n int) int64 {</span></span>
<span class="line"><span>	return int64(2*n*(n-1) + 1)</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/count-total-number-of-colored-cells" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2500-2599/2579.Count%20Total%20Number%20of%20Colored%20Cells/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2582" tabindex="-1">2582. 递枕头 <a class="header-anchor" href="#q-2582" aria-label="Permalink to &quot;2582. 递枕头 {#q-2582}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>2 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数学、模拟</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p><code>n</code> 个人站成一排，按从 <code>1</code> 到 <code>n</code> 编号。最初，排在队首的第一个人拿着一个枕头。每秒钟，拿着枕头的人会将枕头传递给队伍中的下一个人。一旦枕头到达队首或队尾，传递方向就会改变，队伍会继续沿相反方向传递枕头。</p>&#10;&#10;<ul>&#10;	<li>例如，当枕头到达第 <code>n</code> 个人时，TA 会将枕头传递给第 <code>n - 1</code> 个人，然后传递给第 <code>n - 2</code> 个人，依此类推。</li>&#10;</ul>&#10;&#10;<p>给你两个正整数 <code>n</code> 和 <code>time</code> ，返回 <code>time</code> 秒后拿着枕头的人的编号。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>n = 4, time = 5&#10;<strong>输出：</strong>2&#10;<strong>解释：</strong>队伍中枕头的传递情况为：1 -> 2 -> 3 -> 4 -> 3 -> 2 。&#10;5 秒后，枕头传递到第 2 个人手中。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>n = 3, time = 2&#10;<strong>输出：</strong>3&#10;<strong>解释：</strong>队伍中枕头的传递情况为：1 -> 2 -> 3 。&#10;2 秒后，枕头传递到第 3 个人手中。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>2 &lt;= n &lt;= 1000</code></li>&#10;	<li><code>1 &lt;= time &lt;= 1000</code></li>&#10;</ul>&#10;&#10;<p> </p>&#10;&#10;<p><b>注意：</b>本题与 <a href="https://leetcode.cn/problems/find-the-child-who-has-the-ball-after-k-seconds/" target="_blank" rel="noopener noreferrer">3178.找出 K 秒后拿着球的孩子</a> 一致。</p></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>枕头在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1.</mn>
  <mo>.</mo>
  <mi>n</mi>
</math></span> 上来回传递， <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">time</mtext>
</math></span> 秒后落在谁手里。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">time</mtext>
  <mo>&#x2264;</mo>
  <mn>1000</mn>
</math></span>，按秒模拟方向翻转即可。</p>
</blockquote>
<p>我们可以模拟枕头传递的过程，每次传递枕头时，如果枕头到达队首或队尾，传递方向就会改变，队伍会继续沿相反方向传递枕头。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>t</mi>
  <mi>i</mi>
  <mi>m</mi>
  <mi>e</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
  <mi>i</mi>
  <mi>m</mi>
  <mi>e</mi>
</math></span> 为给定的时间。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func passThePillow(n int, time int) int {</span></span>
<span class="line"><span>	ans, k := 1, 1</span></span>
<span class="line"><span>	for ; time > 0; time-- {</span></span>
<span class="line"><span>		ans += k</span></span>
<span class="line"><span>		if ans == 1 || ans == n {</span></span>
<span class="line"><span>			k *= -1</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<details class="details custom-block"><summary>方法二：数学 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>方法一随 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">time</mtext>
</math></span> 线性增长。一个来回是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 步，用整除得到轮次与余步：偶数轮从 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 往右走余步，奇数轮从 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 往左走余步，常数时间可得。</p>
</blockquote>
<p>我们注意到，每一轮有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 次传递，因此我们可以将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
  <mi>i</mi>
  <mi>m</mi>
  <mi>e</mi>
</math></span> 除以 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 得到枕头传递的轮数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span>，然后再将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
  <mi>i</mi>
  <mi>m</mi>
  <mi>e</mi>
</math></span> 对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 取余得到枕头在当前轮的剩余传递次数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>o</mi>
  <mi>d</mi>
</math></span>。</p>
<p>接下来我们判断当前的轮数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span>：</p>
<ul>
<li>如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 为奇数，那么枕头当前的传递方向是从队尾到队首，因此枕头会传递到编号为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mi>m</mi>
  <mi>o</mi>
  <mi>d</mi>
</math></span> 的人手中；</li>
<li>如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 为偶数，那么枕头当前的传递方向是从队首到队尾，因此枕头会传递到编号为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>o</mi>
  <mi>d</mi>
  <mo>+</mo>
  <mn>1</mn>
</math></span> 的人手中。</li>
</ul>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func passThePillow(n int, time int) int {</span></span>
<span class="line"><span>	k, mod := time/(n-1), time%(n-1)</span></span>
<span class="line"><span>	if k&#x26;1 == 1 {</span></span>
<span class="line"><span>		return n - mod</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return mod + 1</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/pass-the-pillow" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2500-2599/2582.Pass%20the%20Pillow/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2584" tabindex="-1">2584. 分割数组使乘积互质 <a class="header-anchor" href="#q-2584" aria-label="Permalink to &quot;2584. 分割数组使乘积互质 {#q-2584}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="困难">困难</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、数学、数论、质因数分解</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> ，下标从 <strong>0</strong> 开始。</p>&#10;&#10;<p>如果在下标 <code>i</code> 处 <strong>分割</strong> 数组，其中 <code>0 &lt;= i &lt;= n - 2</code> ，使前 <code>i + 1</code> 个元素的乘积和剩余元素的乘积互质，则认为该分割 <strong>有效</strong> 。</p>&#10;&#10;<ul>&#10;	<li>例如，如果 <code>nums = [2, 3, 3]</code> ，那么在下标 <code>i = 0</code> 处的分割有效，因为 <code>2</code> 和 <code>9</code> 互质，而在下标 <code>i = 1</code> 处的分割无效，因为 <code>6</code> 和 <code>3</code> 不互质。在下标 <code>i = 2</code> 处的分割也无效，因为 <code>i == n - 1</code> 。</li>&#10;</ul>&#10;&#10;<p>返回可以有效分割数组的最小下标 <code>i</code> ，如果不存在有效分割，则返回 <code>-1</code> 。</p>&#10;&#10;<p>当且仅当 <code>gcd(val1, val2) == 1</code> 成立时，<code>val1</code> 和 <code>val2</code> 这两个值才是互质的，其中 <code>gcd(val1, val2)</code> 表示 <code>val1</code> 和 <code>val2</code> 的最大公约数。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2500-2599/2584.Split%20the%20Array%20to%20Make%20Coprime%20Products/images/second.png" loading="lazy"></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [4,7,8,15,3,5]&#10;<strong>输出：</strong>2&#10;<strong>解释：</strong>上表展示了每个下标 i 处的前 i + 1 个元素的乘积、剩余元素的乘积和它们的最大公约数的值。&#10;唯一一个有效分割位于下标 2 。</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2500-2599/2584.Split%20the%20Array%20to%20Make%20Coprime%20Products/images/capture.png" loading="lazy"></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [4,7,15,8,3,5]&#10;<strong>输出：</strong>-1&#10;<strong>解释：</strong>上表展示了每个下标 i 处的前 i + 1 个元素的乘积、剩余元素的乘积和它们的最大公约数的值。&#10;不存在有效分割。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>n == nums.length</code></li>&#10;	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>&#10;	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：质因数分解 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>找最小下标 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span>，使前缀乘积与后缀乘积互质。直接算乘积会溢出，互质等价于两侧没有公共质因子。</p>
<p>每个质因子第一次出现的位置必须与它最后一次出现的位置落在切点同侧。记录每个因子首次下标，并把该下标的“必须覆盖到”更新为最后出现位置。从左扫描这些覆盖右端，若在到达某下标前覆盖已经结束，该处即可切开。</p>
</blockquote>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func findValidSplit(nums []int) int {</span></span>
<span class="line"><span>	first := map[int]int{}</span></span>
<span class="line"><span>	n := len(nums)</span></span>
<span class="line"><span>	last := make([]int, n)</span></span>
<span class="line"><span>	for i := range last {</span></span>
<span class="line"><span>		last[i] = i</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for i, x := range nums {</span></span>
<span class="line"><span>		for j := 2; j &#x3C;= x/j; j++ {</span></span>
<span class="line"><span>			if x%j == 0 {</span></span>
<span class="line"><span>				if k, ok := first[j]; ok {</span></span>
<span class="line"><span>					last[k] = i</span></span>
<span class="line"><span>				} else {</span></span>
<span class="line"><span>					first[j] = i</span></span>
<span class="line"><span>				}</span></span>
<span class="line"><span>				for x%j == 0 {</span></span>
<span class="line"><span>					x /= j</span></span>
<span class="line"><span>				}</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if x > 1 {</span></span>
<span class="line"><span>			if k, ok := first[x]; ok {</span></span>
<span class="line"><span>				last[k] = i</span></span>
<span class="line"><span>			} else {</span></span>
<span class="line"><span>				first[x] = i</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	mx := last[0]</span></span>
<span class="line"><span>	for i, x := range last {</span></span>
<span class="line"><span>		if mx &#x3C; i {</span></span>
<span class="line"><span>			return mx</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		mx = max(mx, x)</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return -1</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/split-the-array-to-make-coprime-products" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2500-2599/2584.Split%20the%20Array%20to%20Make%20Coprime%20Products/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2613" tabindex="-1">2613. 美数对 🔒 <a class="header-anchor" href="#q-2613" aria-label="Permalink to &quot;2613. 美数对 🔒 {#q-2613}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="困难">困难</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：几何、数组、数学、分治、有序集合、排序</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定两个长度相同的 <strong>下标从 0 开始</strong> 的整数数组 <code>nums1</code> 和 <code>nums2</code> ，如果 <code>|nums1[i] - nums1[j]| + |nums2[i] - nums2[j]|</code> 在所有可能的下标对中是最小的，其中 <code>i &lt; j</code> ，则称下标对 <code>(i,j)</code> 为 <strong>美</strong> 数对，</p>&#10;&#10;<p>返回美数对。如果有多个美数对，则返回字典序最小的美数对。</p>&#10;&#10;<p>注意：</p>&#10;&#10;<ul>&#10;	<li><code>|x|</code> 表示 <code>x</code> 的绝对值。</li>&#10;	<li>一对索引 <code>(i1, j1)</code> 在字典序意义下小于 <code>(i2, j2)</code> ，当且仅当 <code>i1 &lt; i2</code> 或 <code>i1 == i2</code> 且 <code>j1 &lt; j2</code> 。</li>&#10;</ul>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1 ：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>nums1 = [1,2,3,2,4], nums2 = [2,3,1,2,3]&#10;<b>输出：</b>[0,3]&#10;<b>解释：</b>取下标为 0 和下标为 3 的数对，计算出 |nums1[0]-nums1[3]| + |nums2[0]-nums2[3]| 的值为 1 ，这是我们能够得到的最小值。&#10;</pre>&#10;&#10;<p><strong>示例 2 ：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>nums1 = [1,2,4,3,2,5], nums2 = [1,4,2,3,5,1]&#10;<b>输出：</b>[1,4]&#10;<b>解释：</b>取下标为 1 和下标为 4 的数对，计算出 |nums1[1]-nums1[4]| + |nums2[1]-nums2[4]| 的值为 1，这是我们可以达到的最小值。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>2 &lt;= nums1.length, nums2.length &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>nums1.length == nums2.length</code></li>&#10;	<li><code>0 &lt;= nums1<sub>i</sub><sub> </sub>&lt;= nums1.length</code></li>&#10;	<li><code>0 &lt;= nums2<sub>i</sub> &lt;= nums2.length</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：排序 + 分治 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>要在平面上找曼哈顿距离最小的下标对，并列时取字典序最小。两两枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <msup>
    <mn>10</mn>
    <mn>5</mn>
  </msup>
</math></span> 不可行。重合点距离为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>，若存在直接返回其最小下标对。</p>
<p>无重点时，经典最近点对分治适用：按 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 排序后左右递归，再用宽 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span> 的带状区域按 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>y</mi>
</math></span> 扫描跨越中线的点对，同时用下标比较打破平局。</p>
</blockquote>
<p>本题相当于找出平面中两个点，使得它们的曼哈顿距离最小，如果有多个点满足条件，则返回下标字典序最小的点。</p>
<p>我们先处理重复点的情况，找出每个点对应的下标列表，如果某个点的下标列表长度大于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，那么它的前两个下标可作为候选答案，我们找出最小的下标对即可。</p>
<p>如果没有重复点，我们将所有点按照 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 坐标排序，然后分治求解。</p>
<p>对于每个区间 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mi>l</mi>
  <mo>,</mo>
  <mi>r</mi>
  <mo stretchy="false">]</mo>
</math></span>，我们先求出 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 坐标的中位数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span>，然后递归求解左右两个区间，分别得到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msub>
    <mi>d</mi>
    <mn>1</mn>
  </msub>
  <mo>,</mo>
  <mo stretchy="false">(</mo>
  <mi>p</mi>
  <msub>
    <mi>i</mi>
    <mn>1</mn>
  </msub>
  <mo>,</mo>
  <mi>p</mi>
  <msub>
    <mi>j</mi>
    <mn>1</mn>
  </msub>
  <mo stretchy="false">)</mo>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msub>
    <mi>d</mi>
    <mn>2</mn>
  </msub>
  <mo>,</mo>
  <mo stretchy="false">(</mo>
  <mi>p</mi>
  <msub>
    <mi>i</mi>
    <mn>2</mn>
  </msub>
  <mo>,</mo>
  <mi>p</mi>
  <msub>
    <mi>j</mi>
    <mn>2</mn>
  </msub>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msub>
    <mi>d</mi>
    <mn>1</mn>
  </msub>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msub>
    <mi>d</mi>
    <mn>2</mn>
  </msub>
</math></span> 分别表示左右两个区间的最小曼哈顿距离，而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>p</mi>
  <msub>
    <mi>i</mi>
    <mn>1</mn>
  </msub>
  <mo>,</mo>
  <mi>p</mi>
  <msub>
    <mi>j</mi>
    <mn>1</mn>
  </msub>
  <mo stretchy="false">)</mo>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>p</mi>
  <msub>
    <mi>i</mi>
    <mn>2</mn>
  </msub>
  <mo>,</mo>
  <mi>p</mi>
  <msub>
    <mi>j</mi>
    <mn>2</mn>
  </msub>
  <mo stretchy="false">)</mo>
</math></span> 分别表示左右两个区间的最小曼哈顿距离的两个点的下标。我们取 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msub>
    <mi>d</mi>
    <mn>1</mn>
  </msub>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msub>
    <mi>d</mi>
    <mn>2</mn>
  </msub>
</math></span> 中较小的一个，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msub>
    <mi>d</mi>
    <mn>1</mn>
  </msub>
  <mo>=</mo>
  <msub>
    <mi>d</mi>
    <mn>2</mn>
  </msub>
</math></span>，则取下标字典序较小的一个，将其作为当前区间的最小曼哈顿距离，同时将对应的两个点的下标作为答案。</p>
<p>以上考虑的是两个点位于同一侧的情况，如果两个点位于不同侧，那么我们以中间点，即下标为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mo>=</mo>
  <mo fence="false" stretchy="false">&#x230A;</mo>
  <mo stretchy="false">(</mo>
  <mi>l</mi>
  <mo>+</mo>
  <mi>r</mi>
  <mo stretchy="false">)</mo>
  <mrow data-mjx-texclass="ORD">
    <mo>/</mo>
  </mrow>
  <mn>2</mn>
  <mo fence="false" stretchy="false">&#x230B;</mo>
</math></span> 的点为标准，划分出一个新的区域，区域的范围为中间点向左右两侧分别扩展 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msub>
    <mi>d</mi>
    <mn>1</mn>
  </msub>
</math></span> 的范围。然后我们将这些范围内的点按照 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>y</mi>
</math></span> 坐标排序，然后遍历排序后的每个点对，如果两个点的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>y</mi>
</math></span> 坐标之差大于当前的最小曼哈顿距离，那么后面的点对都不用考虑了，因为它们的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>y</mi>
</math></span> 坐标之差更大，所以曼哈顿距离更大，不会比当前的最小曼哈顿距离更小。否则，我们更新最小曼哈顿距离，同时更新答案。</p>
<p>最后，我们返回答案即可。</p>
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
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为数组的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func beautifulPair(nums1 []int, nums2 []int) []int {</span></span>
<span class="line"><span>	n := len(nums1)</span></span>
<span class="line"><span>	pl := map[[2]int][]int{}</span></span>
<span class="line"><span>	for i := 0; i &#x3C; n; i++ {</span></span>
<span class="line"><span>		k := [2]int{nums1[i], nums2[i]}</span></span>
<span class="line"><span>		pl[k] = append(pl[k], i)</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	points := [][3]int{}</span></span>
<span class="line"><span>	for i := 0; i &#x3C; n; i++ {</span></span>
<span class="line"><span>		k := [2]int{nums1[i], nums2[i]}</span></span>
<span class="line"><span>		if len(pl[k]) > 1 {</span></span>
<span class="line"><span>			return []int{pl[k][0], pl[k][1]}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		points = append(points, [3]int{nums1[i], nums2[i], i})</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	sort.Slice(points, func(i, j int) bool { return points[i][0] &#x3C; points[j][0] })</span></span>
<span class="line"><span></span></span>
<span class="line"><span>	var dfs func(l, r int) [3]int</span></span>
<span class="line"><span>	dfs = func(l, r int) [3]int {</span></span>
<span class="line"><span>		if l >= r {</span></span>
<span class="line"><span>			return [3]int{1 &#x3C;&#x3C; 30, -1, -1}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		m := (l + r) >> 1</span></span>
<span class="line"><span>		x := points[m][0]</span></span>
<span class="line"><span>		t1 := dfs(l, m)</span></span>
<span class="line"><span>		t2 := dfs(m+1, r)</span></span>
<span class="line"><span>		if t1[0] > t2[0] || (t1[0] == t2[0] &#x26;&#x26; (t1[1] > t2[1] || (t1[1] == t2[1] &#x26;&#x26; t1[2] > t2[2]))) {</span></span>
<span class="line"><span>			t1 = t2</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		t := [][3]int{}</span></span>
<span class="line"><span>		for i := l; i &#x3C;= r; i++ {</span></span>
<span class="line"><span>			if abs(points[i][0]-x) &#x3C;= t1[0] {</span></span>
<span class="line"><span>				t = append(t, points[i])</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		sort.Slice(t, func(i, j int) bool { return t[i][1] &#x3C; t[j][1] })</span></span>
<span class="line"><span>		for i := 0; i &#x3C; len(t); i++ {</span></span>
<span class="line"><span>			for j := i + 1; j &#x3C; len(t); j++ {</span></span>
<span class="line"><span>				if t[j][1]-t[i][1] > t1[0] {</span></span>
<span class="line"><span>					break</span></span>
<span class="line"><span>				}</span></span>
<span class="line"><span>				pi := min(t[i][2], t[j][2])</span></span>
<span class="line"><span>				pj := max(t[i][2], t[j][2])</span></span>
<span class="line"><span>				d := dist(t[i][0], t[i][1], t[j][0], t[j][1])</span></span>
<span class="line"><span>				if d &#x3C; t1[0] || (d == t1[0] &#x26;&#x26; (pi &#x3C; t1[1] || (pi == t1[1] &#x26;&#x26; pj &#x3C; t1[2]))) {</span></span>
<span class="line"><span>					t1 = [3]int{d, pi, pj}</span></span>
<span class="line"><span>				}</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		return t1</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	ans := dfs(0, n-1)</span></span>
<span class="line"><span>	return []int{ans[1], ans[2]}</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func dist(x1, y1, x2, y2 int) int {</span></span>
<span class="line"><span>	return abs(x1-x2) + abs(y1-y2)</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func abs(x int) int {</span></span>
<span class="line"><span>	if x &#x3C; 0 {</span></span>
<span class="line"><span>		return -x</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return x</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/beautiful-pairs" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2600-2699/2613.Beautiful%20Pairs/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2614" tabindex="-1">2614. 对角线上的质数 <a class="header-anchor" href="#q-2614" aria-label="Permalink to &quot;2614. 对角线上的质数 {#q-2614}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、数学、矩阵、数论</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个下标从 <strong>0</strong> 开始的二维整数数组 <code>nums</code> 。</p>&#10;&#10;<p>返回位于 <code>nums</code> 至少一条 <strong>对角线</strong> 上的最大 <strong>质数</strong> 。如果任一对角线上均不存在质数，返回<em> 0 。</em></p>&#10;&#10;<p>注意：</p>&#10;&#10;<ul>&#10;	<li>如果某个整数大于 <code>1</code> ，且不存在除 <code>1</code> 和自身之外的正整数因子，则认为该整数是一个质数。</li>&#10;	<li>如果存在整数 <code>i</code> ，使得 <code>nums[i][i] = val</code> 或者 <code>nums[i][nums.length - i - 1]= val</code> ，则认为整数 <code>val</code> 位于 <code>nums</code> 的一条对角线上。</li>&#10;</ul>&#10;&#10;<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2600-2699/2614.Prime%20In%20Diagonal/images/screenshot-2023-03-06-at-45648-pm.png" loading="lazy"></p>&#10;&#10;<p>在上图中，一条对角线是 <strong>[1,5,9]</strong> ，而另一条对角线是<strong> [3,5,7]</strong> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [[1,2,3],[5,6,7],[9,10,11]]&#10;<strong>输出：</strong>11&#10;<strong>解释：</strong>数字 1、3、6、9 和 11 是所有 &quot;位于至少一条对角线上&quot; 的数字。由于 11 是最大的质数，故返回 11 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [[1,2,3],[5,17,7],[9,11,10]]&#10;<strong>输出：</strong>17&#10;<strong>解释：</strong>数字 1、3、9、10 和 17 是所有满足&quot;位于至少一条对角线上&quot;的数字。由于 17 是最大的质数，故返回 17 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums.length &lt;= 300</code></li>&#10;	<li><code>nums.length == nums<sub>i</sub>.length</code></li>&#10;	<li><code>1 &lt;= nums<span>[i][j]</span> &lt;= 4*10<sup>6</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：数学 + 模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>只需考察主、副对角线上的数，矩阵阶不超过 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>300</mn>
</math></span>，每个数不超过 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>4</mn>
  <mo>&#xD7;</mo>
  <msup>
    <mn>10</mn>
    <mn>6</mn>
  </msup>
</math></span>。对对角元做试除判断质数，复杂度约 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <msqrt>
    <mi>M</mi>
  </msqrt>
  <mo stretchy="false">)</mo>
</math></span>，足以通过。</p>
<p>小于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 的数不是质数；其余试除到平方根。遍历时同时更新两条对角线上的最大质数。</p>
</blockquote>
<p>我们实现一个函数 <code v-pre>is_prime</code>，判断一个数是否为质数。</p>
<p>然后遍历数组，判断对角线上的数是否为质数，如果是，更新答案。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#xD7;</mo>
  <msqrt>
    <mi>M</mi>
  </msqrt>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>M</mi>
</math></span> 分别为数组的行数和数组中的最大值。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func diagonalPrime(nums [][]int) (ans int) {</span></span>
<span class="line"><span>	n := len(nums)</span></span>
<span class="line"><span>	for i, row := range nums {</span></span>
<span class="line"><span>		if isPrime(row[i]) {</span></span>
<span class="line"><span>			ans = max(ans, row[i])</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if isPrime(row[n-i-1]) {</span></span>
<span class="line"><span>			ans = max(ans, row[n-i-1])</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func isPrime(x int) bool {</span></span>
<span class="line"><span>	if x &#x3C; 2 {</span></span>
<span class="line"><span>		return false</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for i := 2; i &#x3C;= x/i; i++ {</span></span>
<span class="line"><span>		if x%i == 0 {</span></span>
<span class="line"><span>			return false</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return true</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/prime-in-diagonal" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2600-2699/2614.Prime%20In%20Diagonal/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2647" tabindex="-1">2647. 把三角形染成红色 🔒 <a class="header-anchor" href="#q-2647" aria-label="Permalink to &quot;2647. 把三角形染成红色 🔒 {#q-2647}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="困难">困难</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、数学</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>现给定你一个整数 <code>n</code> 。考虑一个边长为 <code>n</code> 的等边三角形，被分成 <code>n<sup>2</sup></code> 个单位等边三角形。这个三角形有 <code>n</code> 个 <strong>从 1 开始编号</strong> 的行，其中第 <code>i</code> 行有 <code>2i - 1</code> 个单位等边三角形。</p>&#10;&#10;<p>第 <code>i</code> 行的三角形也是 <strong>从 1 开始编号 </strong>的，其坐标从 <code>(i, 1)</code> 到 <code>(i, 2i - 1)</code> 。下面的图像显示了一个边长为 <code>4</code> 的三角形及其三角形的索引。</p>&#10;<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2600-2699/2647.Color%20the%20Triangle%20Red/images/triangle4.jpg" loading="lazy">&#10;<p>如果两个三角形 <strong>共享一条边</strong> ，则它们是 <strong>相邻</strong> 的。例如：</p>&#10;&#10;<ul>&#10;	<li>三角形 <code>(1,1)</code> 和 <code>(2,2)</code> 是相邻的。</li>&#10;	<li>三角形 <code>(3,2)</code> 和 <code>(3,3)</code> 是相邻的。</li>&#10;	<li>三角形 <code>(2,2)</code> 和 <code>(3,3)</code> 不相邻，因为它们没有共享任何边。</li>&#10;</ul>&#10;&#10;<p>初始时，所有单位三角形都是 <strong>白色</strong> 的。你想选择 <code>k</code> 个三角形并将它们涂成 <strong>红色</strong> 。然后我们将运行以下算法：</p>&#10;&#10;<ol>&#10;	<li>选择一个 <strong>至少有两个</strong> 红色相邻三角形的白色三角形。&#10;&#10;    <ul>&#10;    	<li>如果没有这样的三角形，请停止算法。</li>&#10;    </ul>&#10;    </li>&#10;    <li>将该三角形涂成 <strong>红色</strong> 。</li>&#10;    <li>回到步骤 1。</li>&#10;&#10;</ol>&#10;&#10;<p>选择最小的 <code>k</code> 并在运行此算法之前将 <code>k</code> 个三角形涂成红色，使得在算法停止后，所有单元三角形都被涂成红色。</p>&#10;&#10;<p>返回一个二维列表，其中包含你要最初涂成红色的三角形的坐标。答案必须尽可能小。如果有多个有效的解决方案，请返回其中任意一个。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1 ：</strong></p>&#10;<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2600-2699/2647.Color%20the%20Triangle%20Red/images/example1.jpg" loading="lazy">&#10;<pre>&#10;<b>输入：</b>n = 3&#10;<b>输出：</b>[[1,1],[2,1],[2,3],[3,1],[3,5]]&#10;<b>解释：</b>初始时，我们选择展示的5个三角形染成红色。然后，我们运行以下算法：&#10;- 选择(2,2)，它有三个红色相邻的三角形，并将其染成红色。&#10;- 选择(3,2)，它有两个红色相邻的三角形，并将其染成红色。&#10;- 选择(3,4)，它有三个红色相邻的三角形，并将其染成红色。&#10;- 选择(3,3)，它有三个红色相邻的三角形，并将其染成红色。 &#10;可以证明，选择任何4个三角形并运行算法都无法将所有三角形都染成红色。</pre>&#10;&#10;<p><strong>示例 2 ：</strong></p>&#10;<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2600-2699/2647.Color%20the%20Triangle%20Red/images/example2.jpg" loading="lazy">&#10;<pre>&#10;<b>输入：</b>n = 2&#10;<b>输出：</b>[[1,1],[2,1],[2,3]]&#10;<b>解释：</b>初始时，我们选择图中所示的 3 个三角形为红色。然后，我们运行以下算法： &#10;-选择有三个红色相邻的 (2,2) 三角形并将其染成红色。 &#10;可以证明，选择任意 2 个三角形并运行该算法都不能使所有三角形变为红色。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= n &lt;= 1000</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：找规律 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>要涂尽可能少的红格使每个白三角形恰有两边被红格挡住。穷举涂色在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>1000</mn>
</math></span> 下格子数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>2</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span>，搜索不可行。</p>
<p>作图可见：顶行必涂，其余自底向上每四行循环一种稀疏涂法。按该周期从第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 行走到第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 行输出坐标即可。</p>
</blockquote>
<p>我们画图观察，可以发现，第一行只有一个三角形，一定要涂色，而从最后一行开始，到第二行结束，每四行的涂色方案是一样的：</p>
<ol>
<li>最后一行涂色坐标为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>,</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>, <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>,</mo>
  <mn>3</mn>
  <mo stretchy="false">)</mo>
</math></span>, ..., <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>,</mo>
  <mn>2</mn>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</li>
<li>第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 行涂色坐标为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mn>2</mn>
  <mo stretchy="false">)</mo>
</math></span>。</li>
<li>第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>2</mn>
</math></span> 行涂色坐标为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>2</mn>
  <mo>,</mo>
  <mn>3</mn>
  <mo stretchy="false">)</mo>
</math></span>, <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>2</mn>
  <mo>,</mo>
  <mn>5</mn>
  <mo stretchy="false">)</mo>
</math></span>, ..., <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>2</mn>
  <mo>,</mo>
  <mn>2</mn>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>5</mn>
  <mo stretchy="false">)</mo>
</math></span>。</li>
<li>第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>3</mn>
</math></span> 行涂色坐标为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>3</mn>
  <mo>,</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</li>
</ol>
<p>&lt;img alt=&quot;&quot; src=&quot;<a href="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2600-2699/2647.Color%20the%20Triangle%20Red/images/demo3.png&amp;quot" target="_blank" rel="noopener noreferrer">https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2600-2699/2647.Color the Triangle Red/images/demo3.png&amp;quot</a>; style=&quot;width: 50%&quot;&gt;</p>
<p>因此，我们可以按照上述规律，先给第一行涂色，然后从最后一行开始，每四行涂色一次，直到第二行结束。</p>
<p>&lt;img alt=&quot;&quot; src=&quot;<a href="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2600-2699/2647.Color%20the%20Triangle%20Red/images/demo2.png&amp;quot" target="_blank" rel="noopener noreferrer">https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2600-2699/2647.Color the Triangle Red/images/demo2.png&amp;quot</a>; style=&quot;width: 80%&quot;&gt;</p>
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
</math></span> 为题目给定的参数。忽略答案数组的空间消耗，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func colorRed(n int) (ans [][]int) {</span></span>
<span class="line"><span>	ans = append(ans, []int{1, 1})</span></span>
<span class="line"><span>	for i, k := n, 0; i > 1; i, k = i-1, (k+1)%4 {</span></span>
<span class="line"><span>		if k == 0 {</span></span>
<span class="line"><span>			for j := 1; j &#x3C; i&#x3C;&#x3C;1; j += 2 {</span></span>
<span class="line"><span>				ans = append(ans, []int{i, j})</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		} else if k == 1 {</span></span>
<span class="line"><span>			ans = append(ans, []int{i, 2})</span></span>
<span class="line"><span>		} else if k == 2 {</span></span>
<span class="line"><span>			for j := 3; j &#x3C; i&#x3C;&#x3C;1; j += 2 {</span></span>
<span class="line"><span>				ans = append(ans, []int{i, j})</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		} else {</span></span>
<span class="line"><span>			ans = append(ans, []int{i, 1})</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/color-the-triangle-red" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2600-2699/2647.Color%20the%20Triangle%20Red/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2651" tabindex="-1">2651. 计算列车到站时间 <a class="header-anchor" href="#q-2651" aria-label="Permalink to &quot;2651. 计算列车到站时间 {#q-2651}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数学</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个正整数 <code>arrivalTime</code> 表示列车正点到站的时间（单位：小时），另给你一个正整数 <code>delayedTime</code> 表示列车延误的小时数。</p>&#10;&#10;<p>返回列车实际到站的时间。</p>&#10;&#10;<p>注意，该问题中的时间采用 24 小时制。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><strong>输入：</strong>arrivalTime = 15, delayedTime = 5 &#10;<strong>输出：</strong>20 &#10;<strong>解释：</strong>列车正点到站时间是 15:00 ，延误 5 小时，所以列车实际到站的时间是 15 + 5 = 20（20:00）。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><strong>输入：</strong>arrivalTime = 13, delayedTime = 11&#10;<strong>输出：</strong>0&#10;<strong>解释：</strong>列车正点到站时间是 13:00 ，延误 11 小时，所以列车实际到站的时间是 13 + 11 = 24（在 24 小时制中表示为 00:00 ，所以返回 0）。</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= arrivaltime &lt; 24</code></li>&#10;	<li><code>1 &lt;= delayedTime &lt;= 24</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：数学 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>到站时刻在二十四小时制下循环。直接相加可能超过 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>23</mn>
</math></span>，对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>24</mn>
</math></span> 取模即回到合法钟面，无需枚举进位。</p>
</blockquote>
<p>我们直接计算列车实际到站的时间，即为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mi>r</mi>
  <mi>r</mi>
  <mi>i</mi>
  <mi>v</mi>
  <mi>a</mi>
  <mi>l</mi>
  <mi>T</mi>
  <mi>i</mi>
  <mi>m</mi>
  <mi>e</mi>
  <mo>+</mo>
  <mi>d</mi>
  <mi>e</mi>
  <mi>l</mi>
  <mi>a</mi>
  <mi>y</mi>
  <mi>e</mi>
  <mi>d</mi>
  <mi>T</mi>
  <mi>i</mi>
  <mi>m</mi>
  <mi>e</mi>
</math></span>，但是由于时间采用 24 小时制，所以我们需要对结果取模，即 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>a</mi>
  <mi>r</mi>
  <mi>r</mi>
  <mi>i</mi>
  <mi>v</mi>
  <mi>a</mi>
  <mi>l</mi>
  <mi>T</mi>
  <mi>i</mi>
  <mi>m</mi>
  <mi>e</mi>
  <mo>+</mo>
  <mi>d</mi>
  <mi>e</mi>
  <mi>l</mi>
  <mi>a</mi>
  <mi>y</mi>
  <mi>e</mi>
  <mi>d</mi>
  <mi>T</mi>
  <mi>i</mi>
  <mi>m</mi>
  <mi>e</mi>
  <mo stretchy="false">)</mo>
  <mo lspace="thickmathspace" rspace="thickmathspace">mod</mo>
  <mn>24</mn>
</math></span>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func findDelayedArrivalTime(arrivalTime int, delayedTime int) int {</span></span>
<span class="line"><span>	return (arrivalTime + delayedTime) % 24</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/calculate-delayed-arrival-time" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2600-2699/2651.Calculate%20Delayed%20Arrival%20Time/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2652" tabindex="-1">2652. 倍数求和 <a class="header-anchor" href="#q-2652" aria-label="Permalink to &quot;2652. 倍数求和 {#q-2652}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>2 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数学</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个正整数 <code>n</code> ，请你计算在 <code>[1，n]</code> 范围内能被 <code>3</code>、<code>5</code>、<code>7</code> 整除的所有整数之和。</p>&#10;&#10;<p>返回一个整数，用于表示给定范围内所有满足约束条件的数字之和。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>n = 7&#10;<strong>输出：</strong>21&#10;<strong>解释：</strong>在 <code>[1, 7]</code> 范围内能被 <code>3</code>、<code>5</code>、<code>7</code> 整除的所有整数分别是 <code>3</code>、<code>5</code>、<code>6</code>、<code>7</code> 。数字之和为 <code>21</code>。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>n = 10&#10;<strong>输出：</strong>40&#10;<strong>解释：</strong>在 <code>[1, 10]</code> 范围内能被 <code>3</code>、<code>5</code>、<code>7</code> 整除的所有整数分别是 <code>3</code>、<code>5</code>、<code>6</code>、<code>7</code>、<code>9</code>、<code>10</code> 。数字之和为 <code>40</code>。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>n = 9&#10;<strong>输出：</strong>30&#10;<strong>解释：</strong>在 <code>[1, 9]</code> 范围内能被 <code>3</code>、<code>5</code>、<code>7</code> 整除的所有整数分别是 <code>3</code>、<code>5</code>、<code>6</code>、<code>7</code>、<code>9</code> 。数字之和为 <code>30</code>。&#10;</pre>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li>1 &lt;= n &lt;= 10<sup>3</sup></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：枚举 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>求和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mi>n</mi>
  <mo stretchy="false">]</mo>
</math></span> 中能被 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
</math></span>、 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>5</mn>
</math></span> 或 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>7</mn>
</math></span> 整除的数。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>1000</mn>
</math></span>，枚举每个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 判断整除即可，实现最直接。</p>
</blockquote>
<p>我们直接枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mo>.</mo>
  <mo>.</mo>
  <mi>n</mi>
  <mo stretchy="false">]</mo>
</math></span> 中的每一个数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 能被 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
</math></span>, <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>5</mn>
</math></span>, <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>7</mn>
</math></span> 整除，那么就将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 累加到答案中。</p>
<p>枚举结束后，返回答案即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为题目给定的整数。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func sumOfMultiples(n int) (ans int) {</span></span>
<span class="line"><span>	for x := 1; x &#x3C;= n; x++ {</span></span>
<span class="line"><span>		if x%3 == 0 || x%5 == 0 || x%7 == 0 {</span></span>
<span class="line"><span>			ans += x</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<details class="details custom-block"><summary>方法二：数学（容斥原理） · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>方法一线性扫过 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span>。能被 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 整除的数构成等差数列，其和有闭式；容斥去掉重复倍数后可 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span> 求值。</p>
<p>即 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>f</mi>
  <mo stretchy="false">(</mo>
  <mn>3</mn>
  <mo stretchy="false">)</mo>
  <mo>+</mo>
  <mi>f</mi>
  <mo stretchy="false">(</mo>
  <mn>5</mn>
  <mo stretchy="false">)</mo>
  <mo>+</mo>
  <mi>f</mi>
  <mo stretchy="false">(</mo>
  <mn>7</mn>
  <mo stretchy="false">)</mo>
  <mo>&#x2212;</mo>
  <mi>f</mi>
  <mo stretchy="false">(</mo>
  <mn>15</mn>
  <mo stretchy="false">)</mo>
  <mo>&#x2212;</mo>
  <mi>f</mi>
  <mo stretchy="false">(</mo>
  <mn>21</mn>
  <mo stretchy="false">)</mo>
  <mo>&#x2212;</mo>
  <mi>f</mi>
  <mo stretchy="false">(</mo>
  <mn>35</mn>
  <mo stretchy="false">)</mo>
  <mo>+</mo>
  <mi>f</mi>
  <mo stretchy="false">(</mo>
  <mn>105</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</blockquote>
<p>我们定义函数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>f</mi>
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo stretchy="false">)</mo>
</math></span> 表示 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mo>.</mo>
  <mo>.</mo>
  <mi>n</mi>
  <mo stretchy="false">]</mo>
</math></span> 中能被 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 整除的数之和，那么一共有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mo>=</mo>
  <mrow data-mjx-texclass="INNER">
    <mo data-mjx-texclass="OPEN">&#x230A;</mo>
    <mfrac>
      <mi>n</mi>
      <mi>x</mi>
    </mfrac>
    <mo data-mjx-texclass="CLOSE">&#x230B;</mo>
  </mrow>
</math></span> 个数能被 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 整除，这些数字分别为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>, <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
  <mi>x</mi>
</math></span>, <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
  <mi>x</mi>
</math></span>, <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo>&#x22EF;</mo>
</math></span>, <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>x</mi>
</math></span>，构成一个等差数列，首项为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>，末项为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>x</mi>
</math></span>，项数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span>，因此 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>f</mi>
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo stretchy="false">)</mo>
  <mo>=</mo>
  <mfrac>
    <mrow>
      <mo stretchy="false">(</mo>
      <mi>x</mi>
      <mo>+</mo>
      <mi>m</mi>
      <mi>x</mi>
      <mo stretchy="false">)</mo>
      <mo>&#xD7;</mo>
      <mi>m</mi>
    </mrow>
    <mn>2</mn>
  </mfrac>
</math></span>。</p>
<p>根据容斥原理，我们可以得到答案为：</p>
<span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block">
  <mi>f</mi>
  <mo stretchy="false">(</mo>
  <mn>3</mn>
  <mo stretchy="false">)</mo>
  <mo>+</mo>
  <mi>f</mi>
  <mo stretchy="false">(</mo>
  <mn>5</mn>
  <mo stretchy="false">)</mo>
  <mo>+</mo>
  <mi>f</mi>
  <mo stretchy="false">(</mo>
  <mn>7</mn>
  <mo stretchy="false">)</mo>
  <mo>&#x2212;</mo>
  <mi>f</mi>
  <mo stretchy="false">(</mo>
  <mn>3</mn>
  <mo>&#xD7;</mo>
  <mn>5</mn>
  <mo stretchy="false">)</mo>
  <mo>&#x2212;</mo>
  <mi>f</mi>
  <mo stretchy="false">(</mo>
  <mn>3</mn>
  <mo>&#xD7;</mo>
  <mn>7</mn>
  <mo stretchy="false">)</mo>
  <mo>&#x2212;</mo>
  <mi>f</mi>
  <mo stretchy="false">(</mo>
  <mn>5</mn>
  <mo>&#xD7;</mo>
  <mn>7</mn>
  <mo stretchy="false">)</mo>
  <mo>+</mo>
  <mi>f</mi>
  <mo stretchy="false">(</mo>
  <mn>3</mn>
  <mo>&#xD7;</mo>
  <mn>5</mn>
  <mo>&#xD7;</mo>
  <mn>7</mn>
  <mo stretchy="false">)</mo>
</math></span><p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func sumOfMultiples(n int) int {</span></span>
<span class="line"><span>	f := func(x int) int {</span></span>
<span class="line"><span>		m := n / x</span></span>
<span class="line"><span>		return (x + m*x) * m / 2</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return f(3) + f(5) + f(7) - f(3*5) - f(3*7) - f(5*7) + f(3*5*7)</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/sum-multiples" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2600-2699/2652.Sum%20Multiples/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2654" tabindex="-1">2654. 使数组所有元素变成 1 的最少操作次数 <a class="header-anchor" href="#q-2654" aria-label="Permalink to &quot;2654. 使数组所有元素变成 1 的最少操作次数 {#q-2654}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、数学、最大公约数、数论、欧几里得算法</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个下标从 <strong>0</strong> 开始的 <strong>正</strong> 整数数组 <code>nums</code> 。你可以对数组执行以下操作 <strong>任意</strong> 次：</p>&#10;&#10;<ul>&#10;	<li>选择一个满足 <code>0 &lt;= i &lt; n - 1</code> 的下标 <code>i</code> ，将 <code>nums[i]</code> 或者 <code>nums[i+1]</code> 两者之一替换成它们的最大公约数。</li>&#10;</ul>&#10;&#10;<p>请你返回使数组 <code>nums</code> 中所有元素都等于 <code>1</code> 的 <strong>最少</strong> 操作次数。如果无法让数组全部变成 <code>1</code> ，请你返回 <code>-1</code> 。</p>&#10;&#10;<p>两个正整数的最大公约数指的是能整除这两个数的最大正整数。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [2,6,3,4]&#10;<b>输出：</b>4&#10;<b>解释：</b>我们可以执行以下操作：&#10;- 选择下标 i = 2 ，将 nums[2] 替换为 gcd(3,4) = 1 ，得到 nums = [2,6,1,4] 。&#10;- 选择下标 i = 1 ，将 nums[1] 替换为 gcd(6,1) = 1 ，得到 nums = [2,1,1,4] 。&#10;- 选择下标 i = 0 ，将 nums[0] 替换为 gcd(2,1) = 1 ，得到 nums = [1,1,1,4] 。&#10;- 选择下标 i = 2 ，将 nums[3] 替换为 gcd(1,4) = 1 ，得到 nums = [1,1,1,1] 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [2,10,6,14]&#10;<b>输出：</b>-1&#10;<b>解释：</b>无法将所有元素都变成 1 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>2 &lt;= nums.length &lt;= 50</code></li>&#10;	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：数学 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>一次操作用相邻 gcd 覆盖其中一个数。若已有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，其余位置各需一次覆盖，共 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span>。否则须先在某处制造 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>。</p>
<p>gcd 具有区间递降性质，最短能得到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 的子数组长度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>i</mi>
</math></span> 即制造 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 的最少步数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>i</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>，再把这个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 扩到其余 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 个位置。</p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>50</mn>
</math></span>，枚举区间累计 gcd 即可；若全局 gcd 大于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 则无解。</p>
</blockquote>
<p>我们先统计数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 的个数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span>，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
  <mo>&gt;</mo>
  <mn>0</mn>
</math></span>，那么只需要 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 次操作，就可以将整个数组变成 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>。</p>
<p>否则，我们需要首先将数组中的一个元素变成 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，然后剩余的最小操作次数就是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>。</p>
<p>考虑如何将数组中的一个元素变成 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，并且使得操作次数尽可能小。实际上，我们只需要找到一个最小的连续子数组区间 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo>,</mo>
  <mo>.</mo>
  <mo>.</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
</math></span>，使得子数组中所有元素的最大公约数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，子数组区间长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>i</mi>
  <mo>=</mo>
  <mo data-mjx-texclass="OP" movablelimits="true">min</mo>
  <mo stretchy="false">(</mo>
  <mi>m</mi>
  <mi>i</mi>
  <mo>,</mo>
  <mi>j</mi>
  <mo>&#x2212;</mo>
  <mi>i</mi>
  <mo>+</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。最后我们总的操作次数就是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo>+</mo>
  <mi>m</mi>
  <mi>i</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#xD7;</mo>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>+</mo>
  <mi>log</mi>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mi>M</mi>
  <mo stretchy="false">)</mo>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>log</mi>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mi>M</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>M</mi>
</math></span> 分别是数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 的长度以及数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 中的最大值。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func minOperations(nums []int) int {</span></span>
<span class="line"><span>	n := len(nums)</span></span>
<span class="line"><span>	cnt := 0</span></span>
<span class="line"><span>	for _, x := range nums {</span></span>
<span class="line"><span>		if x == 1 {</span></span>
<span class="line"><span>			cnt++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	if cnt > 0 {</span></span>
<span class="line"><span>		return n - cnt</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	mi := n + 1</span></span>
<span class="line"><span>	for i := 0; i &#x3C; n; i++ {</span></span>
<span class="line"><span>		g := 0</span></span>
<span class="line"><span>		for j := i; j &#x3C; n; j++ {</span></span>
<span class="line"><span>			g = gcd(g, nums[j])</span></span>
<span class="line"><span>			if g == 1 {</span></span>
<span class="line"><span>				mi = min(mi, j-i+1)</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	if mi > n {</span></span>
<span class="line"><span>		return -1</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return n - 1 + mi - 1</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func gcd(a, b int) int {</span></span>
<span class="line"><span>	if b == 0 {</span></span>
<span class="line"><span>		return a</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return gcd(b, a%b)</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/minimum-number-of-operations-to-make-all-array-elements-equal-to-1" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2600-2699/2654.Minimum%20Number%20of%20Operations%20to%20Make%20All%20Array%20Elements%20Equal%20to%201/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2729" tabindex="-1">2729. 判断一个数是否迷人 <a class="header-anchor" href="#q-2729" aria-label="Permalink to &quot;2729. 判断一个数是否迷人 {#q-2729}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、数学</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个三位数整数 <code>n</code> 。</p>&#10;&#10;<p>如果经过以下修改得到的数字 <strong>恰好</strong> 包含数字 <code>1</code> 到 <code>9</code> 各一次且不包含任何 <code>0</code> ，那么我们称数字 <code>n</code> 是 <strong>迷人的</strong> ：</p>&#10;&#10;<ul>&#10;	<li>将 <code>n</code> 与数字 <code>2 * n</code> 和 <code>3 * n</code> <strong>连接</strong> 。</li>&#10;</ul>&#10;&#10;<p>如果 <code>n</code> 是迷人的，返回 <code>true</code>，否则返回 <code>false</code> 。</p>&#10;&#10;<p><strong>连接</strong> 两个数字表示把它们首尾相接连在一起。比方说 <code>121</code> 和 <code>371</code> 连接得到 <code>121371</code> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><b>输入：</b>n = 192&#10;<b>输出：</b>true&#10;<b>解释：</b>我们将数字 n = 192 ，2 * n = 384 和 3 * n = 576 连接，得到 192384576 。这个数字包含 1 到 9 恰好各一次。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><b>输入：</b>n = 100&#10;<b>输出：</b>false&#10;<b>解释：</b>我们将数字 n = 100 ，2 * n = 200 和 3 * n = 300 连接，得到 100200300 。这个数字不符合上述条件。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>100 &lt;= n &lt;= 999</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>判定 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span>、 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
  <mi>n</mi>
</math></span>、 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
  <mi>n</mi>
</math></span> 拼接后是否恰好为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>9</mn>
</math></span> 各一次。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为三位数，拼接长度固定，枚举每一种排列并无必要。</p>
<p>拼成字符串后排序，与 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>123456789</mn>
</math></span> 比较即可同时排除缺数字、重复与出现 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>。</p>
</blockquote>
<p>我们根据题目描述，将数字 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 与 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
  <mo>&#xD7;</mo>
  <mi>n</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
  <mo>&#xD7;</mo>
  <mi>n</mi>
</math></span> 连接，得到字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>，然后判断 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 是否包含数字 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>9</mn>
</math></span> 各一次且不包含任何 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span> 即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>log</mi>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>log</mi>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为题目给定的整数。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func isFascinating(n int) bool {</span></span>
<span class="line"><span>	s := strconv.Itoa(n) + strconv.Itoa(n*2) + strconv.Itoa(n*3)</span></span>
<span class="line"><span>	cnt := [10]int{}</span></span>
<span class="line"><span>	for _, c := range s {</span></span>
<span class="line"><span>		cnt[c-'0']++</span></span>
<span class="line"><span>		if cnt[c-'0'] > 1 {</span></span>
<span class="line"><span>			return false</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return cnt[0] == 0 &#x26;&#x26; len(s) == 9</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/check-if-the-number-is-fascinating" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2700-2799/2729.Check%20if%20The%20Number%20is%20Fascinating/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2739" tabindex="-1">2739. 总行驶距离 <a class="header-anchor" href="#q-2739" aria-label="Permalink to &quot;2739. 总行驶距离 {#q-2739}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数学、模拟</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>卡车有两个油箱。给你两个整数，<code>mainTank</code> 表示主油箱中的燃料（以升为单位），<code>additionalTank</code> 表示副油箱中的燃料（以升为单位）。</p>&#10;&#10;<p>该卡车每耗费 <code>1</code> 升燃料都可以行驶 <code>10</code> km。每当主油箱使用了 <code>5</code> 升燃料时，如果副油箱至少有 <code>1</code> 升燃料，则会将 <code>1</code> 升燃料从副油箱转移到主油箱。</p>&#10;&#10;<p>返回卡车可以行驶的最大距离。</p>&#10;&#10;<p>注意：从副油箱向主油箱注入燃料不是连续行为。这一事件会在每消耗 <code>5</code> 升燃料时突然且立即发生。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><strong>输入：</strong>mainTank = 5, additionalTank = 10&#10;<strong>输出：</strong>60&#10;<strong>解释：</strong>&#10;在用掉 5 升燃料后，主油箱中燃料还剩下 (5 - 5 + 1) = 1 升，行驶距离为 50km 。&#10;在用掉剩下的 1 升燃料后，没有新的燃料注入到主油箱中，主油箱变为空。&#10;总行驶距离为 60km 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><strong>输入：</strong>mainTank = 1, additionalTank = 2&#10;<strong>输出：</strong>10&#10;<strong>解释：</strong>&#10;在用掉 1 升燃料后，主油箱变为空。&#10;总行驶距离为 10km 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= mainTank, additionalTank &lt;= 100</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>主油箱每消耗 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>5</mn>
</math></span> 升且副油箱非空时补 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 升，每升行驶 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>10</mn>
</math></span> 公里。油量上限有限，模拟每次消耗一升即可，不必推导闭式。</p>
<p>循环消耗主油箱：里程加 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>10</mn>
</math></span>，每第五次且副箱仍有油时把一升移入主箱，直到主箱为空。</p>
</blockquote>
<p>我们可以模拟卡车的行驶过程，每次消耗 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 升主油箱中的燃料，行驶 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>10</mn>
</math></span> 公里。每当主油箱中的燃料消耗 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>5</mn>
</math></span> 升时，如果副油箱中有燃料，则将副油箱中的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 升燃料转移到主油箱中。一直模拟到主油箱中的燃料消耗完为止。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>+</mo>
  <mi>m</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span> 分别是主油箱和副油箱中的燃料数量。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func distanceTraveled(mainTank int, additionalTank int) (ans int) {</span></span>
<span class="line"><span>	cur := 0</span></span>
<span class="line"><span>	for mainTank > 0 {</span></span>
<span class="line"><span>		cur++</span></span>
<span class="line"><span>		ans += 10</span></span>
<span class="line"><span>		mainTank--</span></span>
<span class="line"><span>		if cur%5 == 0 &#x26;&#x26; additionalTank > 0 {</span></span>
<span class="line"><span>			additionalTank--</span></span>
<span class="line"><span>			mainTank++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/total-distance-traveled" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2700-2799/2739.Total%20Distance%20Traveled/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details></div>`},null,-1)])])}const g=s(m,[["render",o]]);export{d as __pageData,g as default};
