import{_ as s,o as a,c as t,a as e}from"./chunks/framework.Br9f7inG.js";const d=JSON.parse('{"title":"LeetCode Go · 哈希表（4）","description":"哈希表分类，第 1781–2225 题，共 30 题，含题目、可折叠解法与 Go 实现。","frontmatter":{"title":"LeetCode Go · 哈希表（4）","description":"哈希表分类，第 1781–2225 题，共 30 题，含题目、可折叠解法与 Go 实现。","showdocs":{"topics":[{"id":"leetcode","title":"LeetCode","link":"/topics/leetcode/"}],"kind":"实践案例","scope":"general","audience":"general","group":"原理与设计","summary":"哈希表分类，第 1781–2225 题，共 30 题，含题目、可折叠解法与 Go 实现。","status":"active","related":[{"title":"LeetCode Go · 哈希表（2）","link":"/principles/algorithms/leetcode-go/hash-02","kind":"实践案例","scope":"general","audience":"general"},{"title":"LeetCode Go · 哈希表（6）","link":"/principles/algorithms/leetcode-go/hash-06","kind":"实践案例","scope":"general","audience":"general"},{"title":"LeetCode Go · 哈希表（1）","link":"/principles/algorithms/leetcode-go/hash-01","kind":"实践案例","scope":"general","audience":"general"}],"prev":{"text":"LeetCode Go · 哈希表（3）","link":"/principles/algorithms/leetcode-go/hash-03"},"next":{"text":"LeetCode Go · 哈希表（5）","link":"/principles/algorithms/leetcode-go/hash-05"}},"layout":"ReadingPage","navbar":false,"sidebar":false,"aside":false,"prev":{"text":"LeetCode Go · 哈希表（3）","link":"/principles/algorithms/leetcode-go/hash-03"},"next":{"text":"LeetCode Go · 哈希表（5）","link":"/principles/algorithms/leetcode-go/hash-05"}},"headers":[],"relativePath":"principles/algorithms/leetcode-go/hash-04.md","filePath":"principles/algorithms/leetcode-go/hash-04.md"}'),o={name:"principles/algorithms/leetcode-go/hash-04.md"};function p(m,n,l,i,c,r){return a(),t("div",null,[...n[0]||(n[0]=[e("div",{innerHTML:`<div class="leetcode-reading"><h1 id="leetcode-go-·-哈希表-4" tabindex="-1">LeetCode Go · 哈希表（4） <a class="header-anchor" href="#leetcode-go-·-哈希表-4" aria-label="Permalink to &quot;LeetCode Go · 哈希表（4）&quot;">&ZeroWidthSpace;</a></h1>
<p><a href="/principles/algorithms/leetcode-go/index">返回题库与筛选</a> · <a href="/principles/algorithms/leetcode-go/coverage">收录范围与使用说明</a></p>
<details class="leetcode-attribution"><summary>来源与许可</summary><p>题目版权归 LeetCode；题解来自 <a href="https://github.com/doocs/leetcode" target="_blank" rel="noopener noreferrer">Doocs/leetcode</a>，按 <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> 共享。补充 Go 代码来自<a href="https://github.com/EndlessCheng/codeforces-go/tree/e0fea933e2d713fd302622d2bb82a60f959a198e" target="_blank" rel="noopener noreferrer">灵茶山艾府</a>、<a href="https://github.com/halfrost/LeetCode-Go/tree/1dde49c8ab37a08f21a4fb249d7bd90af4a9c58e" target="_blank" rel="noopener noreferrer">halfrost</a>，保留 MIT 许可及逐题署名。本站提取 Go、调整分类及折叠排版；标注“本站整理”的 Go 解法依据题意与参考思路补写，按 CC BY-SA 4.0 共享。收录日期：2026-10-31；主题源版本：<a href="https://github.com/doocs/leetcode/tree/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011" target="_blank" rel="noopener noreferrer">91ef8c241a5e</a>。</p></details>
<p class="leetcode-reading-hint">本卷 30 题 · 点击题目展开，先独立思考，再查看解法。</p><details class="leetcode-question" name="leetcode-questions" open>
<summary class="leetcode-question-heading"><h2 id="q-1781" tabindex="-1">1781. 所有子字符串美丽值之和 <a class="header-anchor" href="#q-1781" aria-label="Permalink to &quot;1781. 所有子字符串美丽值之和 {#q-1781}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>2 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>一个字符串的 <strong>美丽值</strong> 定义为：出现频率最高字符与出现频率最低字符的出现次数之差。</p>&#10;&#10;<ul>&#10;	<li>比方说，<code>&quot;abaacc&quot;</code> 的美丽值为 <code>3 - 1 = 2</code> 。</li>&#10;</ul>&#10;&#10;<p>给你一个字符串 <code>s</code> ，请你返回它所有子字符串的 <strong>美丽值</strong> 之和。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>s = &quot;aabcb&quot;&#10;<b>输出：</b>5&#10;<strong>解释：</strong>美丽值不为零的字符串包括 [&quot;aab&quot;,&quot;aabc&quot;,&quot;aabcb&quot;,&quot;abcb&quot;,&quot;bcb&quot;] ，每一个字符串的美丽值都为 1 。</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>s = &quot;aabcbaa&quot;&#10;<b>输出：</b>17&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;=<sup> </sup>500</code></li>&#10;	<li><code>s</code> 只包含小写英文字母。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：枚举 + 计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>子串美丽值是最高频减去最低频。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>500</mn>
</math></span>，枚举全部 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>2</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span> 个子串可行。</p>
<p>固定左端，向右加入字符并维护计数表，每次用 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="OP" movablelimits="true">max</mo>
  <mo>&#x2212;</mo>
  <mo data-mjx-texclass="OP" movablelimits="true">min</mo>
</math></span> 累加。</p>
</blockquote>
<p>枚举每个子串的起点位置 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span>，找到以该起点位置的字符为左端点的所有子串，然后计算每个子串的美丽值，累加到答案中。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>2</mn>
  </msup>
  <mo>&#xD7;</mo>
  <mi>C</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>C</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串的长度，而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>C</mi>
</math></span> 为字符集的大小。本题中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>C</mi>
  <mo>=</mo>
  <mn>26</mn>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func beautySum(s string) (ans int) {</span></span>
<span class="line"><span>	for i := range s {</span></span>
<span class="line"><span>		cnt := [26]int{}</span></span>
<span class="line"><span>		for j := i; j &#x3C; len(s); j++ {</span></span>
<span class="line"><span>			cnt[s[j]-'a']++</span></span>
<span class="line"><span>			mi, mx := 1000, 0</span></span>
<span class="line"><span>			for _, v := range cnt {</span></span>
<span class="line"><span>				if v > 0 {</span></span>
<span class="line"><span>					if mi > v {</span></span>
<span class="line"><span>						mi = v</span></span>
<span class="line"><span>					}</span></span>
<span class="line"><span>					if mx &#x3C; v {</span></span>
<span class="line"><span>						mx = v</span></span>
<span class="line"><span>					}</span></span>
<span class="line"><span>				}</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			ans += mx - mi</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<details class="details custom-block"><summary>方法二 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>方法一每次扫描计数表取最大最小。再维护频次的频次，以及当前 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>i</mi>
  <mo>,</mo>
  <mi>m</mi>
  <mi>x</mi>
</math></span>，加入字符后 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span> 调整两端，省去内层对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>26</mn>
</math></span> 的扫描。</p>
</blockquote>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func beautySum(s string) (ans int) {</span></span>
<span class="line"><span>	n := len(s)</span></span>
<span class="line"><span>	for i := 0; i &#x3C; n; i++ {</span></span>
<span class="line"><span>		cnt := [26]int{}</span></span>
<span class="line"><span>		freq := map[int]int{}</span></span>
<span class="line"><span>		mi, mx := 1, 1</span></span>
<span class="line"><span>		for j := i; j &#x3C; n; j++ {</span></span>
<span class="line"><span>			k := int(s[j] - 'a')</span></span>
<span class="line"><span>			freq[cnt[k]]--</span></span>
<span class="line"><span>			cnt[k]++</span></span>
<span class="line"><span>			freq[cnt[k]]++</span></span>
<span class="line"><span></span></span>
<span class="line"><span>			if cnt[k] == 1 {</span></span>
<span class="line"><span>				mi = 1</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			if freq[mi] == 0 {</span></span>
<span class="line"><span>				mi++</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			if cnt[k] > mx {</span></span>
<span class="line"><span>				mx = cnt[k]</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			ans += mx - mi</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/sum-of-beauty-of-all-substrings" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/1700-1799/1781.Sum%20of%20Beauty%20of%20All%20Substrings/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-1790" tabindex="-1">1790. 仅执行一次字符串交换能否使两个字符串相等 <a class="header-anchor" href="#q-1790" aria-label="Permalink to &quot;1790. 仅执行一次字符串交换能否使两个字符串相等 {#q-1790}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你长度相等的两个字符串 <code>s1</code> 和 <code>s2</code> 。一次<strong> 字符串交换 </strong>操作的步骤如下：选出某个字符串中的两个下标（不必不同），并交换这两个下标所对应的字符。</p>&#10;&#10;<p>如果对 <strong>其中一个字符串</strong> 执行 <strong>最多一次字符串交换</strong> 就可以使两个字符串相等，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><strong>输入：</strong>s1 = &quot;bank&quot;, s2 = &quot;kanb&quot;&#10;<strong>输出：</strong>true&#10;<strong>解释：</strong>例如，交换 s2 中的第一个和最后一个字符可以得到 &quot;bank&quot;&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><strong>输入：</strong>s1 = &quot;attack&quot;, s2 = &quot;defend&quot;&#10;<strong>输出：</strong>false&#10;<strong>解释：</strong>一次字符串交换无法使两个字符串相等&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre><strong>输入：</strong>s1 = &quot;kelb&quot;, s2 = &quot;kelb&quot;&#10;<strong>输出：</strong>true&#10;<strong>解释：</strong>两个字符串已经相等，所以不需要进行字符串交换&#10;</pre>&#10;&#10;<p><strong>示例 4：</strong></p>&#10;&#10;<pre><strong>输入：</strong>s1 = &quot;abcd&quot;, s2 = &quot;dcba&quot;&#10;<strong>输出：</strong>false&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s1.length, s2.length &lt;= 100</code></li>&#10;	<li><code>s1.length == s2.length</code></li>&#10;	<li><code>s1</code> 和 <code>s2</code> 仅由小写英文字母组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>至多交换 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mn>1</mn>
</math></span> 中两个位置使其等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mn>2</mn>
</math></span>。差异位置只能是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span> 个（已相等）或 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 个（正好互换）。</p>
<p>扫描记下至多两处不同的字符对：超过两处，或第二处不能与第一处对调，则失败。恰好一处不同也无法靠一次交换修复。</p>
</blockquote>
<p>我们用变量 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 记录两个字符串中相同位置字符不同的个数，两个字符串若满足题目要求，那么 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 一定为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span> 或 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span>。另外用两个字符变量 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mn>1</mn>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mn>2</mn>
</math></span> 记录两个字符串中相同位置字符不同的字符。</p>
<p>同时遍历两个字符串，对于相同位置的两个字符 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>b</mi>
</math></span>，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mo>&#x2260;</mo>
  <mi>b</mi>
</math></span>，那么 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 自增 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>。如果此时 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 大于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span>，或者 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 且 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mo>&#x2260;</mo>
  <mi>c</mi>
  <mn>2</mn>
</math></span> 或 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>b</mi>
  <mo>&#x2260;</mo>
  <mi>c</mi>
  <mn>1</mn>
</math></span>，那么直接返回 <code v-pre>false</code>。注意记录一下 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mn>1</mn>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mn>2</mn>
</math></span>。</p>
<p>遍历结束，若 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
  <mo>&#x2260;</mo>
  <mn>1</mn>
</math></span>，返回 <code v-pre>true</code>。</p>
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
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func areAlmostEqual(s1 string, s2 string) bool {</span></span>
<span class="line"><span>	cnt := 0</span></span>
<span class="line"><span>	var c1, c2 byte</span></span>
<span class="line"><span>	for i := range s1 {</span></span>
<span class="line"><span>		a, b := s1[i], s2[i]</span></span>
<span class="line"><span>		if a != b {</span></span>
<span class="line"><span>			cnt++</span></span>
<span class="line"><span>			if cnt > 2 || (cnt == 2 &#x26;&#x26; (a != c2 || b != c1)) {</span></span>
<span class="line"><span>				return false</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			c1, c2 = a, b</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return cnt != 1</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/check-if-one-string-swap-can-make-strings-equal" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/1700-1799/1790.Check%20if%20One%20String%20Swap%20Can%20Make%20Strings%20Equal/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-1796" tabindex="-1">1796. 字符串中第二大的数字 <a class="header-anchor" href="#q-1796" aria-label="Permalink to &quot;1796. 字符串中第二大的数字 {#q-1796}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>2 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个混合字符串 <code>s</code> ，请你返回 <code>s</code> 中 <strong>第二大 </strong>的数字，如果不存在第二大的数字，请你返回 <code>-1</code> 。</p>&#10;&#10;<p><strong>混合字符串 </strong>由小写英文字母和数字组成。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>s = &quot;dfa12321afd&quot;&#10;<b>输出：</b>2&#10;<b>解释：</b>出现在 s 中的数字包括 [1, 2, 3] 。第二大的数字是 2 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>s = &quot;abc1111&quot;&#10;<b>输出：</b>-1&#10;<b>解释：</b>出现在 s 中的数字只包含 [1] 。没有第二大的数字。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 500</code></li>&#10;	<li><code>s</code> 只包含小写英文字母和（或）数字。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：一次遍历 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>只要数字中严格第二大的值，没有则 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>。一遍扫描维护最大 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
</math></span> 与次大 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>b</mi>
</math></span> 即可。</p>
<p>遇到更大数字则次大接过原最大；介于两者之间则只更新次大。</p>
</blockquote>
<p>我们定义 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>b</mi>
</math></span> 分别表示字符串中出现的最大数字和第二大数字，初始时 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mo>=</mo>
  <mi>b</mi>
  <mo>=</mo>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>。</p>
<p>遍历字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>，如果当前字符是数字，我们将其转换为数字 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
</math></span>，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
  <mo>&gt;</mo>
  <mi>a</mi>
</math></span>，说明 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
</math></span> 是当前出现的最大数字，我们将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>b</mi>
</math></span> 更新为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
</math></span>，并将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
</math></span> 更新为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
</math></span>；如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
  <mo>&lt;</mo>
  <mi>a</mi>
</math></span>，说明 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
</math></span> 是当前出现的第二大数字，我们将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>b</mi>
</math></span> 更新为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
</math></span>。</p>
<p>遍历结束，返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>b</mi>
</math></span> 即可。</p>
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
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func secondHighest(s string) int {</span></span>
<span class="line"><span>	a, b := -1, -1</span></span>
<span class="line"><span>	for _, c := range s {</span></span>
<span class="line"><span>		if c >= '0' &#x26;&#x26; c &#x3C;= '9' {</span></span>
<span class="line"><span>			v := int(c - '0')</span></span>
<span class="line"><span>			if v > a {</span></span>
<span class="line"><span>				b, a = a, v</span></span>
<span class="line"><span>			} else if v > b &#x26;&#x26; v &#x3C; a {</span></span>
<span class="line"><span>				b = v</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return b</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<details class="details custom-block"><summary>方法二：位运算 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>也可以用十位掩码记录出现过的数字，再从高位找第二个置位，不必同时维护两个变量。</p>
</blockquote>
<p>我们可以用一个整数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>k</mi>
</math></span> 来标识字符串中出现的数字，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>k</mi>
</math></span> 的第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 位表示数字 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 是否出现过。</p>
<p>遍历字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>，如果当前字符是数字，我们将其转换为数字 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
</math></span>，将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>k</mi>
</math></span> 的第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
</math></span> 个二进制位的值置为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>。</p>
<p>最后，我们从高位向低位遍历 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>k</mi>
</math></span>，找到第二个为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 的二进制位，其对应的数字即为第二大数字。如果不存在第二大数字，返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo>&#x2212;</mo>
  <mn>1</mn>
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
</math></span> 的长度。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func secondHighest(s string) int {</span></span>
<span class="line"><span>	mask := 0</span></span>
<span class="line"><span>	for _, c := range s {</span></span>
<span class="line"><span>		if c >= '0' &#x26;&#x26; c &#x3C;= '9' {</span></span>
<span class="line"><span>			mask |= 1 &#x3C;&#x3C; int(c-'0')</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for i, cnt := 9, 0; i >= 0; i-- {</span></span>
<span class="line"><span>		if mask>>i&#x26;1 == 1 {</span></span>
<span class="line"><span>			cnt++</span></span>
<span class="line"><span>			if cnt == 2 {</span></span>
<span class="line"><span>				return i</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return -1</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/second-largest-digit-in-a-string" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/1700-1799/1796.Second%20Largest%20Digit%20in%20a%20String/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-1805" tabindex="-1">1805. 字符串中不同整数的数目 <a class="header-anchor" href="#q-1805" aria-label="Permalink to &quot;1805. 字符串中不同整数的数目 {#q-1805}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个字符串 <code>word</code> ，该字符串由数字和小写英文字母组成。</p>&#10;&#10;<p>请你用空格替换每个不是数字的字符。例如，<code>&quot;a123bc34d8ef34&quot;</code> 将会变成 <code>&quot; 123  34 8  34&quot;</code> 。注意，剩下的这些整数为（相邻彼此至少有一个空格隔开）：<code>&quot;123&quot;</code>、<code>&quot;34&quot;</code>、<code>&quot;8&quot;</code> 和 <code>&quot;34&quot;</code> 。</p>&#10;&#10;<p>返回对 <code>word</code> 完成替换后形成的 <strong>不同</strong> 整数的数目。</p>&#10;&#10;<p>只有当两个整数的 <strong>不含前导零</strong> 的十进制表示不同， 才认为这两个整数也不同。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>word = &quot;a<strong>123</strong>bc<strong>34</strong>d<strong>8</strong>ef<strong>34</strong>&quot;&#10;<strong>输出：</strong>3&#10;<strong>解释：</strong>不同的整数有 &quot;123&quot;、&quot;34&quot; 和 &quot;8&quot; 。注意，&quot;34&quot; 只计数一次。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>word = &quot;leet<strong>1234</strong>code<strong>234</strong>&quot;&#10;<strong>输出：</strong>2&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>word = &quot;a<strong>1</strong>b<strong>01</strong>c<strong>001</strong>&quot;&#10;<strong>输出：</strong>1&#10;<strong>解释：</strong>&quot;1&quot;、&quot;01&quot; 和 &quot;001&quot; 视为同一个整数的十进制表示，因为在比较十进制值时会忽略前导零的存在。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= word.length &lt;= 1000</code></li>&#10;	<li><code>word</code> 由数字和小写英文字母组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：双指针 + 模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>需要统计字符串中由数字组成的整数种类，且前导零不改变数值。若先抽出全部数字段再转成整数，段长可达整个串，会溢出。</p>
<p>用双指针划出每一段连续数字，先跳过前导零，再把剩余子串（全零时为空串）放入哈希集合。集合大小即为不同整数的个数，全程只需线性扫描，不必做数值转换。</p>
</blockquote>
<p>遍历字符串 <code v-pre>word</code>，找到每个整数的起始位置和结束位置，截取出这一个子串，将其存入哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 中。</p>
<p>遍历结束，返回哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的大小即可。</p>
<blockquote>
<p>注意，每个子串所表示的整数可能很大，我们不能直接将其转为整数。因此，我们可以去掉每个子串的前导零之后，再存入哈希表。</p>
</blockquote>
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
</math></span> 为字符串 <code v-pre>word</code> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func numDifferentIntegers(word string) int {</span></span>
<span class="line"><span>	s := map[string]struct{}{}</span></span>
<span class="line"><span>	n := len(word)</span></span>
<span class="line"><span>	for i := 0; i &#x3C; n; i++ {</span></span>
<span class="line"><span>		if word[i] >= '0' &#x26;&#x26; word[i] &#x3C;= '9' {</span></span>
<span class="line"><span>			for i &#x3C; n &#x26;&#x26; word[i] == '0' {</span></span>
<span class="line"><span>				i++</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			j := i</span></span>
<span class="line"><span>			for j &#x3C; n &#x26;&#x26; word[j] >= '0' &#x26;&#x26; word[j] &#x3C;= '9' {</span></span>
<span class="line"><span>				j++</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			s[word[i:j]] = struct{}{}</span></span>
<span class="line"><span>			i = j</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return len(s)</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/number-of-different-integers-in-a-string" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/1800-1899/1805.Number%20of%20Different%20Integers%20in%20a%20String/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-1807" tabindex="-1">1807. 替换字符串中的括号内容 <a class="header-anchor" href="#q-1807" aria-label="Permalink to &quot;1807. 替换字符串中的括号内容 {#q-1807}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个字符串 <code>s</code> ，它包含一些括号对，每个括号中包含一个 <strong>非空</strong> 的键。</p>&#10;&#10;<ul>&#10;	<li>比方说，字符串 <code>&quot;(name)is(age)yearsold&quot;</code> 中，有 <strong>两个</strong> 括号对，分别包含键 <code>&quot;name&quot;</code> 和 <code>&quot;age&quot;</code> 。</li>&#10;</ul>&#10;&#10;<p>你知道许多键对应的值，这些关系由二维字符串数组 <code>knowledge</code> 表示，其中 <code>knowledge[i] = [key<sub>i</sub>, value<sub>i</sub>]</code> ，表示键 <code>key<sub>i</sub></code> 对应的值为 <code>value<sub>i</sub></code><sub> </sub>。</p>&#10;&#10;<p>你需要替换 <strong>所有</strong> 的括号对。当你替换一个括号对，且它包含的键为 <code>key<sub>i</sub></code> 时，你需要：</p>&#10;&#10;<ul>&#10;	<li>将 <code>key<sub>i</sub></code> 和括号用对应的值 <code>value<sub>i</sub></code> 替换。</li>&#10;	<li>如果从 <code>knowledge</code> 中无法得知某个键对应的值，你需要将 <code>key<sub>i</sub></code> 和括号用问号 <code>&quot;?&quot;</code> 替换（不需要引号）。</li>&#10;</ul>&#10;&#10;<p><code>knowledge</code> 中每个键最多只会出现一次。<code>s</code> 中不会有嵌套的括号。</p>&#10;&#10;<p>请你返回替换 <strong>所有</strong> 括号对后的结果字符串。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>s = &quot;(name)is(age)yearsold&quot;, knowledge = [[&quot;name&quot;,&quot;bob&quot;],[&quot;age&quot;,&quot;two&quot;]]&#10;<b>输出：</b>&quot;bobistwoyearsold&quot;&#10;<strong>解释：</strong>&#10;键 &quot;name&quot; 对应的值为 &quot;bob&quot; ，所以将 &quot;(name)&quot; 替换为 &quot;bob&quot; 。&#10;键 &quot;age&quot; 对应的值为 &quot;two&quot; ，所以将 &quot;(age)&quot; 替换为 &quot;two&quot; 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>s = &quot;hi(name)&quot;, knowledge = [[&quot;a&quot;,&quot;b&quot;]]&#10;<b>输出：</b>&quot;hi?&quot;&#10;<b>解释：</b>由于不知道键 &quot;name&quot; 对应的值，所以用 &quot;?&quot; 替换 &quot;(name)&quot; 。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>s = &quot;(a)(a)(a)aaa&quot;, knowledge = [[&quot;a&quot;,&quot;yes&quot;]]&#10;<b>输出：</b>&quot;yesyesyesaaa&quot;&#10;<b>解释：</b>相同的键在 s 中可能会出现多次。&#10;键 &quot;a&quot; 对应的值为 &quot;yes&quot; ，所以将所有的 &quot;(a)&quot; 替换为 &quot;yes&quot; 。&#10;注意，不在括号里的 &quot;a&quot; 不需要被替换。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>0 &lt;= knowledge.length &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>knowledge[i].length == 2</code></li>&#10;	<li><code>1 &lt;= key<sub>i</sub>.length, value<sub>i</sub>.length &lt;= 10</code></li>&#10;	<li><code>s</code> 只包含小写英文字母和圆括号 <code>'('</code> 和 <code>')'</code> 。</li>&#10;	<li><code>s</code> 中每一个左圆括号 <code>'('</code> 都有对应的右圆括号 <code>')'</code> 。</li>&#10;	<li><code>s</code> 中每对括号内的键都不会为空。</li>&#10;	<li><code>s</code> 中不会有嵌套括号对。</li>&#10;	<li><code>key<sub>i</sub></code> 和 <code>value<sub>i</sub></code> 只包含小写英文字母。</li>&#10;	<li><code>knowledge</code> 中的 <code>key<sub>i</sub></code> 不会重复。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 + 模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>括号对中的键需要替换为知识库中的值，缺失则改为 <code v-pre>'?'</code>。若对每个括号都线性扫描 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">knowledge</mtext>
</math></span>，在串长与词条数均达 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>10</mn>
    <mn>5</mn>
  </msup>
</math></span> 时会超时。</p>
<p>先把 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">knowledge</mtext>
</math></span> 建成哈希表，再从左到右扫描 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>：遇 <code v-pre>'('</code> 找到匹配的 <code v-pre>')'</code>，用键查询表并写入答案；其余字符原样追加。每个字符访问常数次，替换在期望 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span> 内完成。</p>
</blockquote>
<p>我们先用哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span> 记录 <code v-pre>knowledge</code> 中的键值对。</p>
<p>然后遍历字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>，如果当前字符是左括号 <code v-pre>'('</code>，则从当前位置开始向后遍历，直到遇到右括号 <code v-pre>')'</code>，此时括号内的字符串即为键，我们在哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span> 中查找该键对应的值，如果找到了，则将该值替换到括号内，否则替换为 <code v-pre>'?'</code>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>+</mo>
  <mi>m</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>L</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span> 分别为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 和列表 <code v-pre>knowledge</code> 的长度，而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>L</mi>
</math></span> 为 <code v-pre>knowledge</code> 中所有字符串的长度之和。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func evaluate(s string, knowledge [][]string) string {</span></span>
<span class="line"><span>	d := map[string]string{}</span></span>
<span class="line"><span>	for _, v := range knowledge {</span></span>
<span class="line"><span>		d[v[0]] = v[1]</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	var ans strings.Builder</span></span>
<span class="line"><span>	for i := 0; i &#x3C; len(s); i++ {</span></span>
<span class="line"><span>		if s[i] == '(' {</span></span>
<span class="line"><span>			j := i + 1</span></span>
<span class="line"><span>			for s[j] != ')' {</span></span>
<span class="line"><span>				j++</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			if v, ok := d[s[i+1:j]]; ok {</span></span>
<span class="line"><span>				ans.WriteString(v)</span></span>
<span class="line"><span>			} else {</span></span>
<span class="line"><span>				ans.WriteByte('?')</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			i = j</span></span>
<span class="line"><span>		} else {</span></span>
<span class="line"><span>			ans.WriteByte(s[i])</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans.String()</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/evaluate-the-bracket-pairs-of-a-string" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/1800-1899/1807.Evaluate%20the%20Bracket%20Pairs%20of%20a%20String/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-1817" tabindex="-1">1817. 查找用户活跃分钟数 <a class="header-anchor" href="#q-1817" aria-label="Permalink to &quot;1817. 查找用户活跃分钟数 {#q-1817}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你用户在 LeetCode 的操作日志，和一个整数 <code>k</code> 。日志用一个二维整数数组 <code>logs</code> 表示，其中每个 <code>logs[i] = [ID<sub>i</sub>, time<sub>i</sub>]</code> 表示 ID 为 <code>ID<sub>i</sub></code> 的用户在 <code>time<sub>i</sub></code> 分钟时执行了某个操作。</p>&#10;&#10;<p><strong>多个用户 </strong>可以同时执行操作，单个用户可以在同一分钟内执行 <strong>多个操作</strong> 。</p>&#10;&#10;<p>指定用户的<strong> 用户活跃分钟数（user active minutes，UAM）</strong> 定义为用户对 LeetCode 执行操作的 <strong>唯一分钟数</strong> 。 即使一分钟内执行多个操作，也只能按一分钟计数。</p>&#10;&#10;<p>请你统计用户活跃分钟数的分布情况，统计结果是一个长度为 <code>k</code> 且 <strong>下标从 1 开始计数</strong> 的数组 <code>answer</code> ，对于每个 <code>j</code>（<code>1 &lt;= j &lt;= k</code>），<code>answer[j]</code> 表示 <strong>用户活跃分钟数</strong> 等于 <code>j</code> 的用户数。</p>&#10;&#10;<p>返回上面描述的答案数组<i> </i><code>answer</code><i> </i>。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>logs = [[0,5],[1,2],[0,2],[0,5],[1,3]], k = 5&#10;<strong>输出：</strong>[0,2,0,0,0]&#10;<strong>解释：</strong>&#10;ID=0 的用户执行操作的分钟分别是：5 、2 和 5 。因此，该用户的用户活跃分钟数为 2（分钟 5 只计数一次）&#10;ID=1 的用户执行操作的分钟分别是：2 和 3 。因此，该用户的用户活跃分钟数为 2&#10;2 个用户的用户活跃分钟数都是 2 ，answer[2] 为 2 ，其余 answer[j] 的值都是 0&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>logs = [[1,1],[2,2],[2,3]], k = 4&#10;<strong>输出：</strong>[1,1,0,0]&#10;<strong>解释：</strong>&#10;ID=1 的用户仅在分钟 1 执行单个操作。因此，该用户的用户活跃分钟数为 1&#10;ID=2 的用户执行操作的分钟分别是：2 和 3 。因此，该用户的用户活跃分钟数为 2&#10;1 个用户的用户活跃分钟数是 1 ，1 个用户的用户活跃分钟数是 2 &#10;因此，answer[1] = 1 ，answer[2] = 1 ，其余的值都是 0&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= logs.length &lt;= 10<sup>4</sup></code></li>&#10;	<li><code>0 &lt;= ID<sub>i</sub> &lt;= 10<sup>9</sup></code></li>&#10;	<li><code>1 &lt;= time<sub>i</sub> &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>k</code> 的取值范围是 <code>[用户的最大用户活跃分钟数, 10<sup>5</sup>]</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>UAM 是用户在不同分钟上操作的去重次数，要按该次数统计有多少用户。同一用户同一分钟可能多次出现，若不去重会把次数算大。</p>
<p>用哈希表把每个用户映射到操作时间的集合，集合大小即其 UAM。再按 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>U</mi>
  <mi>A</mi>
  <mi>M</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 下标写入长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 的答案数组。日志扫描一遍即可。</p>
</blockquote>
<p>我们用哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span> 记录每个用户的所有去重操作时间，然后遍历哈希表，统计每个用户的用户活跃分钟数，最后统计每个用户活跃分钟数的分布情况。</p>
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
</math></span> 为数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>l</mi>
  <mi>o</mi>
  <mi>g</mi>
  <mi>s</mi>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func findingUsersActiveMinutes(logs [][]int, k int) []int {</span></span>
<span class="line"><span>	d := map[int]map[int]bool{}</span></span>
<span class="line"><span>	for _, log := range logs {</span></span>
<span class="line"><span>		i, t := log[0], log[1]</span></span>
<span class="line"><span>		if _, ok := d[i]; !ok {</span></span>
<span class="line"><span>			d[i] = make(map[int]bool)</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		d[i][t] = true</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	ans := make([]int, k)</span></span>
<span class="line"><span>	for _, ts := range d {</span></span>
<span class="line"><span>		ans[len(ts)-1]++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/finding-the-users-active-minutes" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/1800-1899/1817.Finding%20the%20Users%20Active%20Minutes/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-1832" tabindex="-1">1832. 判断句子是否为全字母句 <a class="header-anchor" href="#q-1832" aria-label="Permalink to &quot;1832. 判断句子是否为全字母句 {#q-1832}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>2 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p><strong>全字母句</strong> 指包含英语字母表中每个字母至少一次的句子。</p>&#10;&#10;<p>给你一个仅由小写英文字母组成的字符串 <code>sentence</code> ，请你判断 <code>sentence</code> 是否为 <strong>全字母句</strong> 。</p>&#10;&#10;<p>如果是，返回<em> </em><code>true</code> ；否则，返回<em> </em><code>false</code> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>sentence = &quot;thequickbrownfoxjumpsoverthelazydog&quot;&#10;<strong>输出：</strong>true&#10;<strong>解释：</strong><code>sentence</code> 包含英语字母表中每个字母至少一次。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>sentence = &quot;leetcode&quot;&#10;<strong>输出：</strong>false&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= sentence.length &lt;= 1000</code></li>&#10;	<li><code>sentence</code> 由小写英语字母组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：数组或哈希表 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>判断句子是否包含全部 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>26</mn>
</math></span> 个小写字母。线性扫描即可，关键是如何记录出现过的字母。</p>
<p>把字符放入集合，最后看大小是否为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>26</mn>
</math></span>。集合去重后长度恰好对应字母种类。</p>
</blockquote>
<p>遍历字符串 <code v-pre>sentence</code>，用数组或哈希表记录出现过的字母，最后判断数组或哈希表中是否有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>26</mn>
</math></span> 个字母即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>C</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <code v-pre>sentence</code> 的长度，而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>C</mi>
</math></span> 为字符集大小。本题中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>C</mi>
  <mo>=</mo>
  <mn>26</mn>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func checkIfPangram(sentence string) bool {</span></span>
<span class="line"><span>	vis := [26]bool{}</span></span>
<span class="line"><span>	for _, c := range sentence {</span></span>
<span class="line"><span>		vis[c-'a'] = true</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for _, v := range vis {</span></span>
<span class="line"><span>		if !v {</span></span>
<span class="line"><span>			return false</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return true</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<details class="details custom-block"><summary>方法二：位运算 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>方法一使用哈希集合，额外空间随字符集变化。字母只有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>26</mn>
</math></span> 个，可用整数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>k</mi>
</math></span> 的第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 位标记字母 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 是否出现，最后判断是否等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>2</mn>
    <mrow data-mjx-texclass="ORD">
      <mn>26</mn>
    </mrow>
  </msup>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>，空间降为常数。</p>
</blockquote>
<p>我们也可以用一个整数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>k</mi>
</math></span> 记录出现过的字母，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>k</mi>
</math></span> 的第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 位表示第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 个字母是否出现过。</p>
<p>最后判断 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>k</mi>
</math></span> 的二进制表示中是否有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>26</mn>
</math></span> 个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，也即判断 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>k</mi>
</math></span> 是否等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>2</mn>
    <mrow data-mjx-texclass="ORD">
      <mn>26</mn>
    </mrow>
  </msup>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>。若是，返回 <code v-pre>true</code>，否则返回 <code v-pre>false</code>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <code v-pre>sentence</code> 的长度。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func checkIfPangram(sentence string) bool {</span></span>
<span class="line"><span>	mask := 0</span></span>
<span class="line"><span>	for _, c := range sentence {</span></span>
<span class="line"><span>		mask |= 1 &#x3C;&#x3C; int(c-'a')</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return mask == 1&#x3C;&#x3C;26-1</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/check-if-the-sentence-is-pangram" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/1800-1899/1832.Check%20if%20the%20Sentence%20Is%20Pangram/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-1897" tabindex="-1">1897. 重新分配字符使所有字符串都相等 <a class="header-anchor" href="#q-1897" aria-label="Permalink to &quot;1897. 重新分配字符使所有字符串都相等 {#q-1897}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个字符串数组 <code>words</code>（下标 <strong>从 0 开始</strong> 计数）。</p>&#10;&#10;<p>在一步操作中，需先选出两个 <strong>不同</strong> 下标 <code>i</code> 和 <code>j</code>，其中 <code>words[i]</code> 是一个非空字符串，接着将 <code>words[i]</code> 中的 <strong>任一</strong> 字符移动到 <code>words[j]</code> 中的 <strong>任一</strong> 位置上。</p>&#10;&#10;<p>如果执行任意步操作可以使 <code>words</code> 中的每个字符串都相等，返回 <code>true</code><em> </em>；否则，返回<em> </em><code>false</code> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><strong>输入：</strong>words = [&quot;abc&quot;,&quot;aabc&quot;,&quot;bc&quot;]&#10;<strong>输出：</strong>true&#10;<strong>解释：</strong>将 <code>words[1] 中的第一个</code> 'a' 移动到<code> words[2] 的最前面。&#10;使 </code><code>words[1]</code> = &quot;abc&quot; 且 words[2] = &quot;abc&quot; 。&#10;所有字符串都等于 &quot;abc&quot; ，所以返回 <code>true</code> 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><strong>输入：</strong>words = [&quot;ab&quot;,&quot;a&quot;]&#10;<strong>输出：</strong>false&#10;<strong>解释：</strong>执行操作无法使所有字符串都相等。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= words.length &lt;= 100</code></li>&#10;	<li><code>1 &lt;= words[i].length &lt;= 100</code></li>&#10;	<li><code>words[i]</code> 由小写英文字母组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>可在单词之间任意搬移字符，问能否使所有单词相同。最终每个单词拿到的字符多重集必须一样，故每种字符的总数须能被单词数整除。</p>
<p>统计全部字符频次，检查每个频次是否为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 的倍数。</p>
</blockquote>
<p>根据题目描述，只要每个字符的出现次数能被字符串数组的长度整除，就可以通过移动字符使所有字符串相等。</p>
<p>因此，我们用哈希表或者一个长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>26</mn>
</math></span> 的整数数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 统计每个字符出现的次数，最后判断是否每个字符的出现次数能被字符串数组的长度整除即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>L</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>L</mi>
</math></span> 为数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">words</mtext>
</math></span> 中所有字符串的长度之和，而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi mathvariant="normal">&#x3A3;</mi>
</math></span> 为字符集，这里为小写字母集合，所以 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo>=</mo>
  <mn>26</mn>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func makeEqual(words []string) bool {</span></span>
<span class="line"><span>	cnt := [26]int{}</span></span>
<span class="line"><span>	for _, w := range words {</span></span>
<span class="line"><span>		for _, c := range w {</span></span>
<span class="line"><span>			cnt[c-'a']++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	n := len(words)</span></span>
<span class="line"><span>	for _, v := range cnt {</span></span>
<span class="line"><span>		if v%n != 0 {</span></span>
<span class="line"><span>			return false</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return true</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/redistribute-characters-to-make-all-strings-equal" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/1800-1899/1897.Redistribute%20Characters%20to%20Make%20All%20Strings%20Equal/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-1935" tabindex="-1">1935. 可以输入的最大单词数 <a class="header-anchor" href="#q-1935" aria-label="Permalink to &quot;1935. 可以输入的最大单词数 {#q-1935}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>键盘出现了一些故障，有些字母键无法正常工作。而键盘上所有其他键都能够正常工作。</p>&#10;&#10;<p>给你一个由若干单词组成的字符串 <code>text</code> ，单词间由单个空格组成（不含前导和尾随空格）；另有一个字符串 <code>brokenLetters</code> ，由所有已损坏的不同字母键组成，返回你可以使用此键盘完全输入的 <code>text</code> 中单词的数目。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><strong>输入：</strong>text = &quot;hello world&quot;, brokenLetters = &quot;ad&quot;&#10;<strong>输出：</strong>1&#10;<strong>解释：</strong>无法输入 &quot;world&quot; ，因为字母键 'd' 已损坏。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><strong>输入：</strong>text = &quot;leet code&quot;, brokenLetters = &quot;lt&quot;&#10;<strong>输出：</strong>1&#10;<strong>解释：</strong>无法输入 &quot;leet&quot; ，因为字母键 'l' 和 't' 已损坏。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre><strong>输入：</strong>text = &quot;leet code&quot;, brokenLetters = &quot;e&quot;&#10;<strong>输出：</strong>0&#10;<strong>解释：</strong>无法输入任何单词，因为字母键 'e' 已损坏。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= text.length &lt;= 10<sup>4</sup></code></li>&#10;	<li><code>0 &lt;= brokenLetters.length &lt;= 26</code></li>&#10;	<li><code>text</code> 由若干用单个空格分隔的单词组成，且不含任何前导和尾随空格</li>&#10;	<li>每个单词仅由小写英文字母组成</li>&#10;	<li><code>brokenLetters</code> 由 <strong>互不相同</strong> 的小写英文字母组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：数组或哈希表 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>一个单词能打出，当且仅当它不含任何损坏字母。先把损坏字母放入集合，再对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">text</mtext>
</math></span> 按空格分词。</p>
<p>对每个词检查全部字符均不在集合中，计数即可。字母表大小为常数，总时间与文本长度线性。</p>
</blockquote>
<p>我们可以用哈希表或者一个长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>26</mn>
</math></span> 的数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 来记录所有损坏的字母键。</p>
<p>然后，我们遍历字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
  <mi>e</mi>
  <mi>x</mi>
  <mi>t</mi>
</math></span> 中的每个单词 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
</math></span>，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
</math></span> 中的某个字母 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
</math></span> 在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 中出现过，那么说明这个单词无法输入，答案不需要加一，否则答案需要加一。</p>
<p>遍历结束后，返回答案即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 是字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
  <mi>e</mi>
  <mi>x</mi>
  <mi>t</mi>
</math></span> 的长度，而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
</math></span> 是字母表的大小，本题中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo>=</mo>
  <mn>26</mn>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func canBeTypedWords(text string, brokenLetters string) (ans int) {</span></span>
<span class="line"><span>	s := [26]bool{}</span></span>
<span class="line"><span>	for _, c := range brokenLetters {</span></span>
<span class="line"><span>		s[c-'a'] = true</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for _, w := range strings.Split(text, " ") {</span></span>
<span class="line"><span>		for _, c := range w {</span></span>
<span class="line"><span>			if s[c-'a'] {</span></span>
<span class="line"><span>				ans--</span></span>
<span class="line"><span>				break</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		ans++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/maximum-number-of-words-you-can-type" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/1900-1999/1935.Maximum%20Number%20of%20Words%20You%20Can%20Type/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-1940" tabindex="-1">1940. 排序数组之间的最长公共子序列 🔒 <a class="header-anchor" href="#q-1940" aria-label="Permalink to &quot;1940. 排序数组之间的最长公共子序列 🔒 {#q-1940}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定一个由整数数组组成的数组 <code>arrays</code>，其中 <code>arrays[i]</code> 是 <strong>严格递增</strong> 排序的，返回一个 <strong>所有</strong> 数组均包含的 <strong>最长公共子序列</strong> 的整数数组。</p>&#10;&#10;<p><strong>子序列</strong> 是从另一个序列派生出来的序列，删除一些元素或不删除任何元素，而不改变其余元素的顺序。</p>&#10;&#10;<p><strong>示例1:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> arrays = [[<u>1</u>,3,<u>4</u>],&#10;               [<u>1</u>,<u>4</u>,7,9]]&#10;<strong>输出:</strong> [1,4]&#10;<strong>解释:</strong> 这两个数组中的最长子序列是[1,4]。&#10;</pre>&#10;&#10;<p><strong>示例 2:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> arrays = [[<u>2</u>,<u>3</u>,<u>6</u>,8],&#10;               [1,<u>2</u>,<u>3</u>,5,<u>6</u>,7,10],&#10;               [<u>2</u>,<u>3</u>,4,<u>6</u>,9]]&#10;<strong>输出:</strong> [2,3,6]&#10;<strong>解释:</strong> 这三个数组中的最长子序列是 [2,3,6]。&#10;</pre>&#10;&#10;<p><strong>示例 3:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> arrays = [[1,2,3,4,5],&#10;               [6,7,8]]&#10;<strong>输出:</strong> []&#10;<strong>解释:</strong> 这两个数组之间没有公共子序列。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>限制条件:</strong></p>&#10;&#10;<ul>&#10;	<li><code>2 &lt;= arrays.length &lt;= 100</code></li>&#10;	<li><code>1 &lt;= arrays[i].length &lt;= 100</code></li>&#10;	<li><code>1 &lt;= arrays[i][j] &lt;= 100</code></li>&#10;	<li><code>arrays[i]</code> 是严格递增排序.</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>多路归并求公共子序列在数组个数较多时实现繁琐。值域仅为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mn>100</mn>
  <mo stretchy="false">]</mo>
</math></span>，且每行严格递增，一个值至多在每行出现一次。</p>
<p>统计每个值在多少行中出现，出现次数等于行数者即为全体公共元素，按值从小到大输出即最长公共子序列。</p>
</blockquote>
<p>我们注意到，元素的范围是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mn>100</mn>
  <mo stretchy="false">]</mo>
</math></span>，我们可以用一个长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>101</mn>
</math></span> 的数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 来记录每个元素出现的次数。</p>
<p>由于数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">arrays</mtext>
</math></span> 中的每个数组都是严格递增排序的，因此，公共子序列的元素必然是单调递增，并且这些元素的出现次数都等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">arrays</mtext>
</math></span> 的长度。</p>
<p>因此，我们可以遍历 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">arrays</mtext>
</math></span> 中的每个数组，统计每个元素的出现次数，最后，从小到大遍历 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 的每个元素，如果出现次数等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">arrays</mtext>
</math></span> 的长度，那么这个元素就是公共子序列的元素之一，我们将其加入答案数组中。</p>
<p>遍历结束后，返回答案数组即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>M</mi>
  <mo>+</mo>
  <mi>N</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>M</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>M</mi>
</math></span> 为元素的范围，本题中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>M</mi>
  <mo>=</mo>
  <mn>101</mn>
</math></span>，而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>N</mi>
</math></span> 为数组所有元素的个数。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func longestCommonSubsequence(arrays [][]int) (ans []int) {</span></span>
<span class="line"><span>	cnt := [101]int{}</span></span>
<span class="line"><span>	for _, row := range arrays {</span></span>
<span class="line"><span>		for _, x := range row {</span></span>
<span class="line"><span>			cnt[x]++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for x, v := range cnt {</span></span>
<span class="line"><span>		if v == len(arrays) {</span></span>
<span class="line"><span>			ans = append(ans, x)</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/longest-common-subsequence-between-sorted-arrays" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/1900-1999/1940.Longest%20Common%20Subsequence%20Between%20Sorted%20Arrays/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-1941" tabindex="-1">1941. 检查是否所有字符出现次数相同 <a class="header-anchor" href="#q-1941" aria-label="Permalink to &quot;1941. 检查是否所有字符出现次数相同 {#q-1941}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个字符串 <code>s</code> ，如果 <code>s</code> 是一个 <strong>好</strong> 字符串，请你返回 <code>true</code> ，否则请返回 <code>false</code> 。</p>&#10;&#10;<p>如果 <code>s</code> 中出现过的 <strong>所有</strong> 字符的出现次数 <strong>相同</strong> ，那么我们称字符串 <code>s</code> 是 <strong>好</strong> 字符串。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><b>输入：</b>s = &quot;abacbc&quot;&#10;<b>输出：</b>true&#10;<b>解释：</b>s 中出现过的字符为 'a'，'b' 和 'c' 。s 中所有字符均出现 2 次。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><b>输入：</b>s = &quot;aaabb&quot;&#10;<b>输出：</b>false&#10;<b>解释：</b>s 中出现过的字符为 'a' 和 'b' 。&#10;'a' 出现了 3 次，'b' 出现了 2 次，两者出现次数不同。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 1000</code></li>&#10;	<li><code>s</code> 只包含小写英文字母。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>只需比较各字母频次是否一致。计数后看频次集合是否恰有一个值。</p>
<p>一次遍历即可，字符集为小写字母。</p>
</blockquote>
<p>我们用一个哈希表或者一个长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>26</mn>
</math></span> 的数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 记录字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 中每个字符出现的次数。</p>
<p>接下来遍历 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 中的每个值，判断所有非零值是否相等即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 是字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的长度；而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi mathvariant="normal">&#x3A3;</mi>
</math></span> 是字符集大小，本题中字符集为小写英文字母，因此 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo>=</mo>
  <mn>26</mn>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func areOccurrencesEqual(s string) bool {</span></span>
<span class="line"><span>	cnt := [26]int{}</span></span>
<span class="line"><span>	for _, c := range s {</span></span>
<span class="line"><span>		cnt[c-'a']++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	v := 0</span></span>
<span class="line"><span>	for _, x := range cnt {</span></span>
<span class="line"><span>		if x == 0 {</span></span>
<span class="line"><span>			continue</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if v > 0 &#x26;&#x26; v != x {</span></span>
<span class="line"><span>			return false</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		v = x</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return true</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/check-if-all-characters-have-equal-number-of-occurrences" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/1900-1999/1941.Check%20if%20All%20Characters%20Have%20Equal%20Number%20of%20Occurrences/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-1982" tabindex="-1">1982. 从子集的和还原数组 <a class="header-anchor" href="#q-1982" aria-label="Permalink to &quot;1982. 从子集的和还原数组 {#q-1982}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="困难">困难</span><span>2 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、计数、排序</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>存在一个未知数组需要你进行还原，给你一个整数 <code>n</code> 表示该数组的长度。另给你一个数组 <code>sums</code> ，由未知数组中全部 <code>2<sup>n</sup></code> 个 <strong>子集的和</strong> 组成（子集中的元素没有特定的顺序）。</p>&#10;&#10;<p>返回一个长度为 <code>n</code> 的数组<em> </em><code>ans</code><em> </em>表示还原得到的未知数组。如果存在 <strong>多种</strong> 答案，只需返回其中 <strong>任意一个</strong> 。</p>&#10;&#10;<p>如果可以由数组 <code>arr</code> 删除部分元素（也可能不删除或全删除）得到数组 <code>sub</code> ，那么数组 <code>sub</code> 就是数组 <code>arr</code> 的一个<strong> 子集</strong> 。<code>sub</code> 的元素之和就是 <code>arr</code> 的一个 <strong>子集的和</strong> 。一个空数组的元素之和为 <code>0</code> 。</p>&#10;&#10;<p><strong>注意：</strong>生成的测试用例将保证至少存在一个正确答案。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>n = 3, sums = [-3,-2,-1,0,0,1,2,3]&#10;<strong>输出：</strong>[1,2,-3]&#10;<strong>解释：</strong>[1,2,-3] 能够满足给出的子集的和：&#10;- []：和是 0&#10;- [1]：和是 1&#10;- [2]：和是 2&#10;- [1,2]：和是 3&#10;- [-3]：和是 -3&#10;- [1,-3]：和是 -2&#10;- [2,-3]：和是 -1&#10;- [1,2,-3]：和是 0&#10;注意，[1,2,-3] 的任何排列和 [-1,-2,3] 的任何排列都会被视作正确答案。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>n = 2, sums = [0,0,0,0]&#10;<strong>输出：</strong>[0,0]&#10;<strong>解释：</strong>唯一的正确答案是 [0,0] 。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>n = 4, sums = [0,0,5,5,4,-1,4,9,9,-1,4,3,4,8,3,8]&#10;<strong>输出：</strong>[0,-1,4,5]&#10;<strong>解释：</strong>[0,-1,4,5] 能够满足给出的子集的和。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= n &lt;= 15</code></li>&#10;	<li><code>sums.length == 2<sup>n</sup></code></li>&#10;	<li><code>-10<sup>4</sup> &lt;= sums[i] &lt;= 10<sup>4</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：有序集合 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>给定 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>2</mn>
    <mi>n</mi>
  </msup>
</math></span> 个子集和，要还原原数组。和可能为负，先整体平移使最小者为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>，有序集合中下一个最小元必是数组中尚未确定的正元素。</p>
<p>每确定一个数，就从多重集中删去「旧子集和加上该数」的那些和。最后若平移量本身是某子集和，则把对应元素取负还原。</p>
</blockquote>
<p>把子集和平移到非负，用有序集合反复取出当前最小元素作为数组下一项。</p>
<p><strong>本站例解</strong>　将 <code v-pre>[-2,-2,0,0]</code> 全部加 <code v-pre>2</code> 得到 <code v-pre>[0,0,2,2]</code>。空集占去一个 <code v-pre>0</code>，另一个 <code v-pre>0</code> 是首个元素的绝对值。去掉它后还剩两个 <code v-pre>2</code>，对应单选 <code v-pre>2</code> 和同时选 <code v-pre>0、2</code>。要抵消平移量，可把和为 <code v-pre>2</code> 的子集 <code v-pre>{2}</code> 取负，恢复出 <code v-pre>[0,-2]</code>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func recoverArray(n int, sums []int) []int {</span></span>
<span class="line"><span>	m := -slices.Min(sums)</span></span>
<span class="line"><span>	rbt := redblacktree.NewWithIntComparator()</span></span>
<span class="line"><span>	merge := func(key int, value int) {</span></span>
<span class="line"><span>		if v, ok := rbt.Get(key); ok {</span></span>
<span class="line"><span>			nxt := v.(int) + value</span></span>
<span class="line"><span>			if nxt == 0 {</span></span>
<span class="line"><span>				rbt.Remove(key)</span></span>
<span class="line"><span>			} else {</span></span>
<span class="line"><span>				rbt.Put(key, nxt)</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		} else {</span></span>
<span class="line"><span>			rbt.Put(key, value)</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for _, x := range sums {</span></span>
<span class="line"><span>		merge(x+m, 1)</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	ans := make([]int, n)</span></span>
<span class="line"><span>	merge(ans[0], -1)</span></span>
<span class="line"><span>	ans[0] = rbt.Left().Key.(int)</span></span>
<span class="line"><span>	for i := 1; i &#x3C; n; i++ {</span></span>
<span class="line"><span>		for j := 0; j &#x3C; 1&#x3C;&#x3C;i; j++ {</span></span>
<span class="line"><span>			if j>>(i-1)&#x26;1 == 1 {</span></span>
<span class="line"><span>				s := 0</span></span>
<span class="line"><span>				for k := 0; k &#x3C; i; k++ {</span></span>
<span class="line"><span>					if j>>k&#x26;1 == 1 {</span></span>
<span class="line"><span>						s += ans[k]</span></span>
<span class="line"><span>					}</span></span>
<span class="line"><span>				}</span></span>
<span class="line"><span>				merge(s, -1)</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		ans[i] = rbt.Left().Key.(int)</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for i := 0; i &#x3C; 1&#x3C;&#x3C;n; i++ {</span></span>
<span class="line"><span>		s := 0</span></span>
<span class="line"><span>		for j := 0; j &#x3C; n; j++ {</span></span>
<span class="line"><span>			if i>>j&#x26;1 == 1 {</span></span>
<span class="line"><span>				s += ans[j]</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if s == m {</span></span>
<span class="line"><span>			for j := 0; j &#x3C; n; j++ {</span></span>
<span class="line"><span>				if i>>j&#x26;1 == 1 {</span></span>
<span class="line"><span>					ans[j] = -ans[j]</span></span>
<span class="line"><span>				}</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			break</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span></span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<details class="details custom-block"><summary>方法二：排序 + 计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>有序集合每次删除需对数开销。排序后最大两和之差即当前最大绝对值 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span>，再按计数把和拆成「不含 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span>」与「含 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span>」两半，符号由哪一半含 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span> 决定。</p>
</blockquote>
<p>排序后用相邻差还原下一个绝对值，再用计数把子集和拆成两半。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func recoverArray(n int, sums []int) (ans []int) {</span></span>
<span class="line"><span>	sort.Ints(sums)</span></span>
<span class="line"><span>	for i := n; i > 0; i-- {</span></span>
<span class="line"><span>		k := 1 &#x3C;&#x3C; i</span></span>
<span class="line"><span>		d := sums[k-1] - sums[k-2]</span></span>
<span class="line"><span>		cnt := map[int]int{}</span></span>
<span class="line"><span>		for _, s := range sums[:k] {</span></span>
<span class="line"><span>			cnt[s]++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		sums1, sums2 := []int{}, []int{}</span></span>
<span class="line"><span>		sign := 1</span></span>
<span class="line"><span>		for _, s := range sums[:k] {</span></span>
<span class="line"><span>			if cnt[s] == 0 {</span></span>
<span class="line"><span>				continue</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			cnt[s]--</span></span>
<span class="line"><span>			cnt[s+d]--</span></span>
<span class="line"><span>			sums1 = append(sums1, s)</span></span>
<span class="line"><span>			sums2 = append(sums2, s+d)</span></span>
<span class="line"><span>			if s+d == 0 {</span></span>
<span class="line"><span>				sign = -1</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		ans = append(ans, sign*d)</span></span>
<span class="line"><span>		if sign == -1 {</span></span>
<span class="line"><span>			sums1 = sums2</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		sums = sums1</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/find-array-given-subset-sums" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/1900-1999/1982.Find%20Array%20Given%20Subset%20Sums/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-1995" tabindex="-1">1995. 统计特殊四元组 <a class="header-anchor" href="#q-1995" aria-label="Permalink to &quot;1995. 统计特殊四元组 {#q-1995}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>3 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、枚举</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个 <strong>下标从 0 开始</strong> 的整数数组 <code>nums</code> ，返回满足下述条件的 <strong>不同</strong> 四元组 <code>(a, b, c, d)</code> 的 <strong>数目</strong> ：</p>&#10;&#10;<ul>&#10;	<li><code>nums[a] + nums[b] + nums[c] == nums[d]</code> ，且</li>&#10;	<li><code>a &lt; b &lt; c &lt; d</code></li>&#10;</ul>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><strong>输入：</strong>nums = [1,2,3,6]&#10;<strong>输出：</strong>1&#10;<strong>解释：</strong>满足要求的唯一一个四元组是 (0, 1, 2, 3) 因为 1 + 2 + 3 == 6 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><strong>输入：</strong>nums = [3,3,6,4,5]&#10;<strong>输出：</strong>0&#10;<strong>解释：</strong>[3,3,6,4,5] 中不存在满足要求的四元组。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre><strong>输入：</strong>nums = [1,1,1,3,5]&#10;<strong>输出：</strong>4&#10;<strong>解释：</strong>满足要求的 4 个四元组如下：&#10;- (0, 1, 2, 3): 1 + 1 + 1 == 3&#10;- (0, 1, 3, 4): 1 + 1 + 3 == 5&#10;- (0, 2, 3, 4): 1 + 1 + 3 == 5&#10;- (1, 2, 3, 4): 1 + 1 + 3 == 5&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>4 &lt;= nums.length &lt;= 50</code></li>&#10;	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：暴力枚举 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>50</mn>
</math></span>，四重循环枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mo>&lt;</mo>
  <mi>b</mi>
  <mo>&lt;</mo>
  <mi>c</mi>
  <mo>&lt;</mo>
  <mi>d</mi>
</math></span> 并判断和式，时间可接受。</p>
</blockquote>
<p>四重循环枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mo>&lt;</mo>
  <mi>b</mi>
  <mo>&lt;</mo>
  <mi>c</mi>
  <mo>&lt;</mo>
  <mi>d</mi>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func countQuadruplets(nums []int) int {</span></span>
<span class="line"><span>	ans, n := 0, len(nums)</span></span>
<span class="line"><span>	for a := 0; a &#x3C; n-3; a++ {</span></span>
<span class="line"><span>		for b := a + 1; b &#x3C; n-2; b++ {</span></span>
<span class="line"><span>			for c := b + 1; c &#x3C; n-1; c++ {</span></span>
<span class="line"><span>				for d := c + 1; d &#x3C; n; d++ {</span></span>
<span class="line"><span>					if nums[a]+nums[b]+nums[c] == nums[d] {</span></span>
<span class="line"><span>						ans++</span></span>
<span class="line"><span>					}</span></span>
<span class="line"><span>				}</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<details class="details custom-block"><summary>方法二：哈希表 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>四重循环常数偏大。从右固定 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
</math></span>，哈希统计其右侧 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span> 的值，再枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mo>,</mo>
  <mi>b</mi>
</math></span> 查询 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>a</mi>
  <mo stretchy="false">]</mo>
  <mo>+</mo>
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>b</mi>
  <mo stretchy="false">]</mo>
  <mo>+</mo>
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>c</mi>
  <mo stretchy="false">]</mo>
</math></span> 的出现次数，降为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>3</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</blockquote>
<p>从右往左枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
</math></span>，用哈希表统计右侧 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span> 的取值，再枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mo>,</mo>
  <mi>b</mi>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func countQuadruplets(nums []int) int {</span></span>
<span class="line"><span>	ans, n := 0, len(nums)</span></span>
<span class="line"><span>	counter := make([]int, 310)</span></span>
<span class="line"><span>	for c := n - 2; c > 1; c-- {</span></span>
<span class="line"><span>		counter[nums[c+1]]++</span></span>
<span class="line"><span>		for a := 0; a &#x3C; c-1; a++ {</span></span>
<span class="line"><span>			for b := a + 1; b &#x3C; c; b++ {</span></span>
<span class="line"><span>				ans += counter[nums[a]+nums[b]+nums[c]]</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<details class="details custom-block"><summary>方法三：哈希表（枚举优化） · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>仍可再降一重：从右枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>b</mi>
</math></span>，把所有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
  <mo>&#x2212;</mo>
  <mi>c</mi>
</math></span>（ <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mo>=</mo>
  <mi>b</mi>
  <mo>+</mo>
  <mn>1</mn>
</math></span>）计入哈希，再枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
</math></span> 查询 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>a</mi>
  <mo stretchy="false">]</mo>
  <mo>+</mo>
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>b</mi>
  <mo stretchy="false">]</mo>
</math></span>，总时间 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>2</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</blockquote>
<p>枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>b</mi>
</math></span>，维护 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>d</mi>
  <mo stretchy="false">]</mo>
  <mo>&#x2212;</mo>
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>c</mi>
  <mo stretchy="false">]</mo>
</math></span> 的出现次数，将复杂度再降一维。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func countQuadruplets(nums []int) int {</span></span>
<span class="line"><span>	ans, n := 0, len(nums)</span></span>
<span class="line"><span>	counter := make([]int, 310)</span></span>
<span class="line"><span>	for b := n - 3; b > 0; b-- {</span></span>
<span class="line"><span>		c := b + 1</span></span>
<span class="line"><span>		for d := c + 1; d &#x3C; n; d++ {</span></span>
<span class="line"><span>			if nums[d] >= nums[c] {</span></span>
<span class="line"><span>				counter[nums[d]-nums[c]]++</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		for a := 0; a &#x3C; b; a++ {</span></span>
<span class="line"><span>			ans += counter[nums[a]+nums[b]]</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/count-special-quadruplets" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/1900-1999/1995.Count%20Special%20Quadruplets/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2006" tabindex="-1">2006. 差的绝对值为 K 的数对数目 <a class="header-anchor" href="#q-2006" aria-label="Permalink to &quot;2006. 差的绝对值为 K 的数对数目 {#q-2006}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>2 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> ，请你返回数对 <code>(i, j)</code> 的数目，满足 <code>i &lt; j</code> 且 <code>|nums[i] - nums[j]| == k</code> 。</p>&#10;&#10;<p><code>|x|</code> 的值定义为：</p>&#10;&#10;<ul>&#10;	<li>如果 <code>x >= 0</code> ，那么值为 <code>x</code> 。</li>&#10;	<li>如果 <code>x &lt; 0</code> ，那么值为 <code>-x</code> 。</li>&#10;</ul>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [1,2,2,1], k = 1&#10;<b>输出：</b>4&#10;<b>解释：</b>差的绝对值为 1 的数对为：&#10;- [<em><strong>1</strong></em>,<em><strong>2</strong></em>,2,1]&#10;- [<em><strong>1</strong></em>,2,<em><strong>2</strong></em>,1]&#10;- [1,<em><strong>2</strong></em>,2,<em><strong>1</strong></em>]&#10;- [1,2,<em><strong>2</strong></em>,<em><strong>1</strong></em>]&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [1,3], k = 3&#10;<b>输出：</b>0&#10;<b>解释：</b>没有任何数对差的绝对值为 3 。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [3,2,1,5,4], k = 2&#10;<b>输出：</b>3&#10;<b>解释：</b>差的绝对值为 2 的数对为：&#10;- [<em><strong>3</strong></em>,2,<em><strong>1</strong></em>,5,4]&#10;- [<em><strong>3</strong></em>,2,1,<em><strong>5</strong></em>,4]&#10;- [3,<em><strong>2</strong></em>,1,5,<em><strong>4</strong></em>]&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums.length &lt;= 200</code></li>&#10;	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>&#10;	<li><code>1 &lt;= k &lt;= 99</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：暴力枚举 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>200</mn>
</math></span>，枚举全部 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>&lt;</mo>
  <mi>j</mi>
</math></span> 并判断绝对值是否为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span>，次数约 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
  <mo>&#xD7;</mo>
  <msup>
    <mn>10</mn>
    <mn>4</mn>
  </msup>
</math></span>，约束允许。值域与 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 都很小，这一方法不依赖额外结构。</p>
<p>双重循环直接对应题目定义，实现与正确性都直观。</p>
</blockquote>
<p>我们注意到，数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 的长度不超过 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>200</mn>
</math></span>，因此我们可以枚举所有的数对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>i</mi>
  <mo>,</mo>
  <mi>j</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>&lt;</mo>
  <mi>j</mi>
</math></span>，并判断 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo>&#x2212;</mo>
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
</math></span> 是否等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span>，是则答案加一。</p>
<p>最后返回答案即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>2</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func countKDifference(nums []int, k int) int {</span></span>
<span class="line"><span>	n := len(nums)</span></span>
<span class="line"><span>	ans := 0</span></span>
<span class="line"><span>	for i := 0; i &#x3C; n; i++ {</span></span>
<span class="line"><span>		for j := i + 1; j &#x3C; n; j++ {</span></span>
<span class="line"><span>			if abs(nums[i]-nums[j]) == k {</span></span>
<span class="line"><span>				ans++</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func abs(x int) int {</span></span>
<span class="line"><span>	if x > 0 {</span></span>
<span class="line"><span>		return x</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return -x</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<details class="details custom-block"><summary>方法二：哈希表或数组 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>方法一对每个数对都扫描一次，虽能通过，但仍是平方。注意到只需统计差值恰为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 的个数，对当前 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>，此前出现的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>&#x2212;</mo>
  <mi>k</mi>
</math></span> 与 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>+</mo>
  <mi>k</mi>
</math></span> 均可配对。</p>
<p>为此边遍历边用计数器累加，再写入 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>，避免重复计数且只需线性时间。</p>
</blockquote>
<p>我们可以使用哈希表或数组记录数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 中每个数出现的次数，然后枚举数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 中的每个数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>，判断 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>+</mo>
  <mi>k</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>&#x2212;</mo>
  <mi>k</mi>
</math></span> 是否在数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 中，是则答案加上 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>+</mo>
  <mi>k</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>&#x2212;</mo>
  <mi>k</mi>
</math></span> 出现的次数之和。</p>
<p>最后返回答案即可。</p>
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
</math></span> 为数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func countKDifference(nums []int, k int) (ans int) {</span></span>
<span class="line"><span>	cnt := [110]int{}</span></span>
<span class="line"><span>	for _, num := range nums {</span></span>
<span class="line"><span>		if num >= k {</span></span>
<span class="line"><span>			ans += cnt[num-k]</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if num+k &#x3C;= 100 {</span></span>
<span class="line"><span>			ans += cnt[num+k]</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		cnt[num]++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/count-number-of-pairs-with-absolute-difference-k" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2000-2099/2006.Count%20Number%20of%20Pairs%20With%20Absolute%20Difference%20K/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2023" tabindex="-1">2023. 连接后等于目标字符串的字符串对 <a class="header-anchor" href="#q-2023" aria-label="Permalink to &quot;2023. 连接后等于目标字符串的字符串对 {#q-2023}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>2 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、字符串、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个 <strong>数字</strong> 字符串数组 <code>nums</code> 和一个 <strong>数字</strong> 字符串 <code>target</code> ，请你返回 <code>nums[i] + nums[j]</code> （两个字符串连接）结果等于 <code>target</code> 的下标 <code>(i, j)</code> （需满足 <code>i != j</code>）的数目。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [&quot;777&quot;,&quot;7&quot;,&quot;77&quot;,&quot;77&quot;], target = &quot;7777&quot;&#10;<b>输出：</b>4&#10;<b>解释：</b>符合要求的下标对包括：&#10;- (0, 1)：&quot;777&quot; + &quot;7&quot;&#10;- (1, 0)：&quot;7&quot; + &quot;777&quot;&#10;- (2, 3)：&quot;77&quot; + &quot;77&quot;&#10;- (3, 2)：&quot;77&quot; + &quot;77&quot;&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [&quot;123&quot;,&quot;4&quot;,&quot;12&quot;,&quot;34&quot;], target = &quot;1234&quot;&#10;<b>输出：</b>2&#10;<b>解释：</b>符合要求的下标对包括&#10;- (0, 1)：&quot;123&quot; + &quot;4&quot;&#10;- (2, 3)：&quot;12&quot; + &quot;34&quot;&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [&quot;1&quot;,&quot;1&quot;,&quot;1&quot;], target = &quot;11&quot;&#10;<b>输出：</b>6&#10;<b>解释：</b>符合要求的下标对包括&#10;- (0, 1)：&quot;1&quot; + &quot;1&quot;&#10;- (1, 0)：&quot;1&quot; + &quot;1&quot;&#10;- (0, 2)：&quot;1&quot; + &quot;1&quot;&#10;- (2, 0)：&quot;1&quot; + &quot;1&quot;&#10;- (1, 2)：&quot;1&quot; + &quot;1&quot;&#10;- (2, 1)：&quot;1&quot; + &quot;1&quot;&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>2 &lt;= nums.length &lt;= 100</code></li>&#10;	<li><code>1 &lt;= nums[i].length &lt;= 100</code></li>&#10;	<li><code>2 &lt;= target.length &lt;= 100</code></li>&#10;	<li><code>nums[i]</code> 和 <code>target</code> 只包含数字。</li>&#10;	<li><code>nums[i]</code> 和 <code>target</code> 不含有任何前导 0 。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：枚举 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>100</mn>
</math></span> 且串长短，枚举有序对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>i</mi>
  <mo>,</mo>
  <mi>j</mi>
  <mo stretchy="false">)</mo>
</math></span> 做拼接比较即可。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>&#x2260;</mo>
  <mi>j</mi>
</math></span> 允许同一字符串用两次仅当它在数组中出现两次。</p>
<p>双重循环对应题目定义，无需预处理。</p>
</blockquote>
<p>遍历数组 <code v-pre>nums</code>，对于每个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span>，枚举所有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span>，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>&#x2260;</mo>
  <mi>j</mi>
</math></span> 且 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo>+</mo>
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
  <mo>=</mo>
  <mi>t</mi>
  <mi>a</mi>
  <mi>r</mi>
  <mi>g</mi>
  <mi>e</mi>
  <mi>t</mi>
</math></span>，则答案加一。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>2</mn>
  </msup>
  <mo>&#xD7;</mo>
  <mi>m</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span> 分别为数组 <code v-pre>nums</code> 和字符串 <code v-pre>target</code> 的长度。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func numOfPairs(nums []string, target string) (ans int) {</span></span>
<span class="line"><span>	for i, a := range nums {</span></span>
<span class="line"><span>		for j, b := range nums {</span></span>
<span class="line"><span>			if i != j &#x26;&#x26; a+b == target {</span></span>
<span class="line"><span>				ans++</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<details class="details custom-block"><summary>方法二：哈希表 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>方法一每次拼接耗时与 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span> 有关，在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span>、 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span> 同阶时偏慢。合法对必是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
  <mi>a</mi>
  <mi>r</mi>
  <mi>g</mi>
  <mi>e</mi>
  <mi>t</mi>
</math></span> 的某个前缀加对应后缀。</p>
<p>先统计每个串的出现次数，再枚举切分点。前后缀相同须用 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mo stretchy="false">(</mo>
  <mi>c</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>，以免同一下标配对。</p>
</blockquote>
<p>我们可以用哈希表统计数组 <code v-pre>nums</code> 中每个字符串出现的次数，然后遍历字符串 <code v-pre>target</code> 的所有前缀和后缀，如果前缀和后缀都在哈希表中，则答案加上它们出现的次数的乘积。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>+</mo>
  <msup>
    <mi>m</mi>
    <mn>2</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span> 分别为数组 <code v-pre>nums</code> 和字符串 <code v-pre>target</code> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func numOfPairs(nums []string, target string) (ans int) {</span></span>
<span class="line"><span>	cnt := map[string]int{}</span></span>
<span class="line"><span>	for _, x := range nums {</span></span>
<span class="line"><span>		cnt[x]++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for i := 1; i &#x3C; len(target); i++ {</span></span>
<span class="line"><span>		a, b := target[:i], target[i:]</span></span>
<span class="line"><span>		if a != b {</span></span>
<span class="line"><span>			ans += cnt[a] * cnt[b]</span></span>
<span class="line"><span>		} else {</span></span>
<span class="line"><span>			ans += cnt[a] * (cnt[a] - 1)</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/number-of-pairs-of-strings-with-concatenation-equal-to-target" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2000-2099/2023.Number%20of%20Pairs%20of%20Strings%20With%20Concatenation%20Equal%20to%20Target/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2053" tabindex="-1">2053. 数组中第 K 个独一无二的字符串 <a class="header-anchor" href="#q-2053" aria-label="Permalink to &quot;2053. 数组中第 K 个独一无二的字符串 {#q-2053}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、字符串、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p><strong>独一无二的字符串</strong> 指的是在一个数组中只出现过 <strong>一次</strong> 的字符串。</p>&#10;&#10;<p>给你一个字符串数组 <code>arr</code> 和一个整数 <code>k</code> ，请你返回 <code>arr</code> 中第 <code>k</code> 个 <strong>独一无二的字符串</strong> 。如果 <strong>少于</strong> <code>k</code> 个独一无二的字符串，那么返回 <strong>空字符串</strong> <code>&quot;&quot;</code> 。</p>&#10;&#10;<p>注意，按照字符串在原数组中的 <strong>顺序</strong> 找到第 <code>k</code> 个独一无二字符串。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1:</strong></p>&#10;&#10;<pre><b>输入：</b>arr = [&quot;d&quot;,&quot;b&quot;,&quot;c&quot;,&quot;b&quot;,&quot;c&quot;,&quot;a&quot;], k = 2&#10;<b>输出：</b>&quot;a&quot;&#10;<strong>解释：</strong>&#10;arr 中独一无二字符串包括 &quot;d&quot; 和 &quot;a&quot;<code> 。</code>&#10;&quot;d&quot; 首先出现，所以它是第 1 个独一无二字符串。&#10;&quot;a&quot; 第二个出现，所以它是 2 个独一无二字符串。&#10;由于 k == 2 ，返回 &quot;a&quot; 。&#10;</pre>&#10;&#10;<p><strong>示例 2:</strong></p>&#10;&#10;<pre><b>输入：</b>arr = [&quot;aaa&quot;,&quot;aa&quot;,&quot;a&quot;], k = 1&#10;<b>输出：</b>&quot;aaa&quot;&#10;<strong>解释：</strong>&#10;arr 中所有字符串都是独一无二的，所以返回第 1 个字符串 &quot;aaa&quot; 。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre><b>输入：</b>arr = [&quot;a&quot;,&quot;b&quot;,&quot;a&quot;], k = 3&#10;<b>输出：</b>&quot;&quot;&#10;<strong>解释：</strong>&#10;唯一一个独一无二字符串是 &quot;b&quot; 。由于少于 3 个独一无二字符串，我们返回空字符串 &quot;&quot; 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= k &lt;= arr.length &lt;= 1000</code></li>&#10;	<li><code>1 &lt;= arr[i].length &lt;= 5</code></li>&#10;	<li><code>arr[i]</code> 只包含小写英文字母。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 + 计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>「独特」指全局只出现一次。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>1000</mn>
</math></span>，先计数再按原序扫第二次，遇到频次为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 则 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 减一，减到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span> 即为答案。</p>
<p>两次线性扫描，无需额外下标结构。</p>
</blockquote>
<p>我们可以用一个哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 记录每个字符串出现的次数，然后再遍历一次数组，对于每个字符串，如果它出现的次数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，那么就将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 减一，直到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 减为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>，返回当前字符串即可。</p>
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
</math></span> 为数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">arr</mtext>
</math></span> 所有字符串的长度之和。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func kthDistinct(arr []string, k int) string {</span></span>
<span class="line"><span>	cnt := map[string]int{}</span></span>
<span class="line"><span>	for _, s := range arr {</span></span>
<span class="line"><span>		cnt[s]++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for _, s := range arr {</span></span>
<span class="line"><span>		if cnt[s] == 1 {</span></span>
<span class="line"><span>			k--</span></span>
<span class="line"><span>			if k == 0 {</span></span>
<span class="line"><span>				return s</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ""</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/kth-distinct-string-in-an-array" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2000-2099/2053.Kth%20Distinct%20String%20in%20an%20Array/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2062" tabindex="-1">2062. 统计字符串中的元音子字符串 <a class="header-anchor" href="#q-2062" aria-label="Permalink to &quot;2062. 统计字符串中的元音子字符串 {#q-2062}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p><strong>子字符串</strong> 是字符串中的一个连续（非空）的字符序列。</p>&#10;&#10;<p><strong>元音子字符串</strong> 是 <strong>仅</strong> 由元音（<code>'a'</code>、<code>'e'</code>、<code>'i'</code>、<code>'o'</code> 和 <code>'u'</code>）组成的一个子字符串，且必须包含 <strong>全部五种</strong> 元音。</p>&#10;&#10;<p>给你一个字符串 <code>word</code> ，统计并返回 <code>word</code> 中 <strong>元音子字符串的数目</strong> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>word = &quot;aeiouu&quot;&#10;<strong>输出：</strong>2&#10;<strong>解释：</strong>下面列出 word 中的元音子字符串（斜体加粗部分）：&#10;- &quot;<em><strong>aeiou</strong></em>u&quot;&#10;- &quot;<strong><em>aeiouu</em></strong>&quot;&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>word = &quot;unicornarihan&quot;&#10;<strong>输出：</strong>0&#10;<strong>解释：</strong>word 中不含 5 种元音，所以也不会存在元音子字符串。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>word = &quot;cuaieuouac&quot;&#10;<strong>输出：</strong>7&#10;<strong>解释：</strong>下面列出 word 中的元音子字符串（斜体加粗部分）：&#10;- &quot;c<em><strong>uaieuo</strong></em>uac&quot;&#10;- &quot;c<em><strong>uaieuou</strong></em>ac&quot;&#10;- &quot;c<em><strong>uaieuoua</strong></em>c&quot;&#10;- &quot;cu<em><strong>aieuo</strong></em>uac&quot;&#10;- &quot;cu<em><strong>aieuou</strong></em>ac&quot;&#10;- &quot;cu<em><strong>aieuoua</strong></em>c&quot;&#10;- &quot;cua<em><strong>ieuoua</strong></em>c&quot;</pre>&#10;&#10;<p><strong>示例 4：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>word = &quot;bbaeixoubb&quot;&#10;<strong>输出：</strong>0&#10;<strong>解释：</strong>所有包含全部五种元音的子字符串都含有辅音，所以不存在元音子字符串。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= word.length &lt;= 100</code></li>&#10;	<li><code>word</code> 仅由小写英文字母组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：暴力枚举 + 哈希表 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>100</mn>
</math></span>，子串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>2</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span> 可全部检查。元音子串须只含元音且五种都出现。固定左端向右扩，遇辅音则该左端结束；越界集合大小为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>5</mn>
</math></span> 时计一。</p>
<p>哈希集合维护当前窗口出现过的元音。</p>
</blockquote>
<p>我们可以枚举子字符串的左端点 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span>，对于当前左端点，维护一个哈希表，记录当前子字符串中出现的元音字母，然后枚举右端点 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span>，如果当前右端点对应的字母不是元音字母，则跳出循环，否则将当前右端点对应的字母加入哈希表，如果哈希表中的元素个数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>5</mn>
</math></span>，则说明当前子字符串是一个元音子字符串，将结果加 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>2</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>C</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
  <mi>o</mi>
  <mi>r</mi>
  <mi>d</mi>
</math></span> 的长度；而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>C</mi>
</math></span> 为字符集大小，本题中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>C</mi>
  <mo>=</mo>
  <mn>5</mn>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func countVowelSubstrings(word string) int {</span></span>
<span class="line"><span>	ans, n := 0, len(word)</span></span>
<span class="line"><span>	for i := range word {</span></span>
<span class="line"><span>		t := map[byte]bool{}</span></span>
<span class="line"><span>		for j := i; j &#x3C; n; j++ {</span></span>
<span class="line"><span>			c := word[j]</span></span>
<span class="line"><span>			if !(c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {</span></span>
<span class="line"><span>				break</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			t[c] = true</span></span>
<span class="line"><span>			if len(t) == 5 {</span></span>
<span class="line"><span>				ans++</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/count-vowel-substrings-of-a-string" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2000-2099/2062.Count%20Vowel%20Substrings%20of%20a%20String/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2068" tabindex="-1">2068. 检查两个字符串是否几乎相等 <a class="header-anchor" href="#q-2068" aria-label="Permalink to &quot;2068. 检查两个字符串是否几乎相等 {#q-2068}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>如果两个字符串 <code>word1</code> 和 <code>word2</code> 中从 <code>'a'</code> 到 <code>'z'</code> 每一个字母出现频率之差都 <strong>不超过</strong> <code>3</code> ，那么我们称这两个字符串 <code>word1</code> 和 <code>word2</code> <strong>几乎相等</strong> 。</p>&#10;&#10;<p>给你两个长度都为 <code>n</code> 的字符串 <code>word1</code> 和 <code>word2</code> ，如果 <code>word1</code> 和 <code>word2</code> <strong>几乎相等</strong> ，请你返回 <code>true</code> ，否则返回 <code>false</code> 。</p>&#10;&#10;<p>一个字母 <code>x</code> 的出现 <strong>频率</strong> 指的是它在字符串中出现的次数。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><b>输入：</b>word1 = &quot;aaaa&quot;, word2 = &quot;bccb&quot;&#10;<b>输出：</b>false&#10;<b>解释：</b>字符串 &quot;aaaa&quot; 中有 4 个 'a' ，但是 &quot;bccb&quot; 中有 0 个 'a' 。&#10;两者之差为 4 ，大于上限 3 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><b>输入：</b>word1 = &quot;abcdeef&quot;, word2 = &quot;abaaacc&quot;&#10;<b>输出：</b>true&#10;<b>解释：</b>word1 和 word2 中每个字母出现频率之差至多为 3 ：&#10;- 'a' 在 word1 中出现了 1 次，在 word2 中出现了 4 次，差为 3 。&#10;- 'b' 在 word1 中出现了 1 次，在 word2 中出现了 1 次，差为 0 。&#10;- 'c' 在 word1 中出现了 1 次，在 word2 中出现了 2 次，差为 1 。&#10;- 'd' 在 word1 中出现了 1 次，在 word2 中出现了 0 次，差为 1 。&#10;- 'e' 在 word1 中出现了 2 次，在 word2 中出现了 0 次，差为 2 。&#10;- 'f' 在 word1 中出现了 1 次，在 word2 中出现了 0 次，差为 1 。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre><b>输入：</b>word1 = &quot;cccddabba&quot;, word2 = &quot;babababab&quot;&#10;<b>输出：</b>true&#10;<b>解释：</b>word1 和 word2 中每个字母出现频率之差至多为 3 ：&#10;- 'a' 在 word1 中出现了 2 次，在 word2 中出现了 4 次，差为 2 。&#10;- 'b' 在 word1 中出现了 2 次，在 word2 中出现了 5 次，差为 3 。&#10;- 'c' 在 word1 中出现了 3 次，在 word2 中出现了 0 次，差为 3 。&#10;- 'd' 在 word1 中出现了 2 次，在 word2 中出现了 0 次，差为 2 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>n == word1.length == word2.length</code></li>&#10;	<li><code>1 &lt;= n &lt;= 100</code></li>&#10;	<li><code>word1</code> 和 <code>word2</code> 都只包含小写英文字母。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>两串等长且 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>100</mn>
</math></span>，比较 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>26</mn>
</math></span> 个字母的频次差是否都不超过 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
</math></span>。用一个计数器对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
  <mi>o</mi>
  <mi>r</mi>
  <mi>d</mi>
  <mn>1</mn>
</math></span> 加、对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
  <mi>o</mi>
  <mi>r</mi>
  <mi>d</mi>
  <mn>2</mn>
</math></span> 减，最后看绝对值。</p>
</blockquote>
<p>我们可以创建一个长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>26</mn>
</math></span> 的数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span>，记录两个字符串中每个字母出现的次数之差。最后遍历 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span>，如果有任意一个字母出现的次数之差大于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
</math></span>，则返回 <code v-pre>false</code>，否则返回 <code v-pre>true</code>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>C</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 是字符串的长度；而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>C</mi>
</math></span> 是字符集的大小，本题中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>C</mi>
  <mo>=</mo>
  <mn>26</mn>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func checkAlmostEquivalent(word1 string, word2 string) bool {</span></span>
<span class="line"><span>	cnt := [26]int{}</span></span>
<span class="line"><span>	for _, c := range word1 {</span></span>
<span class="line"><span>		cnt[c-'a']++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for _, c := range word2 {</span></span>
<span class="line"><span>		cnt[c-'a']--</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for _, x := range cnt {</span></span>
<span class="line"><span>		if x > 3 || x &#x3C; -3 {</span></span>
<span class="line"><span>			return false</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return true</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/check-whether-two-strings-are-almost-equivalent" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2000-2099/2068.Check%20Whether%20Two%20Strings%20are%20Almost%20Equivalent/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2085" tabindex="-1">2085. 统计出现过一次的公共字符串 <a class="header-anchor" href="#q-2085" aria-label="Permalink to &quot;2085. 统计出现过一次的公共字符串 {#q-2085}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、字符串、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你两个字符串数组 <code>words1</code> 和 <code>words2</code> ，请你返回在两个字符串数组中 <strong>都恰好出现一次</strong> 的字符串的数目。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>words1 = [&quot;leetcode&quot;,&quot;is&quot;,&quot;amazing&quot;,&quot;as&quot;,&quot;is&quot;], words2 = [&quot;amazing&quot;,&quot;leetcode&quot;,&quot;is&quot;]&#10;<b>输出：</b>2&#10;<strong>解释：</strong>&#10;- &quot;leetcode&quot; 在两个数组中都恰好出现一次，计入答案。&#10;- &quot;amazing&quot; 在两个数组中都恰好出现一次，计入答案。&#10;- &quot;is&quot; 在两个数组中都出现过，但在 words1 中出现了 2 次，不计入答案。&#10;- &quot;as&quot; 在 words1 中出现了一次，但是在 words2 中没有出现过，不计入答案。&#10;所以，有 2 个字符串在两个数组中都恰好出现了一次。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>words1 = [&quot;b&quot;,&quot;bb&quot;,&quot;bbb&quot;], words2 = [&quot;a&quot;,&quot;aa&quot;,&quot;aaa&quot;]&#10;<b>输出：</b>0&#10;<b>解释：</b>没有字符串在两个数组中都恰好出现一次。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>words1 = [&quot;a&quot;,&quot;ab&quot;], words2 = [&quot;a&quot;,&quot;a&quot;,&quot;a&quot;,&quot;ab&quot;]&#10;<b>输出：</b>1&#10;<b>解释：</b>唯一在两个数组中都出现一次的字符串是 &quot;ab&quot; 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= words1.length, words2.length &lt;= 1000</code></li>&#10;	<li><code>1 &lt;= words1[i].length, words2[j].length &lt;= 30</code></li>&#10;	<li><code>words1[i]</code> 和 <code>words2[j]</code> 都只包含小写英文字母。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>要在两个数组中都恰好出现一次的单词。分别计数后，遍历一侧，检查自身与另一侧频次是否均为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>。</p>
<p>线性于两数组长度。</p>
</blockquote>
<p>我们可以用两个哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
  <mn>1</mn>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
  <mn>2</mn>
</math></span> 分别统计两个字符串数组中每个字符串出现的次数，然后遍历其中一个哈希表，如果某个字符串在另一个哈希表中出现了一次，且在当前哈希表中也出现了一次，则答案加一。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>+</mo>
  <mi>m</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>+</mo>
  <mi>m</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span> 分别是两个字符串数组的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func countWords(words1 []string, words2 []string) (ans int) {</span></span>
<span class="line"><span>	cnt1 := map[string]int{}</span></span>
<span class="line"><span>	cnt2 := map[string]int{}</span></span>
<span class="line"><span>	for _, w := range words1 {</span></span>
<span class="line"><span>		cnt1[w]++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for _, w := range words2 {</span></span>
<span class="line"><span>		cnt2[w]++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for w, v := range cnt1 {</span></span>
<span class="line"><span>		if v == 1 &#x26;&#x26; cnt2[w] == 1 {</span></span>
<span class="line"><span>			ans++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/count-common-words-with-one-occurrence" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2000-2099/2085.Count%20Common%20Words%20With%20One%20Occurrence/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2094" tabindex="-1">2094. 找出 3 位偶数 <a class="header-anchor" href="#q-2094" aria-label="Permalink to &quot;2094. 找出 3 位偶数 {#q-2094}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：递归、数组、哈希表、枚举、排序</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个整数数组 <code>digits</code> ，其中每个元素是一个数字（<code>0 - 9</code>）。数组中可能存在重复元素。</p>&#10;&#10;<p>你需要找出 <strong>所有</strong> 满足下述条件且 <strong>互不相同</strong> 的整数：</p>&#10;&#10;<ul>&#10;	<li>该整数由 <code>digits</code> 中的三个元素按 <strong>任意</strong> 顺序 <strong>依次连接</strong> 组成。</li>&#10;	<li>该整数不含 <strong>前导零</strong></li>&#10;	<li>该整数是一个 <strong>偶数</strong></li>&#10;</ul>&#10;&#10;<p>例如，给定的 <code>digits</code> 是 <code>[1, 2, 3]</code> ，整数 <code>132</code> 和 <code>312</code> 满足上面列出的全部条件。</p>&#10;&#10;<p>将找出的所有互不相同的整数按 <strong>递增顺序</strong> 排列，并以数组形式返回<em>。</em></p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>digits = [2,1,3,0]&#10;<strong>输出：</strong>[102,120,130,132,210,230,302,310,312,320]&#10;<strong>解释：</strong>&#10;所有满足题目条件的整数都在输出数组中列出。 &#10;注意，答案数组中不含有 <strong>奇数</strong> 或带 <strong>前导零</strong> 的整数。</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>digits = [2,2,8,8,2]&#10;<strong>输出：</strong>[222,228,282,288,822,828,882]&#10;<strong>解释：</strong>&#10;同样的数字（0 - 9）在构造整数时可以重复多次，重复次数最多与其在 <code>digits</code> 中出现的次数一样。 &#10;在这个例子中，数字 8 在构造 288、828 和 882 时都重复了两次。 &#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>digits = [3,7,5]&#10;<strong>输出：</strong>[]&#10;<strong>解释：</strong>&#10;使用给定的 digits 无法构造偶数。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>3 &lt;= digits.length &lt;= 100</code></li>&#10;	<li><code>0 &lt;= digits[i] &lt;= 9</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：计数 + 枚举 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>用 <code v-pre>digits</code> 中的数字组成无前导零的三位偶数，并去重排序。三位偶数只有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>450</mn>
</math></span> 个，枚举它们再核对频次，比排列数字更直接。</p>
<p>先统计 <code v-pre>digits</code> 的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0.</mn>
  <mn>.9</mn>
</math></span> 次数，对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mn>100</mn>
  <mo>,</mo>
  <mn>998</mn>
  <mo stretchy="false">]</mo>
</math></span> 的偶数拆位比较计数。</p>
</blockquote>
<p>我们先统计 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">digits</mtext>
</math></span> 中每个数字出现的次数，记录在数组或哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 中。</p>
<p>然后，我们在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mn>100</mn>
  <mo>,</mo>
  <mn>1000</mn>
  <mo stretchy="false">)</mo>
</math></span> 的范围内枚举所有的偶数，判断这个偶数的每一位数字是否都不超过 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 中对应的数字的次数。如果是，则将这个偶数加入答案数组中。</p>
<p>最后，返回答案数组。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>k</mi>
  <mo>&#xD7;</mo>
  <msup>
    <mn>10</mn>
    <mi>k</mi>
  </msup>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 是目标偶数的位数，本题中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
  <mo>=</mo>
  <mn>3</mn>
</math></span>。忽略答案的空间消耗，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func findEvenNumbers(digits []int) (ans []int) {</span></span>
<span class="line"><span>	cnt := [10]int{}</span></span>
<span class="line"><span>	for _, x := range digits {</span></span>
<span class="line"><span>		cnt[x]++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for x := 100; x &#x3C; 1000; x += 2 {</span></span>
<span class="line"><span>		cnt1 := [10]int{}</span></span>
<span class="line"><span>		for y := x; y > 0; y /= 10 {</span></span>
<span class="line"><span>			cnt1[y%10]++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		ok := true</span></span>
<span class="line"><span>		for i := 0; i &#x3C; 10 &#x26;&#x26; ok; i++ {</span></span>
<span class="line"><span>			ok = cnt[i] >= cnt1[i]</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if ok {</span></span>
<span class="line"><span>			ans = append(ans, x)</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/finding-3-digit-even-numbers" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2000-2099/2094.Finding%203-Digit%20Even%20Numbers/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2103" tabindex="-1">2103. 环和杆 <a class="header-anchor" href="#q-2103" aria-label="Permalink to &quot;2103. 环和杆 {#q-2103}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>总计有 <code>n</code> 个环，环的颜色可以是红、绿、蓝中的一种。这些环分别穿在 10 根编号为 <code>0</code> 到 <code>9</code> 的杆上。</p>&#10;&#10;<p>给你一个长度为 <code>2n</code> 的字符串 <code>rings</code> ，表示这 <code>n</code> 个环在杆上的分布。<code>rings</code> 中每两个字符形成一个 <strong>颜色位置对</strong> ，用于描述每个环：</p>&#10;&#10;<ul>&#10;	<li>第 <code>i</code> 对中的 <strong>第一个</strong> 字符表示第 <code>i</code> 个环的 <strong>颜色</strong>（<code>'R'</code>、<code>'G'</code>、<code>'B'</code>）。</li>&#10;	<li>第 <code>i</code> 对中的 <strong>第二个</strong> 字符表示第 <code>i</code> 个环的 <strong>位置</strong>，也就是位于哪根杆上（<code>'0'</code> 到 <code>'9'</code>）。</li>&#10;</ul>&#10;&#10;<p>例如，<code>&quot;R3G2B1&quot;</code> 表示：共有 <code>n == 3</code> 个环，红色的环在编号为 3 的杆上，绿色的环在编号为 2 的杆上，蓝色的环在编号为 1 的杆上。</p>&#10;&#10;<p>找出所有集齐 <strong>全部三种颜色</strong> 环的杆，并返回这种杆的数量。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2100-2199/2103.Rings%20and%20Rods/images/ex1final.png" loading="lazy">&#10;<pre>&#10;<strong>输入：</strong>rings = &quot;B0B6G0R6R0R6G9&quot;&#10;<strong>输出：</strong>1&#10;<strong>解释：</strong>&#10;- 编号 0 的杆上有 3 个环，集齐全部颜色：红、绿、蓝。&#10;- 编号 6 的杆上有 3 个环，但只有红、蓝两种颜色。&#10;- 编号 9 的杆上只有 1 个绿色环。&#10;因此，集齐全部三种颜色环的杆的数目为 1 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2100-2199/2103.Rings%20and%20Rods/images/ex2final.png" loading="lazy">&#10;<pre>&#10;<strong>输入：</strong>rings = &quot;B0R0G0R9R0B0G0&quot;&#10;<strong>输出：</strong>1&#10;<strong>解释：</strong>&#10;- 编号 0 的杆上有 6 个环，集齐全部颜色：红、绿、蓝。&#10;- 编号 9 的杆上只有 1 个红色环。&#10;因此，集齐全部三种颜色环的杆的数目为 1 。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>rings = &quot;G4&quot;&#10;<strong>输出：</strong>0&#10;<strong>解释：</strong>&#10;只给了一个环，因此，不存在集齐全部三种颜色环的杆。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>rings.length == 2 * n</code></li>&#10;	<li><code>1 &lt;= n &lt;= 100</code></li>&#10;	<li>如 <code>i</code> 是 <strong>偶数</strong> ，则 <code>rings[i]</code> 的值可以取 <code>'R'</code>、<code>'G'</code> 或 <code>'B'</code>（下标从 <strong>0</strong> 开始计数）</li>&#10;	<li>如 <code>i</code> 是 <strong>奇数</strong> ，则 <code>rings[i]</code> 的值可以取 <code>'0'</code> 到 <code>'9'</code> 中的一个数字（下标从 <strong>0</strong> 开始计数）</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：位运算 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>每根杆只需知道红、绿、蓝是否都出现过。若对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>10</mn>
</math></span> 根杆各扫描整串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>r</mi>
  <mi>i</mi>
  <mi>n</mi>
  <mi>g</mi>
  <mi>s</mi>
</math></span> 再分别判断三种颜色，重复遍历过多，且字符串长度为偶数、颜色与杆号成对出现，适合一次扫描完成。</p>
<p>三种颜色是互不重叠的布尔标记，可用三位二进制分别表示。将 <code v-pre>'R','G','B'</code> 映射为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
  <mo>,</mo>
  <mn>2</mn>
  <mo>,</mo>
  <mn>4</mn>
</math></span>，对第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span> 根杆做按位或，则集齐三色当且仅当掩码为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>7</mn>
</math></span>。</p>
<p>为此用长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>10</mn>
</math></span> 的数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">mask</mtext>
</math></span> 按对读取 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>r</mi>
  <mi>i</mi>
  <mi>n</mi>
  <mi>g</mi>
  <mi>s</mi>
</math></span>，最后统计值为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>7</mn>
</math></span> 的杆数。</p>
</blockquote>
<p>我们可以用一个长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>10</mn>
</math></span> 的数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>k</mi>
</math></span> 来表示每根杆上的环的颜色情况，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>k</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
</math></span> 表示第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 根杆上的环的颜色情况，如果第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 根杆上有红色、绿色、蓝色的环，那么 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>k</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
</math></span> 的二进制表示为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>111</mn>
</math></span>，即 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>k</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo>=</mo>
  <mn>7</mn>
</math></span>。</p>
<p>我们遍历字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>r</mi>
  <mi>i</mi>
  <mi>n</mi>
  <mi>g</mi>
  <mi>s</mi>
</math></span>，对于每个颜色位置对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>c</mi>
  <mo>,</mo>
  <mi>j</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
</math></span> 表示环的颜色， <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span> 表示环所在的杆的编号，我们将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>k</mi>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
</math></span> 对应的二进制位进行置位，即 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>k</mi>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo>=</mo>
  <mi>d</mi>
  <mo stretchy="false">[</mo>
  <mi>c</mi>
  <mo stretchy="false">]</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
  <mo stretchy="false">[</mo>
  <mi>c</mi>
  <mo stretchy="false">]</mo>
</math></span> 表示颜色 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
</math></span> 对应的二进制位。</p>
<p>最后我们统计 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>k</mi>
</math></span> 中值为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>7</mn>
</math></span> 的元素的个数，即为集齐全部三种颜色环的杆的数目。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 表示字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>r</mi>
  <mi>i</mi>
  <mi>n</mi>
  <mi>g</mi>
  <mi>s</mi>
</math></span> 的长度，而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
</math></span> 表示字符集的大小。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func countPoints(rings string) (ans int) {</span></span>
<span class="line"><span>	d := ['Z']int{'R': 1, 'G': 2, 'B': 4}</span></span>
<span class="line"><span>	mask := [10]int{}</span></span>
<span class="line"><span>	for i, n := 0, len(rings); i &#x3C; n; i += 2 {</span></span>
<span class="line"><span>		c := rings[i]</span></span>
<span class="line"><span>		j := int(rings[i+1] - '0')</span></span>
<span class="line"><span>		mask[j] |= d[c]</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for _, x := range mask {</span></span>
<span class="line"><span>		if x == 7 {</span></span>
<span class="line"><span>			ans++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/rings-and-rods" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2100-2199/2103.Rings%20and%20Rods/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2133" tabindex="-1">2133. 检查是否每一行每一列都包含全部整数 <a class="header-anchor" href="#q-2133" aria-label="Permalink to &quot;2133. 检查是否每一行每一列都包含全部整数 {#q-2133}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、矩阵</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>对一个大小为 <code>n x n</code> 的矩阵而言，如果其每一行和每一列都包含从 <code>1</code> 到 <code>n</code> 的 <strong>全部</strong> 整数（含 <code>1</code> 和 <code>n</code>），则认为该矩阵是一个 <strong>有效</strong> 矩阵。</p>&#10;&#10;<p>给你一个大小为 <code>n x n</code> 的整数矩阵 <code>matrix</code> ，请你判断矩阵是否为一个有效矩阵：如果是，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2100-2199/2133.Check%20if%20Every%20Row%20and%20Column%20Contains%20All%20Numbers/images/example1drawio.png" loading="lazy"></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>matrix = [[1,2,3],[3,1,2],[2,3,1]]&#10;<strong>输出：</strong>true&#10;<strong>解释：</strong>在此例中，n = 3 ，每一行和每一列都包含数字 1、2、3 。&#10;因此，返回 true 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2100-2199/2133.Check%20if%20Every%20Row%20and%20Column%20Contains%20All%20Numbers/images/example2drawio.png" loading="lazy"></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>matrix = [[1,1,1],[1,2,3],[1,2,3]]&#10;<strong>输出：</strong>false&#10;<strong>解释：</strong>在此例中，n = 3 ，但第一行和第一列不包含数字 2 和 3 。&#10;因此，返回 false 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>n == matrix.length == matrix[i].length</code></li>&#10;	<li><code>1 &lt;= n &lt;= 100</code></li>&#10;	<li><code>1 &lt;= matrix[i][j] &lt;= n</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>矩阵应在每一行、每一列都恰好包含 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
  <mo>&#x2026;</mo>
  <mi>n</mi>
</math></span> 各一次。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>100</mn>
</math></span>，逐行逐列检查集合大小是否为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 即可，无需更重的结构。</p>
<p>行直接取 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">matrix</mtext>
</math></span>，列用转置；集合去重后长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 当且仅当该行（列）无重复，从而必是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
  <mo>&#x2026;</mo>
  <mi>n</mi>
</math></span> 的排列（题目保证元素在该范围内）。</p>
<p>对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="monospace">chain</mtext>
  <mo stretchy="false">(</mo>
  <mtext mathvariant="italic">matrix</mtext>
  <mo>,</mo>
  <mtext mathvariant="monospace">zip</mtext>
  <mo stretchy="false">(</mo>
  <mo>&#x2217;</mo>
  <mtext mathvariant="italic">matrix</mtext>
  <mo stretchy="false">)</mo>
  <mo stretchy="false">)</mo>
</math></span> 中每一序列验证即可。</p>
</blockquote>
<p>遍历矩阵的每一行和每一列，使用哈希表记录每个数字是否出现过，如果某一行或某一列中有数字重复出现，则返回 <code v-pre>false</code>，否则返回 <code v-pre>true</code>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>2</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为矩阵的大小。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func checkValid(matrix [][]int) bool {</span></span>
<span class="line"><span>	n := len(matrix)</span></span>
<span class="line"><span>	for _, row := range matrix {</span></span>
<span class="line"><span>		vis := make([]bool, n+1)</span></span>
<span class="line"><span>		for _, x := range row {</span></span>
<span class="line"><span>			if vis[x] {</span></span>
<span class="line"><span>				return false</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			vis[x] = true</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for j := 0; j &#x3C; n; j++ {</span></span>
<span class="line"><span>		vis := make([]bool, n+1)</span></span>
<span class="line"><span>		for i := 0; i &#x3C; n; i++ {</span></span>
<span class="line"><span>			if vis[matrix[i][j]] {</span></span>
<span class="line"><span>				return false</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			vis[matrix[i][j]] = true</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return true</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/check-if-every-row-and-column-contains-all-numbers" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2100-2199/2133.Check%20if%20Every%20Row%20and%20Column%20Contains%20All%20Numbers/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2150" tabindex="-1">2150. 找出数组中的所有孤独数字 <a class="header-anchor" href="#q-2150" aria-label="Permalink to &quot;2150. 找出数组中的所有孤独数字 {#q-2150}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个整数数组 <code>nums</code> 。如果数字 <code>x</code> 在数组中仅出现 <strong>一次</strong> ，且没有 <strong>相邻</strong> 数字（即，<code>x + 1</code> 和 <code>x - 1</code>）出现在数组中，则认为数字 <code>x</code> 是 <strong>孤独数字</strong> 。</p>&#10;&#10;<p>返回<em> </em><code>nums</code> 中的 <strong>所有</strong> 孤独数字。你可以按 <strong>任何顺序</strong> 返回答案。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><strong>输入：</strong>nums = [10,6,5,8]&#10;<strong>输出：</strong>[10,8]&#10;<strong>解释：</strong>&#10;- 10 是一个孤独数字，因为它只出现一次，并且 9 和 11 没有在 nums 中出现。&#10;- 8 是一个孤独数字，因为它只出现一次，并且 7 和 9 没有在 nums 中出现。&#10;- 5 不是一个孤独数字，因为 6 出现在 nums 中，反之亦然。&#10;因此，nums 中的孤独数字是 [10, 8] 。&#10;注意，也可以返回 [8, 10] 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><strong>输入：</strong>nums = [1,3,5,3]&#10;<strong>输出：</strong>[1,5]&#10;<strong>解释：</strong>&#10;- 1 是一个孤独数字，因为它只出现一次，并且 0 和 2 没有在 nums 中出现。&#10;- 5 是一个孤独数字，因为它只出现一次，并且 4 和 6 没有在 nums 中出现。&#10;- 3 不是一个孤独数字，因为它出现两次。&#10;因此，nums 中的孤独数字是 [1, 5] 。&#10;注意，也可以返回 [5, 1] 。</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>0 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>孤独数字出现恰好一次，且相邻整数都不在数组中。排序后看左右邻居需要处理重复与边界，哈希计数可一次完成三项条件。</p>
<p>先统计频次，再筛选 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
  <mo>=</mo>
  <mn>1</mn>
</math></span> 且 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>、 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>+</mo>
  <mn>1</mn>
</math></span> 均未出现的键。</p>
<p>时间和空间均为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</blockquote>
<p>我们用一个哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 记录每个数字出现的次数，然后遍历哈希表，对于每个数字及其出现次数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>,</mo>
  <mi>v</mi>
  <mo stretchy="false">)</mo>
</math></span>，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
  <mo>=</mo>
  <mn>1</mn>
</math></span> 且 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
  <mo stretchy="false">[</mo>
  <mi>x</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo stretchy="false">]</mo>
  <mo>=</mo>
  <mn>0</mn>
</math></span> 且 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
  <mo stretchy="false">[</mo>
  <mi>x</mi>
  <mo>+</mo>
  <mn>1</mn>
  <mo stretchy="false">]</mo>
  <mo>=</mo>
  <mn>0</mn>
</math></span>，则 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 是一个孤独数字，将其加入答案数组中。</p>
<p>遍历结束后，返回答案数组即可。</p>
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
</math></span> 为数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">nums</mtext>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func findLonely(nums []int) (ans []int) {</span></span>
<span class="line"><span>	cnt := map[int]int{}</span></span>
<span class="line"><span>	for _, x := range nums {</span></span>
<span class="line"><span>		cnt[x]++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for x, v := range cnt {</span></span>
<span class="line"><span>		if v == 1 &#x26;&#x26; cnt[x-1] == 0 &#x26;&#x26; cnt[x+1] == 0 {</span></span>
<span class="line"><span>			ans = append(ans, x)</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/find-all-lonely-numbers-in-the-array" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2100-2199/2150.Find%20All%20Lonely%20Numbers%20in%20the%20Array/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2154" tabindex="-1">2154. 将找到的值乘以 2 <a class="header-anchor" href="#q-2154" aria-label="Permalink to &quot;2154. 将找到的值乘以 2 {#q-2154}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、排序、模拟</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个整数数组 <code>nums</code> ，另给你一个整数 <code>original</code> ，这是需要在 <code>nums</code> 中搜索的第一个数字。</p>&#10;&#10;<p>接下来，你需要按下述步骤操作：</p>&#10;&#10;<ol>&#10;	<li>如果在 <code>nums</code> 中找到 <code>original</code> ，将 <code>original</code> <strong>乘以</strong> 2 ，得到新 <code>original</code>（即，令 <code>original = 2 * original</code>）。</li>&#10;	<li>否则，停止这一过程。</li>&#10;	<li>只要能在数组中找到新 <code>original</code> ，就对新 <code>original</code> 继续 <strong>重复</strong> 这一过程<strong>。</strong></li>&#10;</ol>&#10;&#10;<p>返回<em> </em><code>original</code> 的 <strong>最终</strong> 值。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [5,3,6,1,12], original = 3&#10;<strong>输出：</strong>24&#10;<strong>解释：</strong> &#10;- 3 能在 nums 中找到。3 * 2 = 6 。&#10;- 6 能在 nums 中找到。6 * 2 = 12 。&#10;- 12 能在 nums 中找到。12 * 2 = 24 。&#10;- 24 不能在 nums 中找到。因此，返回 24 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [2,7,9], original = 4&#10;<strong>输出：</strong>4&#10;<strong>解释：</strong>&#10;- 4 不能在 nums 中找到。因此，返回 4 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>&#10;	<li><code>1 &lt;= nums[i], original &lt;= 1000</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>只要 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">original</mtext>
</math></span> 仍在数组中就乘 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span>。数组长度与值域有限，乘二很快超出集合。线性查找每次 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，最坏乘若干次仍可接受，但哈希可把存在性降到均摊 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
<p>把 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">nums</mtext>
</math></span> 放入集合，循环左移 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">original</mtext>
</math></span> 直到不在集合中。</p>
<p>答案即最终的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">original</mtext>
</math></span>。</p>
</blockquote>
<p>我们用一个哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">s</mtext>
</math></span> 记录数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">nums</mtext>
</math></span> 中的所有数字。</p>
<p>接下来，我们从 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">original</mtext>
</math></span> 开始，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">original</mtext>
</math></span> 在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">s</mtext>
</math></span> 中，我们将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">original</mtext>
</math></span> 乘以 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span>，直到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">original</mtext>
</math></span> 不在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">s</mtext>
</math></span> 中，返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">original</mtext>
</math></span>。</p>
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
</math></span> 为数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">nums</mtext>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func findFinalValue(nums []int, original int) int {</span></span>
<span class="line"><span>	s := map[int]bool{}</span></span>
<span class="line"><span>	for _, x := range nums {</span></span>
<span class="line"><span>		s[x] = true</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for s[original] {</span></span>
<span class="line"><span>		original &#x3C;&#x3C;= 1</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return original</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/keep-multiplying-found-values-by-two" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2100-2199/2154.Keep%20Multiplying%20Found%20Values%20by%20Two/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2168" tabindex="-1">2168. 每个数字的频率都相同的不同子字符串的数量 🔒 <a class="header-anchor" href="#q-2168" aria-label="Permalink to &quot;2168. 每个数字的频率都相同的不同子字符串的数量 🔒 {#q-2168}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串、计数、哈希函数、滚动哈希</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre>给你一个由数字组成的字符串 <code>s</code>，返回<em> </em><code>s</code><em> </em>中 <strong>不同子字符串数量</strong>，其中的每一个数字出现的频率都相同<i>。</i>&#10;<p> </p>&#10;&#10;<p><strong>示例1:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> s = &quot;1212&quot;&#10;<strong>输出:</strong> 5&#10;<strong>解释:</strong> 符合要求的子串有 &quot;1&quot;, &quot;2&quot;, &quot;12&quot;, &quot;21&quot;, &quot;1212&quot;.&#10;要注意，尽管&quot;12&quot;在s中出现了两次，但在计数的时候只计算一次。&#10;</pre>&#10;&#10;<p><strong>示例 2:</strong></p>&#10;&#10;<pre>&#10;<strong>输入:</strong> s = &quot;12321&quot;&#10;<strong>输出:</strong> 9&#10;<strong>解释:</strong> 符合要求的子串有 &quot;1&quot;, &quot;2&quot;, &quot;3&quot;, &quot;12&quot;, &quot;23&quot;, &quot;32&quot;, &quot;21&quot;, &quot;123&quot;, &quot;321&quot;.&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>解释:</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 1000</code></li>&#10;	<li><code>s</code> 只包含阿拉伯数字.</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>统计有多少个不同子串，其出现过的数字频次都相等。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>1000</mn>
</math></span>，子串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>2</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span> 个，每个再扫一遍数字为三次方，偏慢。</p>
<p>十个数字的前缀计数可 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span> 得到任一区间的频次向量，再判断非零频次是否都相同。用集合去重子串本身。</p>
<p>枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo>,</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
</math></span>，前缀差检验通过则把 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo>:</mo>
  <mi>j</mi>
  <mo>+</mo>
  <mn>1</mn>
  <mo stretchy="false">]</mo>
</math></span> 加入集合。</p>
</blockquote>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func equalDigitFrequency(s string) int {</span></span>
<span class="line"><span>	n := len(s)</span></span>
<span class="line"><span>	presum := make([][]int, n+1)</span></span>
<span class="line"><span>	for i := range presum {</span></span>
<span class="line"><span>		presum[i] = make([]int, 10)</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for i, c := range s {</span></span>
<span class="line"><span>		presum[i+1][c-'0']++</span></span>
<span class="line"><span>		for j := 0; j &#x3C; 10; j++ {</span></span>
<span class="line"><span>			presum[i+1][j] += presum[i][j]</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	check := func(i, j int) bool {</span></span>
<span class="line"><span>		v := make(map[int]bool)</span></span>
<span class="line"><span>		for k := 0; k &#x3C; 10; k++ {</span></span>
<span class="line"><span>			cnt := presum[j+1][k] - presum[i][k]</span></span>
<span class="line"><span>			if cnt > 0 {</span></span>
<span class="line"><span>				v[cnt] = true</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			if len(v) > 1 {</span></span>
<span class="line"><span>				return false</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		return true</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	vis := make(map[string]bool)</span></span>
<span class="line"><span>	for i := 0; i &#x3C; n; i++ {</span></span>
<span class="line"><span>		for j := i; j &#x3C; n; j++ {</span></span>
<span class="line"><span>			if check(i, j) {</span></span>
<span class="line"><span>				vis[s[i:j+1]] = true</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return len(vis)</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/unique-substrings-with-equal-digit-frequency" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2100-2199/2168.Unique%20Substrings%20With%20Equal%20Digit%20Frequency/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2186" tabindex="-1">2186. 制造字母异位词的最小步骤数 II <a class="header-anchor" href="#q-2186" aria-label="Permalink to &quot;2186. 制造字母异位词的最小步骤数 II {#q-2186}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你两个字符串 <code>s</code> 和 <code>t</code> 。在一步操作中，你可以给 <code>s</code> 或者 <code>t</code> 追加 <strong>任一字符</strong> 。</p>&#10;&#10;<p>返回使 <code>s</code> 和 <code>t</code> 互为 <strong>字母异位词</strong> 所需的最少步骤数<em>。</em></p>&#10;&#10;<p><strong>字母异位词 </strong>指字母相同但是顺序不同（或者相同）的字符串。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><strong>输入：</strong>s = &quot;<em><strong>lee</strong>t</em>co<em><strong>de</strong></em>&quot;, t = &quot;co<em><strong>a</strong></em>t<em><strong>s</strong></em>&quot;&#10;<strong>输出：</strong>7&#10;<strong>解释：</strong>&#10;- 执行 2 步操作，将 &quot;as&quot; 追加到 s = &quot;leetcode&quot; 中，得到 s = &quot;leetcode<em><strong>as</strong></em>&quot; 。&#10;- 执行 5 步操作，将 &quot;leede&quot; 追加到 t = &quot;coats&quot; 中，得到 t = &quot;coats<em><strong>leede</strong></em>&quot; 。&#10;&quot;leetcodeas&quot; 和 &quot;coatsleede&quot; 互为字母异位词。&#10;总共用去 2 + 5 = 7 步。&#10;可以证明，无法用少于 7 步操作使这两个字符串互为字母异位词。</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><strong>输入：</strong>s = &quot;night&quot;, t = &quot;thing&quot;&#10;<strong>输出：</strong>0&#10;<strong>解释：</strong>给出的字符串已经互为字母异位词。因此，不需要任何进一步操作。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length, t.length &lt;= 2 * 10<sup>5</sup></code></li>&#10;	<li><code>s</code> 和 <code>t</code> 由小写英文字符组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>每一步可在任一串中插入一个字符，最少步数等于两串要变成同一多重集合所需补充的字符数，即各字母频次差的绝对值之和。</p>
<p>用 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的计数减去 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
</math></span> 的计数，对每个字母取绝对值后求和。</p>
<p>一次遍历即可。</p>
</blockquote>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func minSteps(s string, t string) int {</span></span>
<span class="line"><span>	cnt := make([]int, 26)</span></span>
<span class="line"><span>	for _, c := range s {</span></span>
<span class="line"><span>		cnt[c-'a']++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for _, c := range t {</span></span>
<span class="line"><span>		cnt[c-'a']--</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	ans := 0</span></span>
<span class="line"><span>	for _, v := range cnt {</span></span>
<span class="line"><span>		ans += abs(v)</span></span>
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
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/minimum-number-of-steps-to-make-two-strings-anagram-ii" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2100-2199/2186.Minimum%20Number%20of%20Steps%20to%20Make%20Two%20Strings%20Anagram%20II/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2190" tabindex="-1">2190. 数组中紧跟 key 之后出现最频繁的数字 <a class="header-anchor" href="#q-2190" aria-label="Permalink to &quot;2190. 数组中紧跟 key 之后出现最频繁的数字 {#q-2190}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> ，同时给你一个整数 <code>key</code> ，它在 <code>nums</code> 出现过。</p>&#10;&#10;<p><strong>统计 </strong>在 <code>nums</code> 数组中紧跟着 <code>key</code> 后面出现的不同整数 <code>target</code> 的出现次数。换言之，<code>target</code> 的出现次数为满足以下条件的 <code>i</code> 的数目：</p>&#10;&#10;<ul>&#10;	<li><code>0 &lt;= i &lt;= n - 2</code></li>&#10;	<li><code>nums[i] == key</code> 且</li>&#10;	<li><code>nums[i + 1] == target</code> 。</li>&#10;</ul>&#10;&#10;<p>请你返回出现 <strong>最多</strong> 次数的<em> </em><code>target</code> 。测试数据保证出现次数最多的 <code>target</code> 是唯一的。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [1,100,200,1,100], key = 1&#10;<b>输出：</b>100&#10;<b>解释：</b>对于 target = 100 ，在下标 1 和 4 处出现过 2 次，且都紧跟着 key 。&#10;没有其他整数在 key 后面紧跟着出现，所以我们返回 100 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [2,2,2,2,3], key = 2&#10;<b>输出：</b>2&#10;<b>解释：</b>对于 target = 2 ，在下标 1 ，2 和 3 处出现过 3 次，且都紧跟着 key 。&#10;对于 target = 3 ，在下标 4 出出现过 1 次，且紧跟着 key 。&#10;target = 2 是紧跟着 key 之后出现次数最多的数字，所以我们返回 2 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>2 &lt;= nums.length &lt;= 1000</code></li>&#10;	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>&#10;	<li>测试数据保证答案是唯一的。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：遍历计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>统计每个紧跟在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">key</mtext>
</math></span> 之后的值出现次数，返回最频繁者（保证唯一）。一次扫描相邻对即可。</p>
<p>对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">nums</mtext>
</math></span> 的相邻对，若左元等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">key</mtext>
</math></span> 则给右元计数，并维护当前最大值对应的答案。</p>
<p>哈希表大小不超过值域。</p>
</blockquote>
<p>我们用一个哈希表或数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 记录每个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">target</mtext>
</math></span> 出现的次数，用一个变量 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">mx</mtext>
</math></span> 维护 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">target</mtext>
</math></span> 出现的最大次数，初始时 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">mx</mtext>
  <mo>=</mo>
  <mn>0</mn>
</math></span>。</p>
<p>遍历数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">nums</mtext>
</math></span>，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">nums</mtext>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo>=</mo>
  <mtext mathvariant="italic">key</mtext>
</math></span>，则 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">nums</mtext>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo>+</mo>
  <mn>1</mn>
  <mo stretchy="false">]</mo>
</math></span> 出现的次数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
  <mo stretchy="false">[</mo>
  <mtext mathvariant="italic">nums</mtext>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo>+</mo>
  <mn>1</mn>
  <mo stretchy="false">]</mo>
  <mo stretchy="false">]</mo>
</math></span> 加一，如果此时 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">mx</mtext>
  <mo>&lt;</mo>
  <mtext mathvariant="italic">cnt</mtext>
  <mo stretchy="false">[</mo>
  <mtext mathvariant="italic">nums</mtext>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo>+</mo>
  <mn>1</mn>
  <mo stretchy="false">]</mo>
  <mo stretchy="false">]</mo>
</math></span>，则更新 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">mx</mtext>
  <mo>=</mo>
  <mtext mathvariant="italic">cnt</mtext>
  <mo stretchy="false">[</mo>
  <mtext mathvariant="italic">nums</mtext>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo>+</mo>
  <mn>1</mn>
  <mo stretchy="false">]</mo>
  <mo stretchy="false">]</mo>
</math></span>，并更新答案 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">ans</mtext>
  <mo>=</mo>
  <mtext mathvariant="italic">nums</mtext>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo>+</mo>
  <mn>1</mn>
  <mo stretchy="false">]</mo>
</math></span>。</p>
<p>遍历结束后，返回答案 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">ans</mtext>
</math></span>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>M</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>M</mi>
</math></span> 分别为数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">nums</mtext>
</math></span> 的长度和数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">nums</mtext>
</math></span> 中元素的最大值。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func mostFrequent(nums []int, key int) (ans int) {</span></span>
<span class="line"><span>	cnt := [1001]int{}</span></span>
<span class="line"><span>	mx := 0</span></span>
<span class="line"><span>	for i, x := range nums[1:] {</span></span>
<span class="line"><span>		if nums[i] == key {</span></span>
<span class="line"><span>			cnt[x]++</span></span>
<span class="line"><span>			if mx &#x3C; cnt[x] {</span></span>
<span class="line"><span>				mx = cnt[x]</span></span>
<span class="line"><span>				ans = x</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/most-frequent-number-following-key-in-an-array" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2100-2199/2190.Most%20Frequent%20Number%20Following%20Key%20In%20an%20Array/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2201" tabindex="-1">2201. 统计可以提取的工件 <a class="header-anchor" href="#q-2201" aria-label="Permalink to &quot;2201. 统计可以提取的工件 {#q-2201}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、模拟</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>存在一个 <code>n x n</code> 大小、下标从 <strong>0</strong> 开始的网格，网格中埋着一些工件。给你一个整数 <code>n</code> 和一个下标从 <strong>0</strong> 开始的二维整数数组 <code>artifacts</code> ，<code>artifacts</code> 描述了矩形工件的位置，其中 <code>artifacts[i] = [r1<sub>i</sub>, c1<sub>i</sub>, r2<sub>i</sub>, c2<sub>i</sub>]</code> 表示第 <code>i</code> 个工件在子网格中的填埋情况：</p>&#10;&#10;<ul>&#10;	<li><code>(r1<sub>i</sub>, c1<sub>i</sub>)</code> 是第 <code>i</code> 个工件 <strong>左上</strong> 单元格的坐标，且</li>&#10;	<li><code>(r2<sub>i</sub>, c2<sub>i</sub>)</code> 是第 <code>i</code> 个工件 <strong>右下</strong> 单元格的坐标。</li>&#10;</ul>&#10;&#10;<p>你将会挖掘网格中的一些单元格，并清除其中的填埋物。如果单元格中埋着工件的一部分，那么该工件这一部分将会裸露出来。如果一个工件的所有部分都都裸露出来，你就可以提取该工件。</p>&#10;&#10;<p>给你一个下标从 <strong>0</strong> 开始的二维整数数组 <code>dig</code> ，其中 <code>dig[i] = [r<sub>i</sub>, c<sub>i</sub>]</code> 表示你将会挖掘单元格 <code>(r<sub>i</sub>, c<sub>i</sub>)</code> ，返回你可以提取的工件数目。</p>&#10;&#10;<p>生成的测试用例满足：</p>&#10;&#10;<ul>&#10;	<li>不存在重叠的两个工件。</li>&#10;	<li>每个工件最多只覆盖 <code>4</code> 个单元格。</li>&#10;	<li><code>dig</code> 中的元素互不相同。</li>&#10;</ul>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2200-2299/2201.Count%20Artifacts%20That%20Can%20Be%20Extracted/images/untitled-diagram.jpg" loading="lazy">&#10;<pre><strong>输入：</strong>n = 2, artifacts = [[0,0,0,0],[0,1,1,1]], dig = [[0,0],[0,1]]&#10;<strong>输出：</strong>1&#10;<strong>解释：</strong> &#10;不同颜色表示不同的工件。挖掘的单元格用 'D' 在网格中进行标记。&#10;有 1 个工件可以提取，即红色工件。&#10;蓝色工件在单元格 (1,1) 的部分尚未裸露出来，所以无法提取该工件。&#10;因此，返回 1 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2200-2299/2201.Count%20Artifacts%20That%20Can%20Be%20Extracted/images/untitled-diagram-1.jpg" loading="lazy">&#10;<pre><strong>输入：</strong>n = 2, artifacts = [[0,0,0,0],[0,1,1,1]], dig = [[0,0],[0,1],[1,1]]&#10;<strong>输出：</strong>2&#10;<strong>解释：</strong>红色工件和蓝色工件的所有部分都裸露出来（用 'D' 标记），都可以提取。因此，返回 2 。 &#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= n &lt;= 1000</code></li>&#10;	<li><code>1 &lt;= artifacts.length, dig.length &lt;= min(n<sup>2</sup>, 10<sup>5</sup>)</code></li>&#10;	<li><code>artifacts[i].length == 4</code></li>&#10;	<li><code>dig[i].length == 2</code></li>&#10;	<li><code>0 &lt;= r1<sub>i</sub>, c1<sub>i</sub>, r2<sub>i</sub>, c2<sub>i</sub>, r<sub>i</sub>, c<sub>i</sub> &lt;= n - 1</code></li>&#10;	<li><code>r1<sub>i</sub> &lt;= r2<sub>i</sub></code></li>&#10;	<li><code>c1<sub>i</sub> &lt;= c2<sub>i</sub></code></li>&#10;	<li>不存在重叠的两个工件</li>&#10;	<li>每个工件 <strong>最多</strong> 只覆盖 <code>4</code> 个单元格</li>&#10;	<li><code>dig</code> 中的元素互不相同</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>一件文物可取出，当且仅当其矩形内每个格子都已被挖到。若对每次挖掘都去改写 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#xD7;</mo>
  <mi>n</mi>
</math></span> 网格，再对每件文物扫描其格子， <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <msup>
    <mn>10</mn>
    <mn>3</mn>
  </msup>
</math></span> 且挖掘次数可达 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>10</mn>
    <mn>5</mn>
  </msup>
</math></span>，网格本身可以承受，但文物至多占四个格子，不必真的铺开整张图。</p>
<p>挖掘位置互不相同，适合放入哈希集合 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>。对每件文物枚举其 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <msub>
    <mi>r</mi>
    <mn>1</mn>
  </msub>
  <mo>,</mo>
  <msub>
    <mi>r</mi>
    <mn>2</mn>
  </msub>
  <mo stretchy="false">]</mo>
  <mo>&#xD7;</mo>
  <mo stretchy="false">[</mo>
  <msub>
    <mi>c</mi>
    <mn>1</mn>
  </msub>
  <mo>,</mo>
  <msub>
    <mi>c</mi>
    <mn>2</mn>
  </msub>
  <mo stretchy="false">]</mo>
</math></span> 中的格子，全部落在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 中则答案加一。文物格子总数与挖掘次数同阶，时间 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>m</mi>
  <mo>+</mo>
  <mi>k</mi>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</blockquote>
<p>我们可以用哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 记录所有挖掘的单元格，然后遍历所有工件，判断工件的所有部分是否都在哈希表中，若是则可以提取该工件，答案加一。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>m</mi>
  <mo>+</mo>
  <mi>k</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>k</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span> 是工件的数量，而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 是挖掘的单元格的数量。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func digArtifacts(n int, artifacts [][]int, dig [][]int) (ans int) {</span></span>
<span class="line"><span>	s := map[int]bool{}</span></span>
<span class="line"><span>	for _, p := range dig {</span></span>
<span class="line"><span>		s[p[0]*n+p[1]] = true</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	check := func(a []int) int {</span></span>
<span class="line"><span>		x1, y1, x2, y2 := a[0], a[1], a[2], a[3]</span></span>
<span class="line"><span>		for x := x1; x &#x3C;= x2; x++ {</span></span>
<span class="line"><span>			for y := y1; y &#x3C;= y2; y++ {</span></span>
<span class="line"><span>				if !s[x*n+y] {</span></span>
<span class="line"><span>					return 0</span></span>
<span class="line"><span>				}</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		return 1</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for _, a := range artifacts {</span></span>
<span class="line"><span>		ans += check(a)</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/count-artifacts-that-can-be-extracted" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2200-2299/2201.Count%20Artifacts%20That%20Can%20Be%20Extracted/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2215" tabindex="-1">2215. 找出两数组的不同 <a class="header-anchor" href="#q-2215" aria-label="Permalink to &quot;2215. 找出两数组的不同 {#q-2215}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你两个下标从 <code>0</code> 开始的整数数组 <code>nums1</code> 和 <code>nums2</code> ，请你返回一个长度为 <code>2</code> 的列表 <code>answer</code> ，其中：</p>&#10;&#10;<ul>&#10;	<li><code>answer[0]</code> 是 <code>nums1</code> 中所有<strong> 不 </strong>存在于 <code>nums2</code> 中的 <strong>不同</strong> 整数组成的列表。</li>&#10;	<li><code>answer[1]</code> 是 <code>nums2</code> 中所有<strong> 不 </strong>存在于 <code>nums1</code> 中的 <strong>不同</strong> 整数组成的列表。</li>&#10;</ul>&#10;&#10;<p><strong>注意：</strong>列表中的整数可以按 <strong>任意</strong> 顺序返回。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums1 = [1,2,3], nums2 = [2,4,6]&#10;<strong>输出：</strong>[[1,3],[4,6]]&#10;<strong>解释：&#10;</strong>对于 nums1 ，nums1[1] = 2 出现在 nums2 中下标 0 处，然而 nums1[0] = 1 和 nums1[2] = 3 没有出现在 nums2 中。因此，answer[0] = [1,3]。&#10;对于 nums2 ，nums2[0] = 2 出现在 nums1 中下标 1 处，然而 nums2[1] = 4 和 nums2[2] = 6 没有出现在 nums1 中。因此，answer[1] = [4,6]。</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums1 = [1,2,3,3], nums2 = [1,1,2,2]&#10;<strong>输出：</strong>[[3],[]]&#10;<strong>解释：&#10;</strong>对于 nums1 ，nums1[2] 和 nums1[3] 没有出现在 nums2 中。由于 nums1[2] == nums1[3] ，二者的值只需要在 answer[0] 中出现一次，故 answer[0] = [3]。&#10;nums2 中的每个整数都在 nums1 中出现，因此，answer[1] = [] 。 &#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums1.length, nums2.length &lt;= 1000</code></li>&#10;	<li><code>-1000 &lt;= nums1[i], nums2[i] &lt;= 1000</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>要分别给出只在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mn>1</mn>
</math></span> 中出现、以及只在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mn>2</mn>
</math></span> 中出现的不同元素。若对每个值都去另一数组线性查找， <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <msup>
    <mn>10</mn>
    <mn>3</mn>
  </msup>
</math></span> 可以过，但重复元素会被反复判断。</p>
<p>先把两个数组转成集合，去重后做差： <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msub>
    <mi>s</mi>
    <mn>1</mn>
  </msub>
  <mo>&#x2216;</mo>
  <msub>
    <mi>s</mi>
    <mn>2</mn>
  </msub>
</math></span> 与 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msub>
    <mi>s</mi>
    <mn>2</mn>
  </msub>
  <mo>&#x2216;</mo>
  <msub>
    <mi>s</mi>
    <mn>1</mn>
  </msub>
</math></span>。哈希集合上的成员判断是期望常数时间，一次遍历即可。</p>
</blockquote>
<p>我们定义两个哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mn>1</mn>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mn>2</mn>
</math></span> 分别存储数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mn>1</mn>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mn>2</mn>
</math></span> 中的元素。然后遍历 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mn>1</mn>
</math></span> 中的每个元素，如果该元素不在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mn>2</mn>
</math></span> 中，那么将其加入到答案的第一个列表中。同理，遍历 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mn>2</mn>
</math></span> 中的每个元素，如果该元素不在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mn>1</mn>
</math></span> 中，那么将其加入到答案的第二个列表中。</p>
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
</math></span> 是数组的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func findDifference(nums1 []int, nums2 []int) [][]int {</span></span>
<span class="line"><span>	s1, s2 := make(map[int]bool), make(map[int]bool)</span></span>
<span class="line"><span>	for _, v := range nums1 {</span></span>
<span class="line"><span>		s1[v] = true</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for _, v := range nums2 {</span></span>
<span class="line"><span>		s2[v] = true</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	ans := make([][]int, 2)</span></span>
<span class="line"><span>	for v := range s1 {</span></span>
<span class="line"><span>		if !s2[v] {</span></span>
<span class="line"><span>			ans[0] = append(ans[0], v)</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for v := range s2 {</span></span>
<span class="line"><span>		if !s1[v] {</span></span>
<span class="line"><span>			ans[1] = append(ans[1], v)</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/find-the-difference-of-two-arrays" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2200-2299/2215.Find%20the%20Difference%20of%20Two%20Arrays/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2225" tabindex="-1">2225. 找出输掉零场或一场比赛的玩家 <a class="header-anchor" href="#q-2225" aria-label="Permalink to &quot;2225. 找出输掉零场或一场比赛的玩家 {#q-2225}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、计数、排序</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个整数数组 <code>matches</code> 其中 <code>matches[i] = [winner<sub>i</sub>, loser<sub>i</sub>]</code> 表示在一场比赛中 <code>winner<sub>i</sub></code> 击败了 <code>loser<sub>i</sub></code> 。</p>&#10;&#10;<p>返回一个长度为 2 的列表<em> </em><code>answer</code> ：</p>&#10;&#10;<ul>&#10;	<li><code>answer[0]</code> 是所有 <strong>没有</strong> 输掉任何比赛的玩家列表。</li>&#10;	<li><code>answer[1]</code> 是所有恰好输掉 <strong>一场</strong> 比赛的玩家列表。</li>&#10;</ul>&#10;&#10;<p>两个列表中的值都应该按 <strong>递增</strong> 顺序返回。</p>&#10;&#10;<p><strong>注意：</strong></p>&#10;&#10;<ul>&#10;	<li>只考虑那些参与 <strong>至少一场</strong> 比赛的玩家。</li>&#10;	<li>生成的测试用例保证 <strong>不存在</strong> 两场比赛结果 <strong>相同</strong> 。</li>&#10;</ul>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>matches = [[1,3],[2,3],[3,6],[5,6],[5,7],[4,5],[4,8],[4,9],[10,4],[10,9]]&#10;<strong>输出：</strong>[[1,2,10],[4,5,7,8]]&#10;<strong>解释：</strong>&#10;玩家 1、2 和 10 都没有输掉任何比赛。&#10;玩家 4、5、7 和 8 每个都输掉一场比赛。&#10;玩家 3、6 和 9 每个都输掉两场比赛。&#10;因此，answer[0] = [1,2,10] 和 answer[1] = [4,5,7,8] 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>matches = [[2,3],[1,3],[5,4],[6,4]]&#10;<strong>输出：</strong>[[1,2,5,6],[]]&#10;<strong>解释：</strong>&#10;玩家 1、2、5 和 6 都没有输掉任何比赛。&#10;玩家 3 和 4 每个都输掉两场比赛。&#10;因此，answer[0] = [1,2,5,6] 和 answer[1] = [] 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= matches.length &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>matches[i].length == 2</code></li>&#10;	<li><code>1 &lt;= winner<sub>i</sub>, loser<sub>i</sub> &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>winner<sub>i</sub> != loser<sub>i</sub></code></li>&#10;	<li>所有 <code>matches[i]</code> <strong>互不相同</strong></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 + 排序 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>要列出从未输过、以及恰好输过一场的选手，并各自升序。比赛场次达 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>10</mn>
    <mn>5</mn>
  </msup>
</math></span>，选手编号也达 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>10</mn>
    <mn>5</mn>
  </msup>
</math></span>，不宜开稠密数组再扫完全部编号。只关心出现过的人，输场次数是唯一需要累计的量。</p>
<p>哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 记下每人的败场：胜者若尚未出现则置 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>，败者加一。再按编号排序后，把败场为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span> 或 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 的人分别放入两个列表。排序决定时间 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mi>log</mi>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</blockquote>
<p>我们用一个哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 记录每个玩家输掉的比赛场次。</p>
<p>然后遍历哈希表，将输掉 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span> 场比赛的玩家放入 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">ans</mtext>
  <mo stretchy="false">[</mo>
  <mn>0</mn>
  <mo stretchy="false">]</mo>
</math></span>，将输掉 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 场比赛的玩家放入 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">ans</mtext>
  <mo stretchy="false">[</mo>
  <mn>1</mn>
  <mo stretchy="false">]</mo>
</math></span>。</p>
<p>最后将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">ans</mtext>
  <mo stretchy="false">[</mo>
  <mn>0</mn>
  <mo stretchy="false">]</mo>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">ans</mtext>
  <mo stretchy="false">[</mo>
  <mn>1</mn>
  <mo stretchy="false">]</mo>
</math></span> 按照升序排序，返回结果。</p>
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
</math></span> 为比赛场次数。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func findWinners(matches [][]int) [][]int {</span></span>
<span class="line"><span>	cnt := map[int]int{}</span></span>
<span class="line"><span>	for _, e := range matches {</span></span>
<span class="line"><span>		if _, ok := cnt[e[0]]; !ok {</span></span>
<span class="line"><span>			cnt[e[0]] = 0</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		cnt[e[1]]++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	ans := make([][]int, 2)</span></span>
<span class="line"><span>	for x, v := range cnt {</span></span>
<span class="line"><span>		if v &#x3C; 2 {</span></span>
<span class="line"><span>			ans[v] = append(ans[v], x)</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	sort.Ints(ans[0])</span></span>
<span class="line"><span>	sort.Ints(ans[1])</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/find-players-with-zero-or-one-losses" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2200-2299/2225.Find%20Players%20With%20Zero%20or%20One%20Losses/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details></div>`},null,-1)])])}const g=s(o,[["render",p]]);export{d as __pageData,g as default};
