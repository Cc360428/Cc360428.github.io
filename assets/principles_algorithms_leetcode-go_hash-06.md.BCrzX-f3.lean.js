import{_ as s,o as a,c as t,a as e}from"./chunks/framework.DCmveqyh.js";const d=JSON.parse('{"title":"LeetCode Go · 哈希表（6）","description":"哈希表分类，第 2711–3138 题，共 30 题，含题目、可折叠解法与 Go 实现。","frontmatter":{"title":"LeetCode Go · 哈希表（6）","description":"哈希表分类，第 2711–3138 题，共 30 题，含题目、可折叠解法与 Go 实现。","showdocs":{"topics":[{"id":"leetcode","title":"LeetCode","link":"/topics/leetcode/"}],"kind":"实践案例","scope":"general","audience":"general","group":"原理与设计","summary":"哈希表分类，第 2711–3138 题，共 30 题，含题目、可折叠解法与 Go 实现。","status":"active","related":[{"title":"LeetCode Go · 哈希表（4）","link":"/principles/algorithms/leetcode-go/hash-04","kind":"实践案例","scope":"general","audience":"general"},{"title":"LeetCode Go · 哈希表（8）","link":"/principles/algorithms/leetcode-go/hash-08","kind":"实践案例","scope":"general","audience":"general"},{"title":"LeetCode Go · 哈希表（3）","link":"/principles/algorithms/leetcode-go/hash-03","kind":"实践案例","scope":"general","audience":"general"}],"prev":{"text":"LeetCode Go · 哈希表（5）","link":"/principles/algorithms/leetcode-go/hash-05"},"next":{"text":"LeetCode Go · 哈希表（7）","link":"/principles/algorithms/leetcode-go/hash-07"}},"layout":"ReadingPage","navbar":false,"sidebar":false,"aside":false,"prev":{"text":"LeetCode Go · 哈希表（5）","link":"/principles/algorithms/leetcode-go/hash-05"},"next":{"text":"LeetCode Go · 哈希表（7）","link":"/principles/algorithms/leetcode-go/hash-07"}},"headers":[],"relativePath":"principles/algorithms/leetcode-go/hash-06.md","filePath":"principles/algorithms/leetcode-go/hash-06.md"}'),m={name:"principles/algorithms/leetcode-go/hash-06.md"};function o(p,n,l,i,c,h){return a(),t("div",null,[...n[0]||(n[0]=[e("div",{innerHTML:`<div class="leetcode-reading"><h1 id="leetcode-go-·-哈希表-6" tabindex="-1">LeetCode Go · 哈希表（6） <a class="header-anchor" href="#leetcode-go-·-哈希表-6" aria-label="Permalink to &quot;LeetCode Go · 哈希表（6）&quot;">&ZeroWidthSpace;</a></h1>
<p><a href="/principles/algorithms/leetcode-go/index">返回题库与筛选</a> · <a href="/principles/algorithms/leetcode-go/coverage">收录范围与使用说明</a></p>
<details class="leetcode-attribution"><summary>来源与许可</summary><p>题目版权归 LeetCode；题解来自 <a href="https://github.com/doocs/leetcode" target="_blank" rel="noopener noreferrer">Doocs/leetcode</a>，按 <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> 共享。补充 Go 代码来自<a href="https://github.com/EndlessCheng/codeforces-go/tree/e0fea933e2d713fd302622d2bb82a60f959a198e" target="_blank" rel="noopener noreferrer">灵茶山艾府</a>、<a href="https://github.com/halfrost/LeetCode-Go/tree/1dde49c8ab37a08f21a4fb249d7bd90af4a9c58e" target="_blank" rel="noopener noreferrer">halfrost</a>，保留 MIT 许可及逐题署名。本站提取 Go、调整分类及折叠排版；标注“本站整理”的 Go 解法依据题意与参考思路补写，按 CC BY-SA 4.0 共享。收录日期：2026-10-31；主题源版本：<a href="https://github.com/doocs/leetcode/tree/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011" target="_blank" rel="noopener noreferrer">91ef8c241a5e</a>。</p></details>
<p class="leetcode-reading-hint">本卷 30 题 · 点击题目展开，先独立思考，再查看解法。</p><details class="leetcode-question" name="leetcode-questions" open>
<summary class="leetcode-question-heading"><h2 id="q-2711" tabindex="-1">2711. 对角线上不同值的数量差 <a class="header-anchor" href="#q-2711" aria-label="Permalink to &quot;2711. 对角线上不同值的数量差 {#q-2711}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、矩阵</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个下标从 <code>0</code> 开始、大小为 <code>m x n</code> 的二维矩阵 <code>grid</code> ，请你求解大小同样为 <code>m x n</code> 的答案矩阵 <code>answer</code> 。</p>&#10;&#10;<p>矩阵 <code>answer</code> 中每个单元格 <code>(r, c)</code> 的值可以按下述方式进行计算：</p>&#10;&#10;<ul>&#10;	<li>令 <code>topLeft[r][c]</code> 为矩阵 <code>grid</code> 中单元格 <code>(r, c)</code> 左上角对角线上 <strong>不同值</strong> 的数量。</li>&#10;	<li>令 <code>bottomRight[r][c]</code> 为矩阵 <code>grid</code> 中单元格 <code>(r, c)</code> 右下角对角线上 <strong>不同值</strong> 的数量。</li>&#10;</ul>&#10;&#10;<p>然后 <code>answer[r][c] = |topLeft[r][c] - bottomRight[r][c]|</code> 。</p>&#10;&#10;<p>返回矩阵 <code>answer</code> 。</p>&#10;&#10;<p><strong>矩阵对角线</strong> 是从最顶行或最左列的某个单元格开始，向右下方向走到矩阵末尾的对角线。</p>&#10;&#10;<p>如果单元格 <code>(r1, c1)</code> 和单元格 <code>(r, c) </code>属于同一条对角线且 <code>r1 &lt; r</code> ，则单元格 <code>(r1, c1)</code> 属于单元格 <code>(r, c)</code> 的左上对角线。类似地，可以定义右下对角线。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2700-2799/2711.Difference%20of%20Number%20of%20Distinct%20Values%20on%20Diagonals/images/ex2.png" loading="lazy">&#10;<pre>&#10;<strong>输入：</strong>grid = [[1,2,3],[3,1,5],[3,2,1]]&#10;<strong>输出：</strong>[[1,1,0],[1,0,1],[0,1,1]]&#10;<strong>解释：</strong>第 1 个图表示最初的矩阵 grid 。 &#10;第 2 个图表示对单元格 (0,0) 计算，其中蓝色单元格是位于右下对角线的单元格。&#10;第 3 个图表示对单元格 (1,2) 计算，其中红色单元格是位于左上对角线的单元格。&#10;第 4 个图表示对单元格 (1,1) 计算，其中蓝色单元格是位于右下对角线的单元格，红色单元格是位于左上对角线的单元格。&#10;- 单元格 (0,0) 的右下对角线包含 [1,1] ，而左上对角线包含 [] 。对应答案是 |1 - 0| = 1 。&#10;- 单元格 (1,2) 的右下对角线包含 [] ，而左上对角线包含 [2] 。对应答案是 |0 - 1| = 1 。&#10;- 单元格 (1,1) 的右下对角线包含 [1] ，而左上对角线包含 [1] 。对应答案是 |1 - 1| = 0 。&#10;其他单元格的对应答案也可以按照这样的流程进行计算。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>grid = [[1]]&#10;<strong>输出：</strong>[[0]]&#10;<strong>解释：</strong>- 单元格 (0,0) 的右下对角线包含 [] ，左上对角线包含 [] 。对应答案是 |0 - 0| = 0 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>m == grid.length</code></li>&#10;	<li><code>n == grid[i].length</code></li>&#10;	<li><code>1 &lt;= m, n, grid[i][j] &lt;= 50</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>每个格子的答案是左上对角与右下对角上不同值个数之差的绝对值。矩阵边长不超过 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>50</mn>
</math></span>，对每个格子沿两条对角扫描并入集合，总代价为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>m</mi>
  <mi>n</mi>
  <mo data-mjx-texclass="OP" movablelimits="true">min</mo>
  <mo stretchy="false">(</mo>
  <mi>m</mi>
  <mo>,</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
  <mo stretchy="false">)</mo>
</math></span>，可以接受。</p>
<p>不必预处理整条对角：以 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>i</mi>
  <mo>,</mo>
  <mi>j</mi>
  <mo stretchy="false">)</mo>
</math></span> 为起点分别向左上、右下走，用集合去重后取模长之差即可。</p>
</blockquote>
<p>我们可以按照题目描述的流程模拟，计算出每个单元格的左上角对角线上不同值的数量 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
  <mi>l</mi>
</math></span> 和右下角对角线上不同值的数量 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>b</mi>
  <mi>r</mi>
</math></span>，然后计算它们的差值 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi>t</mi>
  <mi>l</mi>
  <mo>&#x2212;</mo>
  <mi>b</mi>
  <mi>r</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
</math></span>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>m</mi>
  <mo>&#xD7;</mo>
  <mi>n</mi>
  <mo>&#xD7;</mo>
  <mo data-mjx-texclass="OP" movablelimits="true">min</mo>
  <mo stretchy="false">(</mo>
  <mi>m</mi>
  <mo>,</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>m</mi>
  <mo>&#xD7;</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。</p>
<p><strong>本站例解</strong>　取矩阵 <code v-pre>[[1,2,3,4],[5,7,8,9],[2,3,7,4]]</code>，下标从零算起。<code v-pre>(1,1)</code> 左上只有 <code v-pre>1</code>，右下只有 <code v-pre>7</code>，不含当前位置，两侧各一种，结果为 <code v-pre>0</code>。<code v-pre>(0,0)</code> 右下的两个 <code v-pre>7</code> 只算一种，结果为 <code v-pre>1</code>。右上角 <code v-pre>(0,3)</code> 两侧都为空，结果为 <code v-pre>0</code>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func differenceOfDistinctValues(grid [][]int) [][]int {</span></span>
<span class="line"><span>	m, n := len(grid), len(grid[0])</span></span>
<span class="line"><span>	ans := make([][]int, m)</span></span>
<span class="line"><span>	for i := range grid {</span></span>
<span class="line"><span>		ans[i] = make([]int, n)</span></span>
<span class="line"><span>		for j := range grid[i] {</span></span>
<span class="line"><span>			x, y := i, j</span></span>
<span class="line"><span>			s := map[int]bool{}</span></span>
<span class="line"><span>			for x > 0 &#x26;&#x26; y > 0 {</span></span>
<span class="line"><span>				x, y = x-1, y-1</span></span>
<span class="line"><span>				s[grid[x][y]] = true</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			tl := len(s)</span></span>
<span class="line"><span>			x, y = i, j</span></span>
<span class="line"><span>			s = map[int]bool{}</span></span>
<span class="line"><span>			for x+1 &#x3C; m &#x26;&#x26; y+1 &#x3C; n {</span></span>
<span class="line"><span>				x, y = x+1, y+1</span></span>
<span class="line"><span>				s[grid[x][y]] = true</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			br := len(s)</span></span>
<span class="line"><span>			ans[i][j] = abs(tl - br)</span></span>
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
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/difference-of-number-of-distinct-values-on-diagonals" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2700-2799/2711.Difference%20of%20Number%20of%20Distinct%20Values%20on%20Diagonals/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2716" tabindex="-1">2716. 最小化字符串长度 <a class="header-anchor" href="#q-2716" aria-label="Permalink to &quot;2716. 最小化字符串长度 {#q-2716}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个下标从 <strong>0</strong> 开始的字符串 <code>s</code> ，重复执行下述操作 <strong>任意</strong> 次：</p>&#10;&#10;<ul>&#10;	<li>在字符串中选出一个下标 <code>i</code> ，并使 <code>c</code> 为字符串下标 <code>i</code> 处的字符。并在 <code>i</code> <strong>左侧</strong>（如果有）和 <strong>右侧</strong>（如果有）各 <strong>删除 </strong>一个距离 <code>i</code> <strong>最近</strong> 的字符 <code>c</code> 。</li>&#10;</ul>&#10;&#10;<p>请你通过执行上述操作任意次，使 <code>s</code> 的长度 <strong>最小化</strong> 。</p>&#10;&#10;<p>返回一个表示 <strong>最小化</strong> 字符串的长度的整数。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;aaabc&quot;&#10;<strong>输出：</strong>3&#10;<strong>解释：</strong>在这个示例中，s 等于 &quot;aaabc&quot; 。我们可以选择位于下标 1 处的字符 'a' 开始。接着删除下标 1 左侧最近的那个 'a'（位于下标 0）以及下标 1 右侧最近的那个 'a'（位于下标 2）。执行操作后，字符串变为 &quot;abc&quot; 。继续对字符串执行任何操作都不会改变其长度。因此，最小化字符串的长度是 3 。</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;cbbd&quot;&#10;<strong>输出：</strong>3&#10;<strong>解释：</strong>我们可以选择位于下标 1 处的字符 'b' 开始。下标 1 左侧不存在字符 'b' ，但右侧存在一个字符 'b'（位于下标 2），所以会删除位于下标 2 的字符 'b' 。执行操作后，字符串变为 &quot;cbd&quot; 。继续对字符串执行任何操作都不会改变其长度。因此，最小化字符串的长度是 3 。</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>s = &quot;dddaaa&quot;&#10;<strong>输出：</strong>2&#10;<strong>解释：</strong>我们可以选择位于下标 1 处的字符 'd' 开始。接着删除下标 1 左侧最近的那个 'd'（位于下标 0）以及下标 1 右侧最近的那个 'd'（位于下标 2）。执行操作后，字符串变为 &quot;daaa&quot; 。继续对新字符串执行操作，可以选择位于下标 2 的字符 'a' 。接着删除下标 2 左侧最近的那个 'a'（位于下标 1）以及下标 2 右侧最近的那个 'a'（位于下标 3）。执行操作后，字符串变为 &quot;da&quot; 。继续对字符串执行任何操作都不会改变其长度。因此，最小化字符串的长度是 2 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 100</code></li>&#10;	<li><code>s</code> 仅由小写英文字母组成</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>操作是删掉某字符两侧与之相同的出现，最终长度等于无法再删时剩下的字符数。模拟删除需要反复扫描，而一次操作并不会消灭某种字符的全部出现。</p>
<p>每种字符无论出现多少次，最终恰好留下一个。因此答案就是不同字符的个数，对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 建集合取大小即可。</p>
</blockquote>
<p>题目实际上可以转化为求字符串中不同字符的个数，因此，我们只需要统计字符串中不同字符的个数即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 是字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">s</mtext>
</math></span> 的长度。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi mathvariant="normal">&#x3A3;</mi>
</math></span> 是字符集，这里是小写英文字母，因此 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo>=</mo>
  <mn>26</mn>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func minimizedStringLength(s string) int {</span></span>
<span class="line"><span>	ss := map[rune]struct{}{}</span></span>
<span class="line"><span>	for _, c := range s {</span></span>
<span class="line"><span>		ss[c] = struct{}{}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return len(ss)</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/minimize-string-length" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2700-2799/2716.Minimize%20String%20Length/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2718" tabindex="-1">2718. 查询后矩阵的和 <a class="header-anchor" href="#q-2718" aria-label="Permalink to &quot;2718. 查询后矩阵的和 {#q-2718}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个整数 <code>n</code> 和一个下标从 <strong>0</strong> 开始的 <strong>二维数组</strong> <code>queries</code> ，其中 <code>queries[i] = [type<sub>i</sub>, index<sub>i</sub>, val<sub>i</sub>]</code> 。</p>&#10;&#10;<p>一开始，给你一个下标从 <strong>0</strong> 开始的 <code>n x n</code> 矩阵，所有元素均为 <code>0</code> 。每一个查询，你需要执行以下操作之一：</p>&#10;&#10;<ul>&#10;	<li>如果 <code>type<sub>i</sub> == 0</code> ，将第 <code>index<sub>i</sub></code> 行的元素全部修改为 <code>val<sub>i</sub></code> ，覆盖任何之前的值。</li>&#10;	<li>如果 <code>type<sub>i</sub> == 1</code> ，将第 <code>index<sub>i</sub></code> 列的元素全部修改为 <code>val<sub>i</sub></code> ，覆盖任何之前的值。</li>&#10;</ul>&#10;&#10;<p>请你执行完所有查询以后，返回矩阵中所有整数的和。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2700-2799/2718.Sum%20of%20Matrix%20After%20Queries/images/exm1.png" loading="lazy"></p>&#10;&#10;<pre><b>输入：</b>n = 3, queries = [[0,0,1],[1,2,2],[0,2,3],[1,0,4]]&#10;<b>输出：</b>23&#10;<b>解释：</b>上图展示了每个查询以后矩阵的值。所有操作执行完以后，矩阵元素之和为 23 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2700-2799/2718.Sum%20of%20Matrix%20After%20Queries/images/exm2.png" loading="lazy"></p>&#10;&#10;<pre><b>输入：</b>n = 3, queries = [[0,0,4],[0,1,2],[1,0,1],[0,2,3],[1,2,1]]&#10;<b>输出：</b>17&#10;<b>解释：</b>上图展示了每一个查询操作之后的矩阵。所有操作执行完以后，矩阵元素之和为 17 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>&#10;	<li><code>1 &lt;= queries.length &lt;= 5 * 10<sup>4</sup></code></li>&#10;	<li><code>queries[i].length == 3</code></li>&#10;	<li><code>0 &lt;= type<sub>i</sub> &lt;= 1</code></li>&#10;	<li><code>0 &lt;= index<sub>i</sub> &lt; n</code></li>&#10;	<li><code>0 &lt;= val<sub>i</sub> &lt;= 10<sup>5</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#xD7;</mo>
  <mi>n</mi>
</math></span> 矩阵依次执行行、列赋值，求最终元素和。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 可达 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>10</mn>
    <mn>4</mn>
  </msup>
</math></span>，物化矩阵不可行；同一行或列只保留最后一次赋值。</p>
<p>倒序扫描查询：首次遇到的行（列）才真正生效，它覆盖的格子数是尚未被列（行）占用的剩余宽度。用两个集合记下已生效的行、列，把 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
</math></span> 乘上剩余格数累加。</p>
</blockquote>
<p>由于每一行、每一列的值取决于最后一次的修改，因此，我们不妨倒序遍历所有的查询，使用哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>r</mi>
  <mi>o</mi>
  <mi>w</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>o</mi>
  <mi>l</mi>
</math></span> 记录有哪些行和列被修改过。</p>
<p>对于每一次查询 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>t</mi>
  <mo>,</mo>
  <mi>i</mi>
  <mo>,</mo>
  <mi>v</mi>
  <mo stretchy="false">)</mo>
</math></span>：</p>
<ul>
<li>如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
  <mo>=</mo>
  <mn>0</mn>
</math></span>，那么我们判断第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 行是否被修改过，如果没有，那么我们将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
  <mo>&#xD7;</mo>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi>c</mi>
  <mi>o</mi>
  <mi>l</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo stretchy="false">)</mo>
</math></span> 累加到答案中，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi>c</mi>
  <mi>o</mi>
  <mi>l</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
</math></span> 表示 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>o</mi>
  <mi>l</mi>
</math></span> 的大小，然后将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 加入 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>r</mi>
  <mi>o</mi>
  <mi>w</mi>
</math></span> 中；</li>
<li>如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
  <mo>=</mo>
  <mn>1</mn>
</math></span>，那么我们判断第 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 列是否被修改过，如果没有，那么我们将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
  <mo>&#xD7;</mo>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi>r</mi>
  <mi>o</mi>
  <mi>w</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo stretchy="false">)</mo>
</math></span> 累加到答案中，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi>r</mi>
  <mi>o</mi>
  <mi>w</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
</math></span> 表示 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>r</mi>
  <mi>o</mi>
  <mi>w</mi>
</math></span> 的大小，然后将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 加入 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>o</mi>
  <mi>l</mi>
</math></span> 中。</li>
</ul>
<p>最后返回答案。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>m</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span> 表示查询的次数。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func matrixSumQueries(n int, queries [][]int) (ans int64) {</span></span>
<span class="line"><span>	row, col := map[int]bool{}, map[int]bool{}</span></span>
<span class="line"><span>	m := len(queries)</span></span>
<span class="line"><span>	for k := m - 1; k >= 0; k-- {</span></span>
<span class="line"><span>		t, i, v := queries[k][0], queries[k][1], queries[k][2]</span></span>
<span class="line"><span>		if t == 0 {</span></span>
<span class="line"><span>			if !row[i] {</span></span>
<span class="line"><span>				ans += int64(v * (n - len(col)))</span></span>
<span class="line"><span>				row[i] = true</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		} else {</span></span>
<span class="line"><span>			if !col[i] {</span></span>
<span class="line"><span>				ans += int64(v * (n - len(row)))</span></span>
<span class="line"><span>				col[i] = true</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/sum-of-matrix-after-queries" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2700-2799/2718.Sum%20of%20Matrix%20After%20Queries/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2744" tabindex="-1">2744. 最大字符串配对数目 <a class="header-anchor" href="#q-2744" aria-label="Permalink to &quot;2744. 最大字符串配对数目 {#q-2744}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、字符串、模拟</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个下标从 <strong>0</strong> 开始的数组 <code>words</code> ，数组中包含 <strong>互不相同</strong> 的字符串。</p>&#10;&#10;<p>如果字符串 <code>words[i]</code> 与字符串 <code>words[j]</code> 满足以下条件，我们称它们可以匹配：</p>&#10;&#10;<ul>&#10;	<li>字符串 <code>words[i]</code> 等于 <code>words[j]</code> 的反转字符串。</li>&#10;	<li><code>0 &lt;= i &lt; j &lt; words.length</code></li>&#10;</ul>&#10;&#10;<p>请你返回数组 <code>words</code> 中的 <strong>最大</strong> 匹配数目。</p>&#10;&#10;<p>注意，每个字符串最多匹配一次。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>words = [&quot;cd&quot;,&quot;ac&quot;,&quot;dc&quot;,&quot;ca&quot;,&quot;zz&quot;]&#10;<b>输出：</b>2&#10;<strong>解释：</strong>在此示例中，我们可以通过以下方式匹配 2 对字符串：&#10;- 我们将第 0 个字符串与第 2 个字符串匹配，因为 word[0] 的反转字符串是 &quot;dc&quot; 并且等于 words[2]。&#10;- 我们将第 1 个字符串与第 3 个字符串匹配，因为 word[1] 的反转字符串是 &quot;ca&quot; 并且等于 words[3]。&#10;可以证明最多匹配数目是 2 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>words = [&quot;ab&quot;,&quot;ba&quot;,&quot;cc&quot;]&#10;<b>输出：</b>1&#10;<b>解释：</b>在此示例中，我们可以通过以下方式匹配 1 对字符串：&#10;- 我们将第 0 个字符串与第 1 个字符串匹配，因为 words[1] 的反转字符串 &quot;ab&quot; 与 words[0] 相等。&#10;可以证明最多匹配数目是 1 。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>words = [&quot;aa&quot;,&quot;ab&quot;]&#10;<b>输出：</b>0&#10;<strong>解释：</strong>这个例子中，无法匹配任何字符串。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= words.length &lt;= 50</code></li>&#10;	<li><code>words[i].length == 2</code></li>&#10;	<li><code>words</code> 包含的字符串互不相同。</li>&#10;	<li><code>words[i]</code> 只包含小写英文字母。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>两个互为反转且下标不同的字符串可配成一对，每个字符串至多用一次。排序后双指针匹配可行，但字符串长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span>，在线统计更直接。</p>
<p>从左到右扫描：当前串的反转若已出现则配成一对，再把当前串计入哈希表。因每个串只用一次，计数取到即配对。</p>
</blockquote>
<p>我们可以用哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 来存储数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
  <mi>o</mi>
  <mi>r</mi>
  <mi>d</mi>
  <mi>s</mi>
</math></span> 中每个字符串的反转字符串出现的次数。</p>
<p>遍历数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
  <mi>o</mi>
  <mi>r</mi>
  <mi>d</mi>
  <mi>s</mi>
</math></span>，对于每个字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
</math></span>，我们将其反转字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
</math></span> 的出现次数加到答案中，然后将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
</math></span> 的出现次数加 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>。</p>
<p>最后返回答案。</p>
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
</math></span> 是数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
  <mi>o</mi>
  <mi>r</mi>
  <mi>d</mi>
  <mi>s</mi>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func maximumNumberOfStringPairs(words []string) (ans int) {</span></span>
<span class="line"><span>	cnt := map[int]int{}</span></span>
<span class="line"><span>	for _, w := range words {</span></span>
<span class="line"><span>		a, b := int(w[0]-'a'), int(w[1]-'a')</span></span>
<span class="line"><span>		ans += cnt[b&#x3C;&#x3C;5|a]</span></span>
<span class="line"><span>		cnt[a&#x3C;&#x3C;5|b]++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/find-maximum-number-of-string-pairs" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2700-2799/2744.Find%20Maximum%20Number%20of%20String%20Pairs/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2763" tabindex="-1">2763. 所有子数组中不平衡数字之和 <a class="header-anchor" href="#q-2763" aria-label="Permalink to &quot;2763. 所有子数组中不平衡数字之和 {#q-2763}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="困难">困难</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、枚举</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>一个长度为 <code>n</code> 下标从 <strong>0</strong> 开始的整数数组 <code>arr</code> 的 <strong>不平衡数字</strong> 定义为，在 <code>sarr = sorted(arr)</code> 数组中，满足以下条件的下标数目：</p>&#10;&#10;<ul>&#10;	<li><code>0 &lt;= i &lt; n - 1</code> ，和</li>&#10;	<li><code>sarr[i+1] - sarr[i] > 1</code></li>&#10;</ul>&#10;&#10;<p>这里，<code>sorted(arr)</code> 表示将数组 <code>arr</code> 排序后得到的数组。</p>&#10;&#10;<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> ，请你返回它所有 <strong>子数组</strong> 的 <strong>不平衡数字</strong> 之和。</p>&#10;&#10;<p>子数组指的是一个数组中连续一段 <strong>非空</strong> 的元素序列。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><strong>输入：</strong>nums = [2,3,1,4]&#10;<b>输出：</b>3&#10;<b>解释：</b>总共有 3 个子数组有非 0 不平衡数字：&#10;- 子数组 [3, 1] ，不平衡数字为 1 。&#10;- 子数组 [3, 1, 4] ，不平衡数字为 1 。&#10;- 子数组 [1, 4] ，不平衡数字为 1 。&#10;其他所有子数组的不平衡数字都是 0 ，所以所有子数组的不平衡数字之和为 3 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [1,3,3,3,5]&#10;<b>输出：</b>8&#10;<b>解释：</b>总共有 7 个子数组有非 0 不平衡数字：&#10;- 子数组 [1, 3] ，不平衡数字为 1 。&#10;- 子数组 [1, 3, 3] ，不平衡数字为 1 。&#10;- 子数组 [1, 3, 3, 3] ，不平衡数字为 1 。&#10;- 子数组 [1, 3, 3, 3, 5] ，不平衡数字为 2 。&#10;- 子数组 [3, 3, 3, 5] ，不平衡数字为 1 。&#10;- 子数组 [3, 3, 5] ，不平衡数字为 1 。&#10;- 子数组 [3, 5] ，不平衡数字为 1 。&#10;其他所有子数组的不平衡数字都是 0 ，所以所有子数组的不平衡数字之和为 8 。</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>&#10;	<li><code>1 &lt;= nums[i] &lt;= nums.length</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：Go 实现（灵茶山艾府） · Go 实现</summary>
<p><a href="https://github.com/EndlessCheng/codeforces-go/blob/e0fea933e2d713fd302622d2bb82a60f959a198e/leetcode/weekly/352/d/d.go" target="_blank" rel="noopener noreferrer">灵茶山艾府 · 源码</a> · <a href="https://opensource.org/license/mit" target="_blank" rel="noopener noreferrer">MIT 许可</a> · <a href="https://github.com/EndlessCheng/codeforces-go/blob/e0fea933e2d713fd302622d2bb82a60f959a198e/leetcode/weekly/352/d/README.md" target="_blank" rel="noopener noreferrer">原题解</a></p>
<div v-pre>
<p><strong>方法一：枚举</strong></p>
<p>由于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 至多为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1000</mn>
</math></span>，我们可以从左到右枚举子数组左端点 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span>，然后从 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>+</mo>
  <mn>1</mn>
</math></span> 开始向右枚举子数组右端点 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span>。一边枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span>，一边维护不平衡度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span>：</p>
<ul>
<li>如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>=</mo>
  <mtext mathvariant="italic">nums</mtext>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
</math></span> 之前出现过，那么子数组排序后必然会和另一个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 相邻，<span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 不变；</li>
<li>如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>=</mo>
  <mtext mathvariant="italic">nums</mtext>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
</math></span> 之前没出现过，那么看 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>+</mo>
  <mn>1</mn>
</math></span> 是否出现过：
<ul>
<li>都没有，<span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 加一；</li>
<li>只有一个，<span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 不变；</li>
<li>两个都有，<span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 减一。</li>
</ul>
</li>
</ul>
<p>遍历过程中，累加 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span>，即为答案。</p>
<p><strong>复杂度分析</strong></p>
<ul>
<li>时间复杂度：<span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mrow data-mjx-texclass="ORD">
    <mi data-mjx-variant="-tex-calligraphic" mathvariant="script">O</mi>
  </mrow>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>2</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">nums</mtext>
</math></span> 的长度。</li>
<li>空间复杂度：<span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mrow data-mjx-texclass="ORD">
    <mi data-mjx-variant="-tex-calligraphic" mathvariant="script">O</mi>
  </mrow>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。</li>
</ul>
<p><strong>方法二：贡献法</strong></p>
<p>视频讲解见<a href="https://www.bilibili.com/video/BV1ej411m7zV/" target="_blank" rel="noopener noreferrer">【周赛 352】</a>第四题。</p>
<p>考察 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>=</mo>
  <mtext mathvariant="italic">nums</mtext>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
</math></span> 能为答案贡献多少不平衡数字。换句话说，有多少个包含 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 的子数组，</p>
<p>为了避免重复统计，不妨规定只考察 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 和比 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 小的最大的数，它们之间是否会产生贡献。</p>
<blockquote>
<p>如果还考察 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 和比 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 大的最小的数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>y</mi>
</math></span>，那么在考察 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>y</mi>
</math></span> 的时候，<span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>y</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 之间又统计了一遍。</p>
</blockquote>
<p>有以下几种情况：</p>
<ol>
<li><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 是子数组的最小值，这种情况不能计入贡献。</li>
<li>如果子数组中有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>，这种情况不能计入贡献。</li>
<li>如果子数组中没有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>，那么 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 会产生一个贡献。</li>
<li>如果子数组中没有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>，但是有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 呢？比如某个子数组为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">[</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mn>3</mn>
  <mo>,</mo>
  <mn>3</mn>
  <mo stretchy="false">]</mo>
</math></span>，第一个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
</math></span> 会和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 算一次贡献，第二个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
</math></span> 如果又和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 又算了一次贡献，那么就重复统计了。为了避免重复统计，下面规定每个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
</math></span> 向右计算子数组范围时，只</li>
</ol>
<p><strong>复杂度分析</strong></p>
<ul>
<li>时间复杂度：<span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mrow data-mjx-texclass="ORD">
    <mi data-mjx-variant="-tex-calligraphic" mathvariant="script">O</mi>
  </mrow>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">nums</mtext>
</math></span> 的长度。</li>
<li>空间复杂度：<span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mrow data-mjx-texclass="ORD">
    <mi data-mjx-variant="-tex-calligraphic" mathvariant="script">O</mi>
  </mrow>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span>。</li>
</ul>
<p><strong>思考题</strong></p>
<p>把 <code v-pre>sarr[i+1] - sarr[i] &gt; 1</code> 改成 <code v-pre>sarr[i+1] - sarr[i] &gt; k</code> 要怎么做？欢迎在评论区发表你的思路。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>// https://space.bilibili.com/206214</span></span>
<span class="line"><span>func sumImbalanceNumbers(nums []int) (ans int) {</span></span>
<span class="line"><span>	n := len(nums)</span></span>
<span class="line"><span>	for i, x := range nums {</span></span>
<span class="line"><span>		vis := make([]int, n+2)</span></span>
<span class="line"><span>		vis[x] = 1</span></span>
<span class="line"><span>		cnt := 0</span></span>
<span class="line"><span>		for j := i + 1; j &#x3C; n; j++ {</span></span>
<span class="line"><span>			if x := nums[j]; vis[x] == 0 {</span></span>
<span class="line"><span>				cnt--</span></span>
<span class="line"><span>				cnt += 1 ^ vis[x-1] // 巧妙的是，如果 x 左边没有任何数字，这也算也是对的</span></span>
<span class="line"><span>				cnt += 1 ^ vis[x+1]</span></span>
<span class="line"><span>				vis[x] = 1</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			ans += cnt</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>func min(a, b int) int {</span></span>
<span class="line"><span>	if b &#x3C; a {</span></span>
<span class="line"><span>		return b</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return a</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/sum-of-imbalance-numbers-of-all-subarrays" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2700-2799/2763.Sum%20of%20Imbalance%20Numbers%20of%20All%20Subarrays/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2766" tabindex="-1">2766. 重新放置石块 <a class="header-anchor" href="#q-2766" aria-label="Permalink to &quot;2766. 重新放置石块 {#q-2766}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、排序、模拟</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> ，表示一些石块的初始位置。再给你两个长度<strong> 相等</strong> 下标从 <strong>0</strong> 开始的整数数组 <code>moveFrom</code> 和 <code>moveTo</code> 。</p>&#10;&#10;<p>在 <code>moveFrom.length</code> 次操作内，你将改变石块的位置。在第 <code>i</code> 次操作中，你将位置在 <code>moveFrom[i]</code> 的所有石块移到位置 <code>moveTo[i]</code> 。</p>&#10;&#10;<p>完成这些操作后，请你按升序返回所有 <strong>有</strong> 石块的位置。</p>&#10;&#10;<p><strong>注意：</strong></p>&#10;&#10;<ul>&#10;	<li>如果一个位置至少有一个石块，我们称这个位置 <strong>有</strong> 石块。</li>&#10;	<li>一个位置可能会有多个石块。</li>&#10;</ul>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>nums = [1,6,7,8], moveFrom = [1,7,2], moveTo = [2,9,5]&#10;<b>输出：</b>[5,6,8,9]&#10;<b>解释：</b>一开始，石块在位置 1,6,7,8 。&#10;第 i = 0 步操作中，我们将位置 1 处的石块移到位置 2 处，位置 2,6,7,8 有石块。&#10;第 i = 1 步操作中，我们将位置 7 处的石块移到位置 9 处，位置 2,6,8,9 有石块。&#10;第 i = 2 步操作中，我们将位置 2 处的石块移到位置 5 处，位置 5,6,8,9 有石块。&#10;最后，至少有一个石块的位置为 [5,6,8,9] 。</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [1,1,3,3], moveFrom = [1,3], moveTo = [2,2]&#10;<b>输出：</b>[2]&#10;<b>解释：</b>一开始，石块在位置 [1,1,3,3] 。&#10;第 i = 0 步操作中，我们将位置 1 处的石块移到位置 2 处，有石块的位置为 [2,2,3,3] 。&#10;第 i = 1 步操作中，我们将位置 3 处的石块移到位置 2 处，有石块的位置为 [2,2,2,2] 。&#10;由于 2 是唯一有石块的位置，我们返回 [2] 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>1 &lt;= moveFrom.length &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>moveFrom.length == moveTo.length</code></li>&#10;	<li><code>1 &lt;= nums[i], moveFrom[i], moveTo[i] &lt;= 10<sup>9</sup></code></li>&#10;	<li>测试数据保证在进行第 <code>i</code> 步操作时，<code>moveFrom[i]</code> 处至少有一个石块。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>每次把某一位置上的全部石子移到另一位置，求最终有石子的位置。同一位置可堆叠，数组模拟移动需要反复查找。</p>
<p>用集合保存有石子的坐标：移出时删除起点，移入时加入终点。最后排序输出。</p>
</blockquote>
<p>我们用一个哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>p</mi>
  <mi>o</mi>
  <mi>s</mi>
</math></span> 记录所有有石块的位置，初始时 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>p</mi>
  <mi>o</mi>
  <mi>s</mi>
</math></span> 中包含 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 中的所有元素。然后我们遍历 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>o</mi>
  <mi>v</mi>
  <mi>e</mi>
  <mi>F</mi>
  <mi>r</mi>
  <mi>o</mi>
  <mi>m</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>o</mi>
  <mi>v</mi>
  <mi>e</mi>
  <mi>T</mi>
  <mi>o</mi>
</math></span>，每次将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>o</mi>
  <mi>v</mi>
  <mi>e</mi>
  <mi>F</mi>
  <mi>r</mi>
  <mi>o</mi>
  <mi>m</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
</math></span> 从 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>p</mi>
  <mi>o</mi>
  <mi>s</mi>
</math></span> 中移除，再将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>o</mi>
  <mi>v</mi>
  <mi>e</mi>
  <mi>T</mi>
  <mi>o</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
</math></span> 添加到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>p</mi>
  <mi>o</mi>
  <mi>s</mi>
</math></span> 中。最后我们将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>p</mi>
  <mi>o</mi>
  <mi>s</mi>
</math></span> 中的元素排序后返回即可。</p>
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
</math></span> 是数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func relocateMarbles(nums []int, moveFrom []int, moveTo []int) (ans []int) {</span></span>
<span class="line"><span>	pos := map[int]bool{}</span></span>
<span class="line"><span>	for _, x := range nums {</span></span>
<span class="line"><span>		pos[x] = true</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for i, f := range moveFrom {</span></span>
<span class="line"><span>		t := moveTo[i]</span></span>
<span class="line"><span>		pos[f] = false</span></span>
<span class="line"><span>		pos[t] = true</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for x, ok := range pos {</span></span>
<span class="line"><span>		if ok {</span></span>
<span class="line"><span>			ans = append(ans, x)</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	sort.Ints(ans)</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/relocate-marbles" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2700-2799/2766.Relocate%20Marbles/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2768" tabindex="-1">2768. 黑格子的数目 <a class="header-anchor" href="#q-2768" aria-label="Permalink to &quot;2768. 黑格子的数目 {#q-2768}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、枚举</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你两个整数 <code>m</code> 和 <code>n</code> ，表示一个下标从 <strong>0</strong> 开始的 <code>m x n</code> 的网格图。</p>&#10;&#10;<p>给你一个下标从 <strong>0</strong> 开始的二维整数矩阵 <code>coordinates</code> ，其中 <code>coordinates[i] = [x, y]</code> 表示坐标为 <code>[x, y]</code> 的格子是 <strong>黑色的</strong> ，所有没出现在 <code>coordinates</code> 中的格子都是 <strong>白色的</strong>。</p>&#10;&#10;<p>一个块定义为网格图中 <code>2 x 2</code> 的一个子矩阵。更正式的，对于左上角格子为 <code>[x, y]</code> 的块，其中 <code>0 &lt;= x &lt; m - 1</code> 且 <code>0 &lt;= y &lt; n - 1</code> ，包含坐标为 <code>[x, y]</code> ，<code>[x + 1, y]</code> ，<code>[x, y + 1]</code> 和 <code>[x + 1, y + 1]</code> 的格子。</p>&#10;&#10;<p>请你返回一个下标从 <strong>0</strong> 开始长度为 <code>5</code> 的整数数组 <code>arr</code> ，<code>arr[i]</code> 表示恰好包含 <code>i</code> 个 <strong>黑色</strong> 格子的块的数目。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>m = 3, n = 3, coordinates = [[0,0]]&#10;<b>输出：</b>[3,1,0,0,0]&#10;<b>解释：</b>网格图如下：&#10;<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2700-2799/2768.Number%20of%20Black%20Blocks/images/screen-shot-2023-06-18-at-44656-am.png" loading="lazy">&#10;只有 1 个块有一个黑色格子，这个块是左上角为 [0,0] 的块。&#10;其他 3 个左上角分别为 [0,1] ，[1,0] 和 [1,1] 的块都有 0 个黑格子。&#10;所以我们返回 [3,1,0,0,0] 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>m = 3, n = 3, coordinates = [[0,0],[1,1],[0,2]]&#10;<b>输出：</b>[0,2,2,0,0]&#10;<b>解释：</b>网格图如下：&#10;<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2700-2799/2768.Number%20of%20Black%20Blocks/images/screen-shot-2023-06-18-at-45018-am.png" loading="lazy">&#10;有 2 个块有 2 个黑色格子（左上角格子分别为 [0,0] 和 [0,1]）。&#10;左上角为 [1,0] 和 [1,1] 的两个块，都有 1 个黑格子。&#10;所以我们返回 [0,2,2,0,0] 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>2 &lt;= m &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>0 &lt;= coordinates.length &lt;= 10<sup>4</sup></code></li>&#10;	<li><code>coordinates[i].length == 2</code></li>&#10;	<li><code>0 &lt;= coordinates[i][0] &lt; m</code></li>&#10;	<li><code>0 &lt;= coordinates[i][1] &lt; n</code></li>&#10;	<li><code>coordinates</code> 中的坐标对两两互不相同。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>统计每个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
  <mo>&#xD7;</mo>
  <mn>2</mn>
</math></span> 块中黑格个数的直方图。块数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>m</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>，矩阵可达 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>10</mn>
    <mn>5</mn>
  </msup>
</math></span>，不能扫全部块。</p>
<p>每个黑格只影响以其为角的至多四个块。用哈希表给这些块的黑格数加一，再按出现的次数填 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mi>n</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mn>1.</mn>
  <mn>.4</mn>
  <mo stretchy="false">]</mo>
</math></span>， <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mi>n</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mn>0</mn>
  <mo stretchy="false">]</mo>
</math></span> 为总块数减表的大小。</p>
</blockquote>
<p>对于每个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
  <mo>&#xD7;</mo>
  <mn>2</mn>
</math></span> 的子矩阵，我们可以用其左上角的坐标 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>,</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span> 来表示它。</p>
<p>而对于每个黑格子 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>,</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span>，它对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>4</mn>
</math></span> 个子矩阵的贡献为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，即矩阵 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mi>y</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>, <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span>, <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>,</mo>
  <mi>y</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>, <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>x</mi>
  <mo>,</mo>
  <mi>y</mi>
  <mo stretchy="false">)</mo>
</math></span>。</p>
<p>因此，我们遍历所有的黑格子，然后累计每个子矩阵中黑格子的个数，记录在哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 中。</p>
<p>最后，我们遍历 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 中的所有值（大于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span>），统计其出现的次数，记录在答案数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mi>n</mi>
  <mi>s</mi>
</math></span> 中，而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mi>n</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mn>0</mn>
  <mo stretchy="false">]</mo>
</math></span> 则表示没有黑格子的子矩阵的个数，值为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>m</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
  <mo>&#xD7;</mo>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
  <mo>&#x2212;</mo>
  <munderover>
    <mo data-mjx-texclass="OP">&#x2211;</mo>
    <mrow data-mjx-texclass="ORD">
      <mi>i</mi>
      <mo>=</mo>
      <mn>1</mn>
    </mrow>
    <mn>4</mn>
  </munderover>
  <mi>a</mi>
  <mi>n</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
</math></span>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>l</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>l</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>l</mi>
</math></span> 为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>o</mi>
  <mi>o</mi>
  <mi>r</mi>
  <mi>d</mi>
  <mi>i</mi>
  <mi>n</mi>
  <mi>a</mi>
  <mi>t</mi>
  <mi>e</mi>
  <mi>s</mi>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func countBlackBlocks(m int, n int, coordinates [][]int) []int64 {</span></span>
<span class="line"><span>	cnt := map[int64]int{}</span></span>
<span class="line"><span>	dirs := [5]int{0, 0, -1, -1, 0}</span></span>
<span class="line"><span>	for _, e := range coordinates {</span></span>
<span class="line"><span>		x, y := e[0], e[1]</span></span>
<span class="line"><span>		for k := 0; k &#x3C; 4; k++ {</span></span>
<span class="line"><span>			i, j := x+dirs[k], y+dirs[k+1]</span></span>
<span class="line"><span>			if i >= 0 &#x26;&#x26; i &#x3C; m-1 &#x26;&#x26; j >= 0 &#x26;&#x26; j &#x3C; n-1 {</span></span>
<span class="line"><span>				cnt[int64(i*n+j)]++</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	ans := make([]int64, 5)</span></span>
<span class="line"><span>	ans[0] = int64((m - 1) * (n - 1))</span></span>
<span class="line"><span>	for _, x := range cnt {</span></span>
<span class="line"><span>		ans[x]++</span></span>
<span class="line"><span>		ans[0]--</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/number-of-black-blocks" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2700-2799/2768.Number%20of%20Black%20Blocks/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2780" tabindex="-1">2780. 合法分割的最小下标 <a class="header-anchor" href="#q-2780" aria-label="Permalink to &quot;2780. 合法分割的最小下标 {#q-2780}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、排序</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>如果在长度为 <code>m</code> 的整数数组 <code>arr</code> 中 <strong>超过一半</strong> 的元素值为 <code>x</code>，那么我们称 <code>x</code> 是 <strong>支配元素</strong> 。</p>&#10;&#10;<p>给你一个下标从 <strong>0</strong> 开始长度为 <code>n</code> 的整数数组 <code>nums</code> ，数据保证它含有一个 <strong>支配</strong> 元素。</p>&#10;&#10;<p>你需要在下标 <code>i</code> 处将 <code>nums</code> 分割成两个数组 <code>nums[0, ..., i]</code> 和 <code>nums[i + 1, ..., n - 1]</code> ，如果一个分割满足以下条件，我们称它是 <strong>合法</strong> 的：</p>&#10;&#10;<ul>&#10;	<li><code>0 &lt;= i &lt; n - 1</code></li>&#10;	<li><code>nums[0, ..., i]</code> 和 <code>nums[i + 1, ..., n - 1]</code> 的支配元素相同。</li>&#10;</ul>&#10;&#10;<p>这里， <code>nums[i, ..., j]</code> 表示 <code>nums</code> 的一个子数组，它开始于下标 <code>i</code> ，结束于下标 <code>j</code> ，两个端点都包含在子数组内。特别地，如果 <code>j &lt; i</code> ，那么 <code>nums[i, ..., j]</code> 表示一个空数组。</p>&#10;&#10;<p>请你返回一个 <strong>合法分割</strong> 的 <strong>最小</strong> 下标。如果合法分割不存在，返回 <code>-1</code> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>nums = [1,2,2,2]&#10;<b>输出：</b>2&#10;<b>解释：</b>我们将数组在下标 2 处分割，得到 [1,2,2] 和 [2] 。&#10;数组 [1,2,2] 中，元素 2 是支配元素，因为它在数组中出现了 2 次，且 2 * 2 > 3 。&#10;数组 [2] 中，元素 2 是支配元素，因为它在数组中出现了 1 次，且 1 * 2 > 1 。&#10;两个数组 [1,2,2] 和 [2] 都有与 nums 一样的支配元素，所以这是一个合法分割。&#10;下标 2 是合法分割中的最小下标。</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>nums = [2,1,3,1,1,1,7,1,2,1]&#10;<b>输出：</b>4&#10;<b>解释：</b>我们将数组在下标 4 处分割，得到 [2,1,3,1,1] 和 [1,7,1,2,1] 。&#10;数组 [2,1,3,1,1] 中，元素 1 是支配元素，因为它在数组中出现了 3 次，且 3 * 2 > 5 。&#10;数组 [1,7,1,2,1] 中，元素 1 是支配元素，因为它在数组中出现了 3 次，且 3 * 2 > 5 。&#10;两个数组 [2,1,3,1,1] 和 [1,7,1,2,1] 都有与 nums 一样的支配元素，所以这是一个合法分割。&#10;下标 4 是所有合法分割中的最小下标。</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>nums = [3,3,3,3,7,2,2]&#10;<b>输出：</b>-1&#10;<b>解释：</b>没有合法分割。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>&#10;	<li><code>nums</code> 有且只有一个支配元素。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>合法分割要求左右两段的支配元素相同。支配元素是出现次数严格过半者，整个数组的支配元素若存在则唯一，分割后也必须是它。</p>
<p>先用计数找出全局众数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 及其频次，再扫前缀累计 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 的次数，当左右两段都严格过半时返回当前下标。</p>
</blockquote>
<p>我们用哈希表统计每个元素出现的次数，然后找出出现次数最多的元素 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>，即为支配元素。要使得分割后的两个数组中都有支配元素，且支配元素相同，那么支配元素一定是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>。</p>
<p>接下来，我们只需要遍历数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span>，累加前缀中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 的出现次数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>u</mi>
  <mi>r</mi>
</math></span>，并判断 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 在后缀中出现的次数是否满足要求即可。如果满足要求，那么当前下标 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 就是一个可行的分割下标，我们只需要选择所有可行分割下标中最小的那个即可。</p>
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
</math></span> 是数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func minimumIndex(nums []int) int {</span></span>
<span class="line"><span>	x, cnt := 0, 0</span></span>
<span class="line"><span>	freq := map[int]int{}</span></span>
<span class="line"><span>	for _, v := range nums {</span></span>
<span class="line"><span>		freq[v]++</span></span>
<span class="line"><span>		if freq[v] > cnt {</span></span>
<span class="line"><span>			x, cnt = v, freq[v]</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	cur := 0</span></span>
<span class="line"><span>	for i, v := range nums {</span></span>
<span class="line"><span>		i++</span></span>
<span class="line"><span>		if v == x {</span></span>
<span class="line"><span>			cur++</span></span>
<span class="line"><span>			if cur*2 > i &#x26;&#x26; (cnt-cur)*2 > len(nums)-i {</span></span>
<span class="line"><span>				return i - 1</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return -1</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/minimum-index-of-a-valid-split" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2700-2799/2780.Minimum%20Index%20of%20a%20Valid%20Split/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2784" tabindex="-1">2784. 检查数组是否是好的 <a class="header-anchor" href="#q-2784" aria-label="Permalink to &quot;2784. 检查数组是否是好的 {#q-2784}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、排序</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个整数数组 <code>nums</code> ，如果它是数组 <code>base[n]</code> 的一个排列，我们称它是个 <strong>好</strong> 数组。</p>&#10;&#10;<p><code>base[n] = [1, 2, ..., n - 1, n, n]</code> （换句话说，它是一个长度为 <code>n + 1</code> 且包含 <code>1</code> 到 <code>n - 1</code> 恰好各一次，包含 <code>n</code>  两次的一个数组）。比方说，<code>base[1] = [1, 1]</code> ，<code>base[3] = [1, 2, 3, 3]</code> 。</p>&#10;&#10;<p>如果数组是一个好数组，请你返回 <code>true</code> ，否则返回 <code>false</code> 。</p>&#10;&#10;<p><strong>注意：</strong>数组的排列是这些数字按任意顺序排布后重新得到的数组。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [2, 1, 3]&#10;<b>输出：</b>false&#10;<b>解释：</b>因为数组的最大元素是 3 ，唯一可以构成这个数组的 base[n] 对应的 n = 3 。但是 base[3] 有 4 个元素，但数组 nums 只有 3 个元素，所以无法得到 base[3] = [1, 2, 3, 3] 的排列，所以答案为 false 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [1, 3, 3, 2]&#10;<b>输出：</b>true&#10;<b>解释：因为</b>数组的最大元素是 3 ，唯一可以构成这个数组的 base[n] 对应的 n = 3 ，可以看出数组是 base[3] = [1, 2, 3, 3] 的一个排列（交换 nums 中第二个和第四个元素）。所以答案为 true 。</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [1, 1]&#10;<b>输出：</b>true&#10;<b>解释：</b>因为数组的最大元素是 1 ，唯一可以构成这个数组的 base[n] 对应的 n = 1，可以看出数组是 base[1] = [1, 1] 的一个排列。所以答案为 true 。</pre>&#10;&#10;<p><strong>示例 4：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [3, 4, 4, 1, 2, 1]&#10;<b>输出：</b>false&#10;<b>解释：</b>因为数组的最大元素是 4 ，唯一可以构成这个数组的 base[n] 对应的 n = 4 。但是 base[n] 有 5 个元素而 nums 有 6 个元素。所以答案为 false 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums.length &lt;= 100</code></li>&#10;	<li><code>1 &lt;= num[i] &lt;= 200</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>好数组应是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1.</mn>
  <mo>.</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 各一次再加上两个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>=</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>。排序后与构造出的基准数组比较可行，但只需频次。</p>
<p>计数后检查 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 恰好出现两次，且 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span> 均至少出现一次（长度已固定，等价于各一次）。</p>
</blockquote>
<p>我们可以用一个哈希表或数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 记录数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 中每个元素出现的次数。然后我们判断是否满足以下条件：</p>
<ol>
<li><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
  <mo stretchy="false">[</mo>
  <mi>n</mi>
  <mo stretchy="false">]</mo>
  <mo>=</mo>
  <mn>2</mn>
</math></span>，即数组中最大的元素出现了两次；</li>
<li>对于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
  <mo>&#x2264;</mo>
  <mi>i</mi>
  <mo>&#x2264;</mo>
  <mi>n</mi>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>，均满足 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo>=</mo>
  <mn>1</mn>
</math></span>，即数组中除了最大的元素外，其他元素都只出现了一次。</li>
</ol>
<p>如果满足以上两个条件，那么数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 是一个好数组，否则不是。</p>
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
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func isGood(nums []int) bool {</span></span>
<span class="line"><span>	n := len(nums) - 1</span></span>
<span class="line"><span>	cnt := [201]int{}</span></span>
<span class="line"><span>	for _, x := range nums {</span></span>
<span class="line"><span>		cnt[x]++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	if cnt[n] != 2 {</span></span>
<span class="line"><span>		return false</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for i := 1; i &#x3C; n; i++ {</span></span>
<span class="line"><span>		if cnt[i] != 1 {</span></span>
<span class="line"><span>			return false</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return true</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/check-if-array-is-good" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2700-2799/2784.Check%20if%20Array%20is%20Good/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2808" tabindex="-1">2808. 使循环数组所有元素相等的最少秒数 <a class="header-anchor" href="#q-2808" aria-label="Permalink to &quot;2808. 使循环数组所有元素相等的最少秒数 {#q-2808}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个下标从 <strong>0</strong> 开始长度为 <code>n</code> 的数组 <code>nums</code> 。</p>&#10;&#10;<p>每一秒，你可以对数组执行以下操作：</p>&#10;&#10;<ul>&#10;	<li>对于范围在 <code>[0, n - 1]</code> 内的每一个下标 <code>i</code> ，将 <code>nums[i]</code> 替换成 <code>nums[i]</code> ，<code>nums[(i - 1 + n) % n]</code> 或者 <code>nums[(i + 1) % n]</code> 三者之一。</li>&#10;</ul>&#10;&#10;<p><strong>注意</strong>，所有元素会被同时替换。</p>&#10;&#10;<p>请你返回将数组 <code>nums</code> 中所有元素变成相等元素所需要的 <strong>最少</strong> 秒数。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [1,2,1,2]&#10;<b>输出：</b>1&#10;<b>解释：</b>我们可以在 1 秒内将数组变成相等元素：&#10;- 第 1 秒，将每个位置的元素分别变为 [nums[3],nums[1],nums[3],nums[3]] 。变化后，nums = [2,2,2,2] 。&#10;1 秒是将数组变成相等元素所需要的最少秒数。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [2,1,3,3,2]&#10;<b>输出：</b>2&#10;<b>解释：</b>我们可以在 2 秒内将数组变成相等元素：&#10;- 第 1 秒，将每个位置的元素分别变为 [nums[0],nums[2],nums[2],nums[2],nums[3]] 。变化后，nums = [2,3,3,3,3] 。&#10;- 第 2 秒，将每个位置的元素分别变为 [nums[1],nums[1],nums[2],nums[3],nums[4]] 。变化后，nums = [3,3,3,3,3] 。&#10;2 秒是将数组变成相等元素所需要的最少秒数。&#10;</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre><b>输入：</b>nums = [5,5,5,5]&#10;<b>输出：</b>0&#10;<b>解释：</b>不需要执行任何操作，因为一开始数组中的元素已经全部相等。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：枚举 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>最终相等的值必为数组中已出现的某个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>。每个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 每秒向两侧扩散一格，环上耗时由相邻两个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 的最大间距（含首尾相接）的一半决定。按值收集下标后枚举每种 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>，取最小的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo fence="false" stretchy="false">&#x230A;</mo>
  <mi>t</mi>
  <mrow data-mjx-texclass="ORD">
    <mo>/</mo>
  </mrow>
  <mn>2</mn>
  <mo fence="false" stretchy="false">&#x230B;</mo>
</math></span>。</p>
</blockquote>
<p>我们假设最终所有元素都变成了 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>，那么 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 一定是数组中的某个元素。</p>
<p>数字 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 每一秒都可以向左右两边扩展一位，如果有多个相同的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>，那么扩展完整个数组所需要的时间，就取决于相邻两个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 之间的最大间距。</p>
<p>因此，我们枚举每个元素作为最终的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>，计算出每个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 中相邻两个元素之间的最大间距，记为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
</math></span>，那么最终答案就是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <munder>
    <mo data-mjx-texclass="OP">min</mo>
    <mrow data-mjx-texclass="ORD">
      <mi>x</mi>
      <mo>&#x2208;</mo>
      <mi>n</mi>
      <mi>u</mi>
      <mi>m</mi>
      <mi>s</mi>
    </mrow>
  </munder>
  <mrow data-mjx-texclass="INNER">
    <mo data-mjx-texclass="OPEN">&#x230A;</mo>
    <mfrac>
      <mi>t</mi>
      <mn>2</mn>
    </mfrac>
    <mo data-mjx-texclass="CLOSE">&#x230B;</mo>
  </mrow>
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
</math></span> 是数组的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func minimumSeconds(nums []int) int {</span></span>
<span class="line"><span>	d := map[int][]int{}</span></span>
<span class="line"><span>	for i, x := range nums {</span></span>
<span class="line"><span>		d[x] = append(d[x], i)</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	ans := 1 &#x3C;&#x3C; 30</span></span>
<span class="line"><span>	n := len(nums)</span></span>
<span class="line"><span>	for _, idx := range d {</span></span>
<span class="line"><span>		m := len(idx)</span></span>
<span class="line"><span>		t := idx[0] + n - idx[m-1]</span></span>
<span class="line"><span>		for i := 1; i &#x3C; m; i++ {</span></span>
<span class="line"><span>			t = max(t, idx[i]-idx[i-1])</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		ans = min(ans, t/2)</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/minimum-seconds-to-equalize-a-circular-array" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2800-2899/2808.Minimum%20Seconds%20to%20Equalize%20a%20Circular%20Array/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2815" tabindex="-1">2815. 数组中的最大数对和 <a class="header-anchor" href="#q-2815" aria-label="Permalink to &quot;2815. 数组中的最大数对和 {#q-2815}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 。请你从 <code>nums</code> 中找出和 <strong>最大</strong> 的一对数，且这两个数数位上最大的数字相等。</p>&#10;&#10;<p>返回最大和，如果不存在满足题意的数字对，返回 <code>-1</code><em> 。</em></p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre><strong>输入：</strong>nums = [51,71,17,24,42]&#10;<strong>输出：</strong>88&#10;<strong>解释：</strong>&#10;i = 1 和 j = 2 ，nums[i] 和 nums[j] 数位上最大的数字相等，且这一对的总和 71 + 17 = 88 。 &#10;i = 3 和 j = 4 ，nums[i] 和 nums[j] 数位上最大的数字相等，且这一对的总和 24 + 42 = 66 。&#10;可以证明不存在其他数对满足数位上最大的数字相等，所以答案是 88 。</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre><strong>输入：</strong>nums = [1,2,3,4]&#10;<strong>输出：</strong>-1&#10;<strong>解释：</strong>不存在数对满足数位上最大的数字相等。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>2 &lt;= nums.length &lt;= 100</code></li>&#10;	<li><code>1 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：枚举 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>100</mn>
</math></span>，枚举所有数对并比较十进制最大数位即可判断是否合法。无需先按最大数位分组再取最大的两个数。</p>
</blockquote>
<p>我们先初始化答案变量 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mi>n</mi>
  <mi>s</mi>
  <mo>=</mo>
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>。接下来，直接枚举所有的数对 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo>,</mo>
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>&lt;</mo>
  <mi>j</mi>
</math></span>，并计算它们的和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
  <mo>=</mo>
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
</math></span>。如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
</math></span> 比 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mi>n</mi>
  <mi>s</mi>
</math></span> 更大，并且 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
</math></span> 的最大数字相同，那么我们就用 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
</math></span> 更新 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mi>n</mi>
  <mi>s</mi>
</math></span>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>2</mn>
  </msup>
  <mo>&#xD7;</mo>
  <mi>log</mi>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mi>M</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 是数组的长度，而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>M</mi>
</math></span> 是数组中的最大值。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func maxSum(nums []int) int {</span></span>
<span class="line"><span>	ans := -1</span></span>
<span class="line"><span>	f := func(x int) int {</span></span>
<span class="line"><span>		y := 0</span></span>
<span class="line"><span>		for ; x > 0; x /= 10 {</span></span>
<span class="line"><span>			y = max(y, x%10)</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		return y</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for i, x := range nums {</span></span>
<span class="line"><span>		for _, y := range nums[i+1:] {</span></span>
<span class="line"><span>			if v := x + y; ans &#x3C; v &#x26;&#x26; f(x) == f(y) {</span></span>
<span class="line"><span>				ans = v</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/max-pair-sum-in-an-array" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2800-2899/2815.Max%20Pair%20Sum%20in%20an%20Array/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2840" tabindex="-1">2840. 判断通过操作能否让字符串相等 II <a class="header-anchor" href="#q-2840" aria-label="Permalink to &quot;2840. 判断通过操作能否让字符串相等 II {#q-2840}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串、排序</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你两个字符串 <code>s1</code> 和 <code>s2</code> ，两个字符串长度都为 <code>n</code> ，且只包含 <strong>小写 </strong>英文字母。</p>&#10;&#10;<p>你可以对两个字符串中的 <strong>任意一个</strong> 执行以下操作 <strong>任意</strong> 次：</p>&#10;&#10;<ul>&#10;	<li>选择两个下标 <code>i</code> 和 <code>j</code> ，满足 <code>i &lt; j</code> 且 <code>j - i</code> 是 <strong>偶数</strong>，然后 <strong>交换</strong> 这个字符串中两个下标对应的字符。</li>&#10;</ul>&#10;&#10;<p> </p>&#10;&#10;<p>如果你可以让字符串<em> </em><code>s1</code><em> </em>和<em> </em><code>s2</code> 相等，那么返回 <code>true</code> ，否则返回 <code>false</code> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>s1 = &quot;abcdba&quot;, s2 = &quot;cabdab&quot;&#10;<b>输出：</b>true&#10;<b>解释：</b>我们可以对 s1 执行以下操作：&#10;- 选择下标 i = 0 ，j = 2 ，得到字符串 s1 = &quot;cbadba&quot; 。&#10;- 选择下标 i = 2 ，j = 4 ，得到字符串 s1 = &quot;cbbdaa&quot; 。&#10;- 选择下标 i = 1 ，j = 5 ，得到字符串 s1 = &quot;cabdab&quot; = s2 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>s1 = &quot;abe&quot;, s2 = &quot;bea&quot;&#10;<b>输出：</b>false&#10;<b>解释：</b>无法让两个字符串相等。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>n == s1.length == s2.length</code></li>&#10;	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>s1</code> 和 <code>s2</code> 只包含小写英文字母。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>操作仍只能交换同奇偶下标，与上一题相同，只是长度更大。偶数位与奇数位各自可任意重排，两组计数相等即可。</p>
</blockquote>
<p>我们观察题目中的操作，可以发现，如果字符串的两个下标 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span> 的奇偶性相同，那么它们可以通过交换改变顺序。</p>
<p>因此，我们可以统计两个字符串中奇数下标的字符的出现次数，以及偶数下标的字符的出现次数，如果两个字符串的统计结果相同，那么我们就可以通过操作使得两个字符串相等。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>+</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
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
</math></span> 是字符串的长度，而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi mathvariant="normal">&#x3A3;</mi>
</math></span> 是字符集。</p>
<p>相似题目：</p>
<ul>
<li><a href="https://github.com/doocs/leetcode/blob/main/solution/2800-2899/2839.Check%20if%20Strings%20Can%20be%20Made%20Equal%20With%20Operations%20I/README.md" target="_blank" rel="noopener noreferrer">2839. 判断通过操作能否让字符串相等 I</a></li>
</ul>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func checkStrings(s1 string, s2 string) bool {</span></span>
<span class="line"><span>	cnt := [2][26]int{}</span></span>
<span class="line"><span>	for i := 0; i &#x3C; len(s1); i++ {</span></span>
<span class="line"><span>		cnt[i&#x26;1][s1[i]-'a']++</span></span>
<span class="line"><span>		cnt[i&#x26;1][s2[i]-'a']--</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for i := 0; i &#x3C; 26; i++ {</span></span>
<span class="line"><span>		if cnt[0][i] != 0 || cnt[1][i] != 0 {</span></span>
<span class="line"><span>			return false</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return true</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/check-if-strings-can-be-made-equal-with-operations-ii" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2800-2899/2840.Check%20if%20Strings%20Can%20be%20Made%20Equal%20With%20Operations%20II/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2898" tabindex="-1">2898. 最大线性股票得分 🔒 <a class="header-anchor" href="#q-2898" aria-label="Permalink to &quot;2898. 最大线性股票得分 🔒 {#q-2898}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定一个 <strong>1-indexed</strong> 整数数组 <code>prices</code>，其中 <code>prices[i]</code> 是第 <code>i</code> 天某只股票的价格。你的任务是 <strong>线性</strong> 地选择 <code>prices</code> 中的一些元素。</p>&#10;&#10;<p>一个选择 <code>indexes</code>，其中 <code>indexes</code> 是一个 <strong>1-indexed</strong> 整数数组，长度为 <code>k</code>，是数组 <code>[1, 2, ..., n]</code> 的子序列，如果以下条件成立，那么它是 <strong>线性</strong> 的：</p>&#10;&#10;<ul>&#10;	<li>对于每个 <code>1 &lt; j &lt;= k，prices[indexes[j]] - prices[indexes[j - 1]] == indexes[j] - indexes[j - 1]</code>。</li>&#10;</ul>&#10;&#10;<p>数组的 <strong>子序列</strong> 是经由原数组删除一些元素（可能不删除）而产生的新数组，且删除不改变其余元素相对顺序。</p>&#10;&#10;<p>选择 <code>indexes</code> 的 <strong>得分</strong> 等于以下数组的总和：<code>[prices[indexes[1]], prices[indexes[2]], ..., prices[indexes[k]]</code>。</p>&#10;&#10;<p>返回 <em>线性选择的 <strong>最大得分</strong>。</em></p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong> prices = [1,5,3,7,8]&#10;<strong>输出：</strong> 20&#10;<strong>解释：</strong> 我们可以选择索引[2,4,5]。我们可以证明我们的选择是线性的：&#10;对于j = 2，我们有：&#10;indexes[2] - indexes[1] = 4 - 2 = 2。&#10;prices[4] - prices[2] = 7 - 5 = 2。&#10;对于j = 3，我们有：&#10;indexes[3] - indexes[2] = 5 - 4 = 1。&#10;prices[5] - prices[4] = 8 - 7 = 1。&#10;元素的总和是：prices[2] + prices[4] + prices[5] = 20。 &#10;可以证明线性选择的最大和是20。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b> prices = [5,6,7,8,9]&#10;<b>输出：</b> 35&#10;<b>解释：</b> 我们可以选择所有索引[1,2,3,4,5]。因为每个元素与前一个元素的差异恰好为1，所以我们的选择是线性的。&#10;所有元素的总和是35，这是每个选择的最大可能总和。</pre>&#10;&#10;<p> </p>&#10;&#10;<p><b>提示：</b></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= prices.length &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>1 &lt;= prices[i] &lt;= 10<sup>9</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>线性股票要求 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>p</mi>
  <mi>r</mi>
  <mi>i</mi>
  <mi>c</mi>
  <mi>e</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo>&#x2212;</mo>
  <mi>i</mi>
</math></span> 为常数。按 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>p</mi>
  <mi>r</mi>
  <mi>i</mi>
  <mi>c</mi>
  <mi>e</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo>&#x2212;</mo>
  <mi>i</mi>
</math></span> 分组并累加组内价格，最大组和即为最高线性得分。</p>
</blockquote>
<p>我们可以将式子进行变换，得到：</p>
<span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block">
  <mi>p</mi>
  <mi>r</mi>
  <mi>i</mi>
  <mi>c</mi>
  <mi>e</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo>&#x2212;</mo>
  <mi>i</mi>
  <mo>=</mo>
  <mi>p</mi>
  <mi>r</mi>
  <mi>i</mi>
  <mi>c</mi>
  <mi>e</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
  <mo>&#x2212;</mo>
  <mi>j</mi>
</math></span><p>题目实际上求的是相同的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>p</mi>
  <mi>r</mi>
  <mi>i</mi>
  <mi>c</mi>
  <mi>e</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo>&#x2212;</mo>
  <mi>i</mi>
</math></span> 下，所有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>p</mi>
  <mi>r</mi>
  <mi>i</mi>
  <mi>c</mi>
  <mi>e</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
</math></span> 的和的最大值和。</p>
<p>因此，我们可以用一个哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 来存储 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>p</mi>
  <mi>r</mi>
  <mi>i</mi>
  <mi>c</mi>
  <mi>e</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo>&#x2212;</mo>
  <mi>i</mi>
</math></span> 下，所有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>p</mi>
  <mi>r</mi>
  <mi>i</mi>
  <mi>c</mi>
  <mi>e</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
</math></span> 的和，最后取哈希表中的最大值即可。</p>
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
  <mi>p</mi>
  <mi>r</mi>
  <mi>i</mi>
  <mi>c</mi>
  <mi>e</mi>
  <mi>s</mi>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func maxScore(prices []int) (ans int64) {</span></span>
<span class="line"><span>	cnt := map[int]int{}</span></span>
<span class="line"><span>	for i, x := range prices {</span></span>
<span class="line"><span>		cnt[x-i] += x</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for _, v := range cnt {</span></span>
<span class="line"><span>		ans = max(ans, int64(v))</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/maximum-linear-stock-score" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2800-2899/2898.Maximum%20Linear%20Stock%20Score/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2933" tabindex="-1">2933. 高访问员工 <a class="header-anchor" href="#q-2933" aria-label="Permalink to &quot;2933. 高访问员工 {#q-2933}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、字符串、排序</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个长度为 <code>n</code> 、下标从 <strong>0</strong> 开始的二维字符串数组 <code>access_times</code> 。对于每个 <code>i</code>（<code>0 &lt;= i &lt;= n - 1</code> ），<code>access_times[i][0]</code> 表示某位员工的姓名，<code>access_times[i][1]</code> 表示该员工的访问时间。<code>access_times</code> 中的所有条目都发生在同一天内。</p>&#10;&#10;<p>访问时间用 <strong>四位</strong> 数字表示， 符合 <strong>24 小时制</strong> ，例如 <code>&quot;0800&quot;</code> 或 <code>&quot;2250&quot;</code> 。</p>&#10;&#10;<p>如果员工在 <strong>同一小时内</strong> 访问系统 <strong>三次或更多</strong> ，则称其为 <strong>高访问</strong> 员工。</p>&#10;&#10;<p>时间间隔正好相差一小时的时间 <strong>不</strong> 被视为同一小时内。例如，<code>&quot;0815&quot;</code> 和 <code>&quot;0915&quot;</code> 不属于同一小时内。</p>&#10;&#10;<p>一天开始和结束时的访问时间不被计算为同一小时内。例如，<code>&quot;0005&quot;</code> 和 <code>&quot;2350&quot;</code> 不属于同一小时内。</p>&#10;&#10;<p>以列表形式，按任意顺序，返回所有 <strong>高访问</strong> 员工的姓名。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>access_times = [[&quot;a&quot;,&quot;0549&quot;],[&quot;b&quot;,&quot;0457&quot;],[&quot;a&quot;,&quot;0532&quot;],[&quot;a&quot;,&quot;0621&quot;],[&quot;b&quot;,&quot;0540&quot;]]&#10;<strong>输出：</strong>[&quot;a&quot;]&#10;<strong>解释：</strong>&quot;a&quot; 在时间段 [05:32, 06:31] 内有三条访问记录，时间分别为 05:32 、05:49 和 06:21 。&#10;但是 &quot;b&quot; 的访问记录只有两条。&#10;因此，答案是 [&quot;a&quot;] 。</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>access_times = [[&quot;d&quot;,&quot;0002&quot;],[&quot;c&quot;,&quot;0808&quot;],[&quot;c&quot;,&quot;0829&quot;],[&quot;e&quot;,&quot;0215&quot;],[&quot;d&quot;,&quot;1508&quot;],[&quot;d&quot;,&quot;1444&quot;],[&quot;d&quot;,&quot;1410&quot;],[&quot;c&quot;,&quot;0809&quot;]]&#10;<strong>输出：</strong>[&quot;c&quot;,&quot;d&quot;]&#10;<strong>解释：</strong>&quot;c&quot; 在时间段 [08:08, 09:07] 内有三条访问记录，时间分别为 08:08 、08:09 和 08:29 。&#10;&quot;d&quot; 在时间段 [14:10, 15:09] 内有三条访问记录，时间分别为 14:10 、14:44 和 15:08 。&#10;然而，&quot;e&quot; 只有一条访问记录，因此不能包含在答案中，最终答案是 [&quot;c&quot;,&quot;d&quot;] 。</pre>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>access_times = [[&quot;cd&quot;,&quot;1025&quot;],[&quot;ab&quot;,&quot;1025&quot;],[&quot;cd&quot;,&quot;1046&quot;],[&quot;cd&quot;,&quot;1055&quot;],[&quot;ab&quot;,&quot;1124&quot;],[&quot;ab&quot;,&quot;1120&quot;]]&#10;<strong>输出：</strong>[&quot;ab&quot;,&quot;cd&quot;]&#10;<strong>解释：</strong>&quot;ab&quot;在时间段 [10:25, 11:24] 内有三条访问记录，时间分别为 10:25 、11:20 和 11:24 。&#10;&quot;cd&quot; 在时间段 [10:25, 11:24] 内有三条访问记录，时间分别为 10:25 、10:46 和 10:55 。&#10;因此，答案是 [&quot;ab&quot;,&quot;cd&quot;] 。</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= access_times.length &lt;= 100</code></li>&#10;	<li><code>access_times[i].length == 2</code></li>&#10;	<li><code>1 &lt;= access_times[i][0].length &lt;= 10</code></li>&#10;	<li><code>access_times[i][0]</code> 仅由小写英文字母组成。</li>&#10;	<li><code>access_times[i][1].length == 4</code></li>&#10;	<li><code>access_times[i][1]</code> 采用24小时制表示时间。</li>&#10;	<li><code>access_times[i][1]</code> 仅由数字 <code>'0'</code> 到 <code>'9'</code> 组成。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 + 排序 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>高访问指一小时内至少三次访问。按员工分组后，将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>H</mi>
  <mi>H</mi>
  <mi>M</mi>
  <mi>M</mi>
</math></span> 换成当日分钟数并排序，则「存在连续三次落在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>60</mn>
</math></span> 分钟内」等价于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo>&#x2212;</mo>
  <mi>t</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo>&#x2212;</mo>
  <mn>2</mn>
  <mo stretchy="false">]</mo>
  <mo>&lt;</mo>
  <mn>60</mn>
</math></span>。</p>
<p>哈希表收集每人的时间戳，排序后做一次线性检查。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>100</mn>
</math></span>，分组与排序的开销可忽略。</p>
</blockquote>
<p>我们用一个哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span> 来存储每个员工的所有访问时间，其中键为员工的姓名，值为一个整数数组，表示该员工的所有访问时间，该时间为从当天 00:00 开始的分钟数。</p>
<p>对于每个员工，我们将其所有访问时间按照从小到大的顺序进行排序。然后我们遍历该员工的所有访问时间，如果存在连续的三个访问时间 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msub>
    <mi>t</mi>
    <mn>1</mn>
  </msub>
  <mo>,</mo>
  <msub>
    <mi>t</mi>
    <mn>2</mn>
  </msub>
  <mo>,</mo>
  <msub>
    <mi>t</mi>
    <mn>3</mn>
  </msub>
</math></span>，满足 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msub>
    <mi>t</mi>
    <mn>3</mn>
  </msub>
  <mo>&#x2212;</mo>
  <msub>
    <mi>t</mi>
    <mn>1</mn>
  </msub>
  <mo>&lt;</mo>
  <mn>60</mn>
</math></span>，则该员工为高访问员工，我们将其姓名加入答案数组中。</p>
<p>最后，返回答案数组即可。</p>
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
</math></span> 为访问记录的数量。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func findHighAccessEmployees(access_times [][]string) (ans []string) {</span></span>
<span class="line"><span>	d := map[string][]int{}</span></span>
<span class="line"><span>	for _, e := range access_times {</span></span>
<span class="line"><span>		name, s := e[0], e[1]</span></span>
<span class="line"><span>		h, _ := strconv.Atoi(s[:2])</span></span>
<span class="line"><span>		m, _ := strconv.Atoi(s[2:])</span></span>
<span class="line"><span>		t := h*60 + m</span></span>
<span class="line"><span>		d[name] = append(d[name], t)</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for name, ts := range d {</span></span>
<span class="line"><span>		sort.Ints(ts)</span></span>
<span class="line"><span>		for i := 2; i &#x3C; len(ts); i++ {</span></span>
<span class="line"><span>			if ts[i]-ts[i-2] &#x3C; 60 {</span></span>
<span class="line"><span>				ans = append(ans, name)</span></span>
<span class="line"><span>				break</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/high-access-employees" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2900-2999/2933.High-Access%20Employees/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2956" tabindex="-1">2956. 找到两个数组中的公共元素 <a class="header-anchor" href="#q-2956" aria-label="Permalink to &quot;2956. 找到两个数组中的公共元素 {#q-2956}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你两个下标从 <strong>0</strong> 开始的整数数组 <code>nums1</code> 和 <code>nums2</code> ，它们分别含有 <code>n</code> 和 <code>m</code> 个元素。请你计算以下两个数值：</p>&#10;&#10;<ul>&#10;	<li><code>answer1</code>：使得 <code>nums1[i]</code> 在 <code>nums2</code> 中出现的下标 <code>i</code> 的数量。</li>&#10;	<li><code>answer2</code>：使得 <code>nums2[i]</code> 在 <code>nums1</code> 中出现的下标 <code>i</code> 的数量。</li>&#10;</ul>&#10;&#10;<p>返回 <code>[answer1, answer2]</code>。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>nums1 = [2,3,2], nums2 = [1,2]</span></p>&#10;&#10;<p><strong>输出：</strong><span>[2,1]</span></p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<p><img src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2900-2999/2956.Find%20Common%20Elements%20Between%20Two%20Arrays/images/3488_find_common_elements_between_two_arrays-t1.gif" loading="lazy"></p>&#10;</div>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>nums1 = [4,3,2,3,1], nums2 = [2,2,5,2,3,6]</span></p>&#10;&#10;<p><strong>输出：</strong><span>[3,4]</span></p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<p><code>nums1</code> 中下标在 1，2，3 的元素在 <code>nums2</code> 中也存在。所以 <code>answer1</code> 为 3。</p>&#10;&#10;<p><code>nums2</code> 中下标在 0，1，3，4 的元素在 <code>nums1</code> 中也存在。所以 <code>answer2</code> 为 4。</p>&#10;</div>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>nums1 = [3,4,2,3], nums2 = [1,5]</span></p>&#10;&#10;<p><strong>输出：</strong><span>[0,0]</span></p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<p><code>nums1</code> 和 <code>nums2</code> 中没有相同的数字，所以答案是 [0,0]。</p>&#10;</div>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>n == nums1.length</code></li>&#10;	<li><code>m == nums2.length</code></li>&#10;	<li><code>1 &lt;= n, m &lt;= 100</code></li>&#10;	<li><code>1 &lt;= nums1[i], nums2[i] &lt;= 100</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表或数组 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>分别统计「 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mn>1</mn>
</math></span> 中值也出现在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mn>2</mn>
</math></span>」与反向的个数，是成员查询而非下标对应。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>,</mo>
  <mi>m</mi>
  <mo>&#x2264;</mo>
  <mn>100</mn>
</math></span>，先把两侧建成集合，再各扫一遍计数。</p>
<p>值域 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo>&#x2264;</mo>
  <mn>100</mn>
</math></span>，数组标记与哈希集合等价。返回二元组即可。</p>
</blockquote>
<p>我们可以用两个哈希表或数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mn>1</mn>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mn>2</mn>
</math></span> 分别记录两个数组中出现的元素。</p>
<p>接下来，我们创建一个长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 的数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mi>n</mi>
  <mi>s</mi>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mi>n</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mn>0</mn>
  <mo stretchy="false">]</mo>
</math></span> 表示 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mn>1</mn>
</math></span> 中出现在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mn>2</mn>
</math></span> 中的元素个数， <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mi>n</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mn>1</mn>
  <mo stretchy="false">]</mo>
</math></span> 表示 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mn>2</mn>
</math></span> 中出现在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mn>1</mn>
</math></span> 中的元素个数。</p>
<p>然后，我们遍历数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mn>1</mn>
</math></span> 中的每个元素 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mn>2</mn>
</math></span> 中出现过，则将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mi>n</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mn>0</mn>
  <mo stretchy="false">]</mo>
</math></span> 加一。接着，我们遍历数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mn>2</mn>
</math></span> 中的每个元素 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mn>1</mn>
</math></span> 中出现过，则将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mi>n</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mn>1</mn>
  <mo stretchy="false">]</mo>
</math></span> 加一。</p>
<p>最后，我们返回数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mi>n</mi>
  <mi>s</mi>
</math></span> 即可。</p>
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
</math></span> 分别是数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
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
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func findIntersectionValues(nums1 []int, nums2 []int) []int {</span></span>
<span class="line"><span>	s1 := [101]int{}</span></span>
<span class="line"><span>	s2 := [101]int{}</span></span>
<span class="line"><span>	for _, x := range nums1 {</span></span>
<span class="line"><span>		s1[x] = 1</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for _, x := range nums2 {</span></span>
<span class="line"><span>		s2[x] = 1</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	ans := make([]int, 2)</span></span>
<span class="line"><span>	for _, x := range nums1 {</span></span>
<span class="line"><span>		ans[0] += s2[x]</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for _, x := range nums2 {</span></span>
<span class="line"><span>		ans[1] += s1[x]</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/find-common-elements-between-two-arrays" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2900-2999/2956.Find%20Common%20Elements%20Between%20Two%20Arrays/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2964" tabindex="-1">2964. 可被整除的三元组数量 🔒 <a class="header-anchor" href="#q-2964" aria-label="Permalink to &quot;2964. 可被整除的三元组数量 🔒 {#q-2964}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre>给定一个 <b>下标从 0 开始</b> 的整数数组 <code>nums</code> 和一个整数 <code>d</code>，请返回满足 <code>i &lt; j &lt; k</code> 且 <code>(nums[i] + nums[j] + nums[k]) % d == 0</code> 的三元组 <code>(i, j, k)</code> 的数量。&#10;<p> </p>&#10;&#10;<p><b>示例 1:</b></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [3,3,4,7,8], d = 5&#10;<strong>输出：</strong>3&#10;<strong>解释：</strong>可以被5整除的三元组有：(0, 1, 2),(0, 2, 4),(1, 2, 4)。其他没有其他能被5整除的三元组。因此，答案是3。&#10;</pre>&#10;&#10;<p><b>示例 2：</b></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [3,3,3,3], d = 3&#10;<strong>输出：</strong>4&#10;<strong>解释：</strong>这里选择的任何三元组的和都是9，可以被3整除。因此，答案是所有三元组的总数，即4。&#10;</pre>&#10;&#10;<p><b>示例 3:</b></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [3,3,3,3], d = 6&#10;<strong>输出：</strong>0&#10;<strong>解释：</strong>这里选择的任何三元组的和都是9，不能被6整除。因此，答案是0。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><b>提示：</b></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>&#10;	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>&#10;	<li><code>1 &lt;= d &lt;= 10<sup>9</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 + 枚举 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>统计 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>&lt;</mo>
  <mi>j</mi>
  <mo>&lt;</mo>
  <mi>k</mi>
</math></span> 且和被 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span> 整除的三元组。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 中等时 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>3</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span> 偏慢，可枚举后两个下标，用哈希表查询已出现的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo lspace="thickmathspace" rspace="thickmathspace">mod</mo>
  <mi>d</mi>
</math></span> 的补数。</p>
<p>先加答案再把 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
  <mo lspace="thickmathspace" rspace="thickmathspace">mod</mo>
  <mi>d</mi>
</math></span> 插入，保证 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>&lt;</mo>
  <mi>j</mi>
  <mo>&lt;</mo>
  <mi>k</mi>
</math></span>。</p>
</blockquote>
<p>我们可以用哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 记录 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo lspace="thickmathspace" rspace="thickmathspace">mod</mo>
  <mi>d</mi>
</math></span> 出现的次数，然后枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span>，计算使得等式 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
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
  <mo>+</mo>
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>k</mi>
  <mo stretchy="false">]</mo>
  <mo stretchy="false">)</mo>
  <mo lspace="thickmathspace" rspace="thickmathspace">mod</mo>
  <mi>d</mi>
  <mo>=</mo>
  <mn>0</mn>
</math></span> 成立的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo lspace="thickmathspace" rspace="thickmathspace">mod</mo>
  <mi>d</mi>
</math></span> 的值，即 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>d</mi>
  <mo>&#x2212;</mo>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
  <mo>+</mo>
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>k</mi>
  <mo stretchy="false">]</mo>
  <mo stretchy="false">)</mo>
  <mo lspace="thickmathspace" rspace="thickmathspace">mod</mo>
  <mi>d</mi>
  <mo stretchy="false">)</mo>
  <mo lspace="thickmathspace" rspace="thickmathspace">mod</mo>
  <mi>d</mi>
</math></span>，并将其出现次数累加到答案中。然后我们将 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
  <mo lspace="thickmathspace" rspace="thickmathspace">mod</mo>
  <mi>d</mi>
</math></span> 的出现次数加一。继续枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span>，直到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span> 到达数组末尾。</p>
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
</math></span> 是数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func divisibleTripletCount(nums []int, d int) (ans int) {</span></span>
<span class="line"><span>	n := len(nums)</span></span>
<span class="line"><span>	cnt := map[int]int{}</span></span>
<span class="line"><span>	for j := 0; j &#x3C; n; j++ {</span></span>
<span class="line"><span>		for k := j + 1; k &#x3C; n; k++ {</span></span>
<span class="line"><span>			x := (d - (nums[j]+nums[k])%d) % d</span></span>
<span class="line"><span>			ans += cnt[x]</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		cnt[nums[j]%d]++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/number-of-divisible-triplet-sums" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2900-2999/2964.Number%20of%20Divisible%20Triplet%20Sums/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2975" tabindex="-1">2975. 移除栅栏得到的正方形田地的最大面积 <a class="header-anchor" href="#q-2975" aria-label="Permalink to &quot;2975. 移除栅栏得到的正方形田地的最大面积 {#q-2975}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、枚举</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>有一个大型的 <code>(m - 1) x (n - 1)</code> 矩形田地，其两个对角分别是 <code>(1, 1)</code> 和 <code>(m, n)</code> ，田地内部有一些水平栅栏和垂直栅栏，分别由数组 <code>hFences</code> 和 <code>vFences</code> 给出。</p>&#10;&#10;<p>水平栅栏为坐标 <code>(hFences[i], 1)</code> 到 <code>(hFences[i], n)</code>，垂直栅栏为坐标 <code>(1, vFences[i])</code> 到 <code>(m, vFences[i])</code> 。</p>&#10;&#10;<p>返回通过<strong> 移除 </strong>一些栅栏（<strong>可能不移除</strong>）所能形成的最大面积的<strong> 正方形 </strong>田地的面积，或者如果无法形成正方形田地则返回 <code>-1</code>。</p>&#10;&#10;<p>由于答案可能很大，所以请返回结果对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 后的值。</p>&#10;&#10;<p><strong>注意：</strong>田地外围两个水平栅栏（坐标 <code>(1, 1)</code> 到 <code>(1, n)</code> 和坐标 <code>(m, 1)</code> 到 <code>(m, n)</code> ）以及两个垂直栅栏（坐标 <code>(1, 1)</code> 到 <code>(m, 1)</code> 和坐标 <code>(1, n)</code> 到 <code>(m, n)</code> ）所包围。这些栅栏<strong> 不能</strong> 被移除。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2900-2999/2975.Maximum%20Square%20Area%20by%20Removing%20Fences%20From%20a%20Field/images/screenshot-from-2023-11-05-22-40-25.png" loading="lazy"></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>m = 4, n = 3, hFences = [2,3], vFences = [2]&#10;<strong>输出：</strong>4&#10;<strong>解释：</strong>移除位于 2 的水平栅栏和位于 2 的垂直栅栏将得到一个面积为 4 的正方形田地。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2900-2999/2975.Maximum%20Square%20Area%20by%20Removing%20Fences%20From%20a%20Field/images/maxsquareareaexample1.png" loading="lazy"></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>m = 6, n = 7, hFences = [2], vFences = [4]&#10;<strong>输出：</strong>-1&#10;<strong>解释：</strong>可以证明无法通过移除栅栏形成正方形田地。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>3 &lt;= m, n &lt;= 10<sup>9</sup></code></li>&#10;	<li><code>1 &lt;= hFences.length, vFences.length &lt;= 600</code></li>&#10;	<li><code>1 &lt; hFences[i] &lt; m</code></li>&#10;	<li><code>1 &lt; vFences[i] &lt; n</code></li>&#10;	<li><code>hFences</code> 和 <code>vFences</code> 中的元素是唯一的。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：枚举 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>正方形要求某两条横栏间距等于某两条纵栏间距（含边界 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span> 与 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span>、 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span>）。栏数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo>&#x2264;</mo>
  <mn>600</mn>
</math></span>，枚举一对横栏、一对纵栏可行。先把所有横距、纵距分别投入集合，再取交集的最大元素。</p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mo>,</mo>
  <mi>n</mi>
</math></span> 本身可达 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mn>10</mn>
    <mn>9</mn>
  </msup>
</math></span>，不能建网格。无公共距则返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo>&#x2212;</mo>
  <mn>1</mn>
</math></span>，否则平方取模。</p>
</blockquote>
<p>我们可以枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">hFences</mtext>
</math></span> 中的任意两条水平栅栏 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>b</mi>
</math></span>，计算 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>b</mi>
</math></span> 之间的距离 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span>，记录在哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>h</mi>
  <mi>s</mi>
</math></span> 中，然后枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">vFences</mtext>
</math></span> 中的任意两条垂直栅栏 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span>，计算 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span> 之间的距离 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span>，记录在哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
  <mi>s</mi>
</math></span> 中，最后遍历哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>h</mi>
  <mi>s</mi>
</math></span>，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>h</mi>
  <mi>s</mi>
</math></span> 中的某个距离 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span> 在哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
  <mi>s</mi>
</math></span> 中也存在，那么说明存在一个正方形田地，其边长为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span>，面积为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mi>d</mi>
    <mn>2</mn>
  </msup>
</math></span>，我们只需要取最大的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>d</mi>
</math></span>，求 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mi>d</mi>
    <mn>2</mn>
  </msup>
  <mo lspace="thickmathspace" rspace="thickmathspace">mod</mo>
  <msup>
    <mn>10</mn>
    <mn>9</mn>
  </msup>
  <mo>+</mo>
  <mn>7</mn>
</math></span> 即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>h</mi>
    <mn>2</mn>
  </msup>
  <mo>+</mo>
  <msup>
    <mi>v</mi>
    <mn>2</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>h</mi>
    <mn>2</mn>
  </msup>
  <mo>+</mo>
  <msup>
    <mi>v</mi>
    <mn>2</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>h</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>v</mi>
</math></span> 分别是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">hFences</mtext>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">vFences</mtext>
</math></span> 的长度。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func maximizeSquareArea(m int, n int, hFences []int, vFences []int) int {</span></span>
<span class="line"><span>	f := func(nums []int, k int) map[int]bool {</span></span>
<span class="line"><span>		nums = append(nums, 1, k)</span></span>
<span class="line"><span>		sort.Ints(nums)</span></span>
<span class="line"><span>		s := map[int]bool{}</span></span>
<span class="line"><span>		for i := 0; i &#x3C; len(nums); i++ {</span></span>
<span class="line"><span>			for j := 0; j &#x3C; i; j++ {</span></span>
<span class="line"><span>				s[nums[i]-nums[j]] = true</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		return s</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	hs := f(hFences, m)</span></span>
<span class="line"><span>	vs := f(vFences, n)</span></span>
<span class="line"><span>	ans := 0</span></span>
<span class="line"><span>	for h := range hs {</span></span>
<span class="line"><span>		if vs[h] {</span></span>
<span class="line"><span>			ans = max(ans, h)</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	if ans > 0 {</span></span>
<span class="line"><span>		return ans * ans % (1e9 + 7)</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return -1</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/maximum-square-area-by-removing-fences-from-a-field" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2900-2999/2975.Maximum%20Square%20Area%20by%20Removing%20Fences%20From%20a%20Field/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-2996" tabindex="-1">2996. 大于等于顺序前缀和的最小缺失整数 <a class="header-anchor" href="#q-2996" aria-label="Permalink to &quot;2996. 大于等于顺序前缀和的最小缺失整数 {#q-2996}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、排序</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 。</p>&#10;&#10;<p>如果一个前缀 <code>nums[0..i]</code> 满足对于 <code>1 &lt;= j &lt;= i</code> 的所有元素都有 <code>nums[j] = nums[j - 1] + 1</code> ，那么我们称这个前缀是一个 <strong>顺序前缀</strong> 。特殊情况是，只包含 <code>nums[0]</code> 的前缀也是一个 <strong>顺序前缀</strong> 。</p>&#10;&#10;<p>请你返回 <code>nums</code> 中没有出现过的 <strong>最小</strong> 整数 <code>x</code> ，满足 <code>x</code> 大于等于 <strong>最长</strong> 顺序前缀的和。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>nums = [1,2,3,2,5]&#10;<b>输出：</b>6&#10;<b>解释：</b>nums 的最长顺序前缀是 [1,2,3] ，和为 6 ，6 不在数组中，所以 6 是大于等于最长顺序前缀和的最小整数。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [3,4,5,1,12,14,13]&#10;<b>输出：</b>15&#10;<b>解释：</b>nums 的最长顺序前缀是 [3,4,5] ，和为 12 ，12、13 和 14 都在数组中，但 15 不在，所以 15 是大于等于最长顺序前缀和的最小整数。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums.length &lt;= 50</code></li>&#10;	<li><code>1 &lt;= nums[i] &lt;= 50</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：模拟 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>最长顺序前缀是从下标 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>0</mn>
</math></span> 起的连续递增段，其和为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>，再找不在数组中的最小 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo>&#x2265;</mo>
  <mi>s</mi>
</math></span> 的整数。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>50</mn>
</math></span>，先扫描前缀和，再用集合判断 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mo>,</mo>
  <mi>s</mi>
  <mo>+</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mo>&#x2026;</mo>
</math></span> 是否出现。</p>
<p>值域很小，线性递增即可碰到缺口。</p>
</blockquote>
<p>我们先求出数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 的最长顺序前缀和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>，然后从 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 开始枚举整数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 不在数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 中，那么 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 就是答案。</p>
<p>由于题目中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo>&#x2264;</mo>
  <mn>50</mn>
</math></span>，我们可以用一个长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>51</mn>
</math></span> 的数组（或者哈希表）来记录数组中出现过的整数，从而快速判断一个整数是否在数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 中。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>+</mo>
  <mi>M</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>M</mi>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 是数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 的长度，而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>M</mi>
</math></span> 是数组元素的上限，本题中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>M</mi>
  <mo>=</mo>
  <mn>51</mn>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func missingInteger(nums []int) int {</span></span>
<span class="line"><span>	s := nums[0]</span></span>
<span class="line"><span>	for j := 1; j &#x3C; len(nums) &#x26;&#x26; nums[j] == nums[j-1]+1; j++ {</span></span>
<span class="line"><span>		s += nums[j]</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>	const m = 51</span></span>
<span class="line"><span>	st := make([]bool, m)</span></span>
<span class="line"><span>	for _, x := range nums {</span></span>
<span class="line"><span>		st[x] = true</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>	for s &#x3C; m &#x26;&#x26; st[s] {</span></span>
<span class="line"><span>		s++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return s</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/smallest-missing-integer-greater-than-sequential-prefix-sum" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/2900-2999/2996.Smallest%20Missing%20Integer%20Greater%20Than%20Sequential%20Prefix%20Sum/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-3005" tabindex="-1">3005. 最大频率元素计数 <a class="header-anchor" href="#q-3005" aria-label="Permalink to &quot;3005. 最大频率元素计数 {#q-3005}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个由 <strong>正整数 </strong>组成的数组 <code>nums</code> 。</p>&#10;&#10;<p>返回数组 <code>nums</code> 中所有具有 <strong>最大 </strong>频率的元素的 <strong>总频率 </strong>。</p>&#10;&#10;<p>元素的 <strong>频率 </strong>是指该元素在数组中出现的次数。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [1,2,2,3,1,4]&#10;<strong>输出：</strong>4&#10;<strong>解释：</strong>元素 1 和 2 的频率为 2 ，是数组中的最大频率。&#10;因此具有最大频率的元素在数组中的数量是 4 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [1,2,3,4,5]&#10;<strong>输出：</strong>5&#10;<strong>解释：</strong>数组中的所有元素的频率都为 1 ，是最大频率。&#10;因此具有最大频率的元素在数组中的数量是 5 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums.length &lt;= 100</code></li>&#10;	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>100</mn>
</math></span>，统计频次后按定义求和即可。需要的是「达到最高频次的那些元素的频次之和」，而非这样的元素种类数。</p>
<p>先得到每个值的出现次数，再取最大值 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">mx</mtext>
</math></span>，最后把所有等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">mx</mtext>
</math></span> 的次数相加。</p>
<p>一次计数、一次扫描最大值即可，哈希表或数组均可。</p>
</blockquote>
<p>我们可以用一个哈希表或数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 记录每个元素出现的次数。</p>
<p>然后我们遍历 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span>，找到出现次数最多的元素，记其出现次数为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>x</mi>
</math></span>，累加出现次数等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>x</mi>
</math></span> 的元素的出现次数，即为答案。</p>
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
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func maxFrequencyElements(nums []int) (ans int) {</span></span>
<span class="line"><span>	cnt := [101]int{}</span></span>
<span class="line"><span>	for _, x := range nums {</span></span>
<span class="line"><span>		cnt[x]++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	mx := -1</span></span>
<span class="line"><span>	for _, x := range cnt {</span></span>
<span class="line"><span>		if mx &#x3C; x {</span></span>
<span class="line"><span>			mx, ans = x, x</span></span>
<span class="line"><span>		} else if mx == x {</span></span>
<span class="line"><span>			ans += x</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/count-elements-with-maximum-frequency" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/3000-3099/3005.Count%20Elements%20With%20Maximum%20Frequency/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-3020" tabindex="-1">3020. 子集中元素的最大数量 <a class="header-anchor" href="#q-3020" aria-label="Permalink to &quot;3020. 子集中元素的最大数量 {#q-3020}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、枚举</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个<strong> 正整数 </strong>数组 <code>nums</code> 。</p>&#10;&#10;<p>你需要从数组中选出一个满足下述条件的<span>子集</span>：</p>&#10;&#10;<ul>&#10;	<li>你可以将选中的元素放置在一个下标从 <strong>0</strong> 开始的数组中，并使其遵循以下模式：<code>[x, x<sup>2</sup>, x<sup>4</sup>, ..., x<sup>k/2</sup>, x<sup>k</sup>, x<sup>k/2</sup>, ..., x<sup>4</sup>, x<sup>2</sup>, x]</code>（<strong>注意</strong>，<code>k</code> 可以是任何 <strong>非负</strong> 的 2 的幂）。例如，<code>[2, 4, 16, 4, 2]</code> 和 <code>[3, 9, 3]</code> 都符合这一模式，而 <code>[2, 4, 8, 4, 2]</code> 则不符合。</li>&#10;</ul>&#10;&#10;<p>返回满足这些条件的子集中，元素数量的 <strong>最大值 </strong><em>。</em></p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [5,4,1,2,2]&#10;<strong>输出：</strong>3&#10;<strong>解释：</strong>选择子集 {4,2,2} ，将其放在数组 [2,4,2] 中，它遵循该模式，且 2<sup>2</sup> == 4 。因此答案是 3 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [1,3,2,4]&#10;<strong>输出：</strong>1&#10;<strong>解释：</strong>选择子集 {1}，将其放在数组 [1] 中，它遵循该模式。因此答案是 1 。注意我们也可以选择子集 {2} 、{4} 或 {3} ，可能存在多个子集都能得到相同的答案。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表 + 枚举 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>子集须排成 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>,</mo>
  <msup>
    <mi>x</mi>
    <mn>2</mn>
  </msup>
  <mo>,</mo>
  <msup>
    <mi>x</mi>
    <mn>4</mn>
  </msup>
  <mo>,</mo>
  <mo>&#x2026;</mo>
  <mo>,</mo>
  <msup>
    <mi>x</mi>
    <mrow data-mjx-texclass="ORD">
      <msup>
        <mn>2</mn>
        <mrow data-mjx-texclass="ORD">
          <mi>k</mi>
        </mrow>
      </msup>
    </mrow>
  </msup>
  <mo>,</mo>
  <mo>&#x2026;</mo>
  <mo>,</mo>
  <msup>
    <mi>x</mi>
    <mn>4</mn>
  </msup>
  <mo>,</mo>
  <msup>
    <mi>x</mi>
    <mn>2</mn>
  </msup>
  <mo>,</mo>
  <mi>x</mi>
</math></span>，长度为奇数， <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <msup>
    <mn>10</mn>
    <mn>5</mn>
  </msup>
</math></span>。枚举所有子集不可行。</p>
<p>链由反复平方确定，中间元素只出现一次，其余每个值需要偶数次。从每个 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 沿平方走，直到次数不足 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span>。</p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>=</mo>
  <mn>1</mn>
</math></span> 的平方链退化，单独按「尽量取奇数长度」处理。哈希表提供 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span> 次数查询。</p>
</blockquote>
<p>我们用一个哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 记录数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 中每个元素出现的次数。对于每个元素 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span>，我们可以将其不断平方，直到其值在哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 中的出现次数小于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 为止。此时，我们判断 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 在哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 中的出现次数是否为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>1</mn>
</math></span>，如果是则说明 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
</math></span> 仍然可以被选入子集中，否则我们需要从子集中删除一个元素，确保子集个数为奇数。然后我们更新答案。继续枚举下一个元素。</p>
<p>注意我们需要特殊处理 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>x</mi>
  <mo>=</mo>
  <mn>1</mn>
</math></span> 的情况。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#xD7;</mo>
  <mi>log</mi>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mi>log</mi>
  <mo data-mjx-texclass="NONE">&#x2061;</mo>
  <mi>M</mi>
  <mo stretchy="false">)</mo>
</math></span>，空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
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
</math></span> 的长度和数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mi>u</mi>
  <mi>m</mi>
  <mi>s</mi>
</math></span> 中的最大值。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func maximumLength(nums []int) (ans int) {</span></span>
<span class="line"><span>	cnt := map[int]int{}</span></span>
<span class="line"><span>	for _, x := range nums {</span></span>
<span class="line"><span>		cnt[x]++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	ans = cnt[1] - (cnt[1]%2 ^ 1)</span></span>
<span class="line"><span>	delete(cnt, 1)</span></span>
<span class="line"><span>	for x := range cnt {</span></span>
<span class="line"><span>		t := 0</span></span>
<span class="line"><span>		for cnt[x] > 1 {</span></span>
<span class="line"><span>			x = x * x</span></span>
<span class="line"><span>			t += 2</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		if cnt[x] > 0 {</span></span>
<span class="line"><span>			t += 1</span></span>
<span class="line"><span>		} else {</span></span>
<span class="line"><span>			t -= 1</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		ans = max(ans, t)</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/find-the-maximum-number-of-elements-in-subset" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/3000-3099/3020.Find%20the%20Maximum%20Number%20of%20Elements%20in%20Subset/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-3039" tabindex="-1">3039. 进行操作使字符串为空 <a class="header-anchor" href="#q-3039" aria-label="Permalink to &quot;3039. 进行操作使字符串为空 {#q-3039}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、计数、排序</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个字符串 <code>s</code> 。</p>&#10;&#10;<p>请你进行以下操作直到 <code>s</code> 为 <strong>空</strong> ：</p>&#10;&#10;<ul>&#10;	<li>每次操作 <strong>依次</strong> 遍历 <code>'a'</code> 到 <code>'z'</code>，如果当前字符出现在 <code>s</code> 中，那么删除出现位置 <strong>最早</strong> 的该字符（如果存在的话）。</li>&#10;</ul>&#10;&#10;<p>例如，最初 <code>s = &quot;aabcbbca&quot;</code>。我们执行下述操作：</p>&#10;&#10;<ul>&#10;	<li>移除下划线的字符  <code>s = &quot;<u><strong>a</strong></u>a<u><strong>bc</strong></u>bbca&quot;</code>。结果字符串为 <code>s = &quot;abbca&quot;</code>。</li>&#10;	<li>移除下划线的字符  <code>s = &quot;<u><strong>ab</strong></u>b<u><strong>c</strong></u>a&quot;</code>。结果字符串为 <code>s = &quot;ba&quot;</code>。</li>&#10;	<li>移除下划线的字符  <code>s = &quot;<u><strong>ba</strong></u>&quot;</code>。结果字符串为 <code>s = &quot;&quot;</code>。</li>&#10;</ul>&#10;&#10;<p>请你返回进行 <strong>最后</strong> 一次操作 <strong>之前</strong> 的字符串<em> </em><code>s</code><em> </em>。在上面的例子中，答案是 <code>&quot;ba&quot;</code>。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>s = &quot;aabcbbca&quot;&#10;<b>输出：</b>&quot;ba&quot;&#10;<b>解释：</b>已经在题目描述中解释。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<b>输入：</b>s = &quot;abcd&quot;&#10;<b>输出：</b>&quot;abcd&quot;&#10;<b>解释：</b>我们进行以下操作：&#10;- 删除 s = &quot;<em><strong>abcd</strong></em>&quot; 中加粗加斜字符，得到字符串 s = &quot;&quot; 。&#10;进行最后一次操作之前的字符串为 &quot;abcd&quot; 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 5 * 10<sup>5</sup></code></li>&#10;	<li><code>s</code> 只包含小写英文字母。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表或数组 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>每轮删除每种字符的第一次出现，问最后一轮删掉的字符按原顺序组成的串。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>5</mn>
  <mo>&#xD7;</mo>
  <msup>
    <mn>10</mn>
    <mn>5</mn>
  </msup>
</math></span>。</p>
<p>最后一轮删除的，恰是出现次数等于全局最大次数的那些字符，且取它们各自最后一次出现。</p>
<p>统计频次与最后位置后，按原串顺序收集「频次为最大且位于最后一次出现」的字符。</p>
</blockquote>
<p>我们用一个哈希表或数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span> 记录字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 中每个字符的出现次数，用一个哈希表或数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>l</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>t</mi>
</math></span> 记录字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 中每个字符最后一次出现的位置。字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 中出现次数最多的字符的出现次数记为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>x</mi>
</math></span>。</p>
<p>然后我们遍历字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>，如果当前字符的出现次数等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>x</mi>
</math></span> 且当前字符所在位置等于该字符最后一次出现的位置，那么我们将当前字符加入答案中。</p>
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
  <mi>s</mi>
</math></span> 的长度，而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi mathvariant="normal">&#x3A3;</mi>
</math></span> 是字符集，本题中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi mathvariant="normal">&#x3A3;</mi>
</math></span> 为小写英文字母。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func lastNonEmptyString(s string) string {</span></span>
<span class="line"><span>	cnt := [26]int{}</span></span>
<span class="line"><span>	last := [26]int{}</span></span>
<span class="line"><span>	mx := 0</span></span>
<span class="line"><span>	for i, c := range s {</span></span>
<span class="line"><span>		c -= 'a'</span></span>
<span class="line"><span>		cnt[c]++</span></span>
<span class="line"><span>		last[c] = i</span></span>
<span class="line"><span>		mx = max(mx, cnt[c])</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	ans := []rune{}</span></span>
<span class="line"><span>	for i, c := range s {</span></span>
<span class="line"><span>		if cnt[c-'a'] == mx &#x26;&#x26; last[c-'a'] == i {</span></span>
<span class="line"><span>			ans = append(ans, c)</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return string(ans)</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/apply-operations-to-make-string-empty" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/3000-3099/3039.Apply%20Operations%20to%20Make%20String%20Empty/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-3046" tabindex="-1">3046. 分割数组 <a class="header-anchor" href="#q-3046" aria-label="Permalink to &quot;3046. 分割数组 {#q-3046}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个长度为 <strong>偶数 </strong>的整数数组 <code>nums</code> 。你需要将这个数组分割成 <code>nums1</code> 和 <code>nums2</code> 两部分，要求：</p>&#10;&#10;<ul>&#10;	<li><code>nums1.length == nums2.length == nums.length / 2</code> 。</li>&#10;	<li><code>nums1</code> 应包含 <strong>互不相同</strong><strong> </strong>的元素。</li>&#10;	<li><code>nums2</code>也应包含<strong> 互不相同</strong> 的元素。</li>&#10;</ul>&#10;&#10;<p>如果能够分割数组就返回 <code>true</code> ，否则返回 <code>false</code> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [1,1,2,2,3,4]&#10;<strong>输出：</strong>true&#10;<strong>解释：</strong>分割 nums 的可行方案之一是 nums1 = [1,2,3] 和 nums2 = [1,2,4] 。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<pre>&#10;<strong>输入：</strong>nums = [1,1,1,1]&#10;<strong>输出：</strong>false&#10;<strong>解释：</strong>分割 nums 的唯一可行方案是 nums1 = [1,1] 和 nums2 = [1,1] 。但 nums1 和 nums2 都不是由互不相同的元素构成。因此，返回 false 。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= nums.length &lt;= 100</code></li>&#10;	<li><code>nums.length % 2 == 0</code></li>&#10;	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>把数组分成两个等长子集，各自元素互异。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>100</mn>
</math></span>。</p>
<p>每个值最多出现两次，才能分别放进两个子集；出现三次则必在某一侧重复。</p>
<p>因此只需看最大频次是否小于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
</math></span>。</p>
</blockquote>
<p>根据题意，我们需要将数组分成两部分，每部分的元素都是互不相同的。因此，我们可以统计数组中每个元素的出现次数，如果某个元素出现的次数大于等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
</math></span> 次，那么就无法满足题意。否则，我们可以将数组分成两部分。</p>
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
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func isPossibleToSplit(nums []int) bool {</span></span>
<span class="line"><span>	cnt := [101]int{}</span></span>
<span class="line"><span>	for _, x := range nums {</span></span>
<span class="line"><span>		cnt[x]++</span></span>
<span class="line"><span>		if cnt[x] >= 3 {</span></span>
<span class="line"><span>			return false</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return true</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/split-the-array" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/3000-3099/3046.Split%20the%20Array/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-3071" tabindex="-1">3071. 在矩阵上写出字母 Y 所需的最少操作次数 <a class="header-anchor" href="#q-3071" aria-label="Permalink to &quot;3071. 在矩阵上写出字母 Y 所需的最少操作次数 {#q-3071}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、计数、矩阵</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个下标从 <strong>0</strong> 开始、大小为 <code>n x n</code> 的矩阵 <code>grid</code> ，其中 <code>n</code> 为奇数，且 <code>grid[r][c]</code> 的值为 <code>0</code> 、<code>1</code> 或 <code>2</code> 。</p>&#10;&#10;<p>如果一个单元格属于以下三条线中的任一一条，我们就认为它是字母 <strong>Y</strong> 的一部分：</p>&#10;&#10;<ul>&#10;	<li>从左上角单元格开始到矩阵中心单元格结束的对角线。</li>&#10;	<li>从右上角单元格开始到矩阵中心单元格结束的对角线。</li>&#10;	<li>从中心单元格开始到矩阵底部边界结束的垂直线。</li>&#10;</ul>&#10;&#10;<p>当且仅当满足以下全部条件时，可以判定矩阵上写有字母 <strong>Y </strong>：</p>&#10;&#10;<ul>&#10;	<li>属于 Y 的所有单元格的值相等。</li>&#10;	<li>不属于 Y 的所有单元格的值相等。</li>&#10;	<li>属于 Y 的单元格的值与不属于Y的单元格的值不同。</li>&#10;</ul>&#10;&#10;<p>每次操作你可以将任意单元格的值改变为 <code>0</code> 、<code>1</code> 或 <code>2</code> 。返回在矩阵上写出字母 Y 所需的 <strong>最少 </strong>操作次数。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3000-3099/3071.Minimum%20Operations%20to%20Write%20the%20Letter%20Y%20on%20a%20Grid/images/y2.png" loading="lazy">&#10;<pre>&#10;<strong>输入：</strong>grid = [[1,2,2],[1,1,0],[0,1,0]]&#10;<strong>输出：</strong>3&#10;<strong>解释：</strong>将在矩阵上写出字母 Y 需要执行的操作用蓝色高亮显示。操作后，所有属于 Y 的单元格（加粗显示）的值都为 1 ，而不属于 Y 的单元格的值都为 0 。&#10;可以证明，写出 Y 至少需要进行 3 次操作。&#10;</pre>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3000-3099/3071.Minimum%20Operations%20to%20Write%20the%20Letter%20Y%20on%20a%20Grid/images/y3.png" loading="lazy">&#10;<pre>&#10;<strong>输入：</strong>grid = [[0,1,0,1,0],[2,1,0,1,2],[2,2,2,0,1],[2,2,2,2,2],[2,1,2,2,2]]&#10;<strong>输出：</strong>12&#10;<strong>解释：</strong>将在矩阵上写出字母 Y 需要执行的操作用蓝色高亮显示。操作后，所有属于 Y 的单元格（加粗显示）的值都为 0 ，而不属于 Y 的单元格的值都为 2 。&#10;可以证明，写出 Y 至少需要进行 12 次操作。&#10;</pre>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>3 &lt;= n &lt;= 49</code></li>&#10;	<li><code>n == grid.length == grid[i].length</code></li>&#10;	<li><code>0 &lt;= grid[i][j] &lt;= 2</code></li>&#10;	<li><code>n</code> 为奇数。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>把 Y 上的格子写成同一值 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
</math></span>，其余格子写成另一值 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>b</mi>
  <mo>&#x2260;</mo>
  <mi>a</mi>
</math></span>，求最少改写。 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>49</mn>
</math></span> 且为奇数，Y 的几何形状固定。</p>
<p>每种颜色在 Y 内、Y 外的计数确定后， <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mo>,</mo>
  <mi>b</mi>
</math></span> 只有 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
  <mo>&#xD7;</mo>
  <mn>2</mn>
</math></span> 种搭配，改写次数为总格数减去保留的两色计数。</p>
<p>一遍区分 Y 与非 Y 并计数，再枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
  <mo>&#x2260;</mo>
  <mi>j</mi>
</math></span> 取最小 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <msup>
    <mi>n</mi>
    <mn>2</mn>
  </msup>
  <mo>&#x2212;</mo>
  <msub>
    <mtext mathvariant="italic">cnt</mtext>
    <mn>1</mn>
  </msub>
  <mo stretchy="false">[</mo>
  <mi>i</mi>
  <mo stretchy="false">]</mo>
  <mo>&#x2212;</mo>
  <msub>
    <mtext mathvariant="italic">cnt</mtext>
    <mn>2</mn>
  </msub>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
</math></span>。</p>
</blockquote>
<p>我们用两个长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>3</mn>
</math></span> 的数组 <code v-pre>cnt1</code> 和 <code v-pre>cnt2</code> 分别记录属于 <code v-pre>Y</code> 的单元格和不属于 <code v-pre>Y</code> 的单元格的值的个数。然后我们枚举 <code v-pre>i</code> 和 <code v-pre>j</code>，分别表示属于 <code v-pre>Y</code> 的单元格和不属于 <code v-pre>Y</code> 的单元格的值，计算出最少操作次数。</p>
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
</math></span> 是矩阵的大小。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func minimumOperationsToWriteY(grid [][]int) int {</span></span>
<span class="line"><span>	n := len(grid)</span></span>
<span class="line"><span>	cnt1 := [3]int{}</span></span>
<span class="line"><span>	cnt2 := [3]int{}</span></span>
<span class="line"><span>	for i, row := range grid {</span></span>
<span class="line"><span>		for j, x := range row {</span></span>
<span class="line"><span>			a := i == j &#x26;&#x26; i &#x3C;= n/2</span></span>
<span class="line"><span>			b := i+j == n-1 &#x26;&#x26; i &#x3C;= n/2</span></span>
<span class="line"><span>			c := j == n/2 &#x26;&#x26; i >= n/2</span></span>
<span class="line"><span>			if a || b || c {</span></span>
<span class="line"><span>				cnt1[x]++</span></span>
<span class="line"><span>			} else {</span></span>
<span class="line"><span>				cnt2[x]++</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	ans := n * n</span></span>
<span class="line"><span>	for i := 0; i &#x3C; 3; i++ {</span></span>
<span class="line"><span>		for j := 0; j &#x3C; 3; j++ {</span></span>
<span class="line"><span>			if i != j {</span></span>
<span class="line"><span>				ans = min(ans, n*n-cnt1[i]-cnt2[j])</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/minimum-operations-to-write-the-letter-y-on-a-grid" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/3000-3099/3071.Minimum%20Operations%20to%20Write%20the%20Letter%20Y%20on%20a%20Grid/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-3078" tabindex="-1">3078. 矩阵中的字母数字模式匹配 I 🔒 <a class="header-anchor" href="#q-3078" aria-label="Permalink to &quot;3078. 矩阵中的字母数字模式匹配 I 🔒 {#q-3078}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：数组、哈希表、字符串、矩阵</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定一个二维整数矩阵 <code>board</code> 和一个二维字符矩阵 <code>pattern</code>。其中 <code>0 &lt;= board[r][c] &lt;= 9</code> 并且 <code>pattern</code> 的每个元素是一个数字或一个小写英文字母。</p>&#10;&#10;<p>你的任务是找到 <strong>匹配</strong> <code>board</code> 的子矩阵 <code>pattern</code>。</p>&#10;&#10;<p>如果我们能用一些数字（每个 <strong>不同</strong> 的字母对应 <strong>不同</strong> 的数字）替换 <code>pattern</code> 中包含的字母使得结果矩阵与整数矩阵 <code>part</code> 相同，我们称整数矩阵 <code>part</code> 与 <code>pattern</code> 匹配。换句话说，</p>&#10;&#10;<ul>&#10;	<li>这两个矩阵具有相同的维数。</li>&#10;	<li>如果 <code>pattern[r][c]</code> 是一个数字，那么 <code>part[r][c]</code> 必须是 <strong>相同的</strong> 数字。</li>&#10;	<li>如果 <code>pattern[r][c]</code> 是一个字母 <code>x</code>：&#10;	<ul>&#10;		<li>对于每个 <code>pattern[i][j] == x</code>，<code>part[i][j]</code> 一定与 <code>part[r][c]</code> <strong>相同</strong>。</li>&#10;		<li>对于每个 <code>pattern[i][j] != x</code>，<code>part[i][j]</code> 一定与 <code>part[r][c]</code> <strong>不同</strong>。<span> </span></li>&#10;	</ul>&#10;	</li>&#10;</ul>&#10;&#10;<p>返回一个长度为<em> </em><code>2</code> 的数组，包含匹配 <code>pattern</code> 的 <code>board</code> 的子矩阵左上角的行号和列号。如果有多个这样的子矩阵，返回行号更小的子矩阵。如果依然有多个，则返回列号更小的子矩阵。如果没有符合的答案，返回 <code>[-1, -1]</code>。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<div>&#10;<table>&#10;	<tbody>&#10;		<tr>&#10;			<td>1</td>&#10;			<td>2</td>&#10;			<td>2</td>&#10;		</tr>&#10;		<tr>&#10;			<td>2</td>&#10;			<td>2</td>&#10;			<td>3</td>&#10;		</tr>&#10;		<tr>&#10;			<td>2</td>&#10;			<td>3</td>&#10;			<td>3</td>&#10;		</tr>&#10;	</tbody>&#10;</table>&#10;&#10;<table>&#10;	<tbody>&#10;		<tr>&#10;			<td>a</td>&#10;			<td>b</td>&#10;		</tr>&#10;		<tr>&#10;			<td>b</td>&#10;			<td>b</td>&#10;		</tr>&#10;	</tbody>&#10;</table>&#10;</div>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>board = [[1,2,2],[2,2,3],[2,3,3]], pattern = [&quot;ab&quot;,&quot;bb&quot;]</span></p>&#10;&#10;<p><strong>输出：</strong><span>[0,0]</span></p>&#10;&#10;<p><strong>解释：</strong>如果我们考虑这个映射：<code>&quot;a&quot; -> 1</code> 并且 <code>&quot;b&quot; -> 2</code>；左上角为 <code>(0,0)</code> 的子矩阵与上面的矩阵中加粗的相匹配。</p>&#10;&#10;<p>注意左上角为 <code>(1,1)</code> 的子矩阵同样匹配，但它在另一个之后出现，所以我们返回 <code>[0,0]</code>。</p>&#10;</div>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<div>&#10;<table>&#10;	<tbody>&#10;		<tr>&#10;			<td>1</td>&#10;			<td>1</td>&#10;			<td>2</td>&#10;		</tr>&#10;		<tr>&#10;			<td>3</td>&#10;			<td>3</td>&#10;			<td>4</td>&#10;		</tr>&#10;		<tr>&#10;			<td>6</td>&#10;			<td>6</td>&#10;			<td>6</td>&#10;		</tr>&#10;	</tbody>&#10;</table>&#10;&#10;<table>&#10;	<tbody>&#10;		<tr>&#10;			<td>a</td>&#10;			<td>b</td>&#10;		</tr>&#10;		<tr>&#10;			<td>6</td>&#10;			<td>6</td>&#10;		</tr>&#10;	</tbody>&#10;</table>&#10;</div>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>board = [[1,1,2],[3,3,4],[6,6,6]], pattern = [&quot;ab&quot;,&quot;66&quot;]</span></p>&#10;&#10;<p><strong>输出：</strong><span>[1,1]</span></p>&#10;&#10;<p><strong>解释：</strong>如果我们考虑这个映射：<code>&quot;a&quot; -> 3</code> 并且 <code>&quot;b&quot; -> 4</code>；左上角为 <code>(1,1)</code> 的子矩阵与上面的矩阵中加粗的匹配。</p>&#10;&#10;<p>注意 <code>&quot;a&quot;</code> 和 <code>&quot;b&quot;</code> 对应的值必须不同，左上角为 <code>(1,0)</code> 的子矩阵不匹配。因此，我们返回 <code>[1,1]</code>。</p>&#10;</div>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<div>&#10;<table>&#10;	<tbody>&#10;		<tr>&#10;			<td>1</td>&#10;			<td>2</td>&#10;		</tr>&#10;		<tr>&#10;			<td>2</td>&#10;			<td>1</td>&#10;		</tr>&#10;	</tbody>&#10;</table>&#10;&#10;<table>&#10;	<tbody>&#10;		<tr>&#10;			<td>x</td>&#10;			<td>x</td>&#10;		</tr>&#10;	</tbody>&#10;</table>&#10;</div>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>board = [[1,2],[2,1]], pattern = [&quot;xx&quot;]</span></p>&#10;&#10;<p><b>输出：</b><span>[-1,-1]</span></p>&#10;&#10;<p><strong>解释：</strong> 由于匹配子矩阵的值必须相同，因此不存在匹配。因此，我们返回 <code>[-1,-1]</code>。</p>&#10;</div>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= board.length &lt;= 50</code></li>&#10;	<li><code>1 &lt;= board[i].length &lt;= 50</code></li>&#10;	<li><code>0 &lt;= board[i][j] &lt;= 9</code></li>&#10;	<li><code>1 &lt;= pattern.length &lt;= 50</code></li>&#10;	<li><code>1 &lt;= pattern[i].length &lt;= 50</code></li>&#10;	<li><code>pattern[i][j]</code> 表示为一个数字的字符串或一个小写英文字母。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：枚举 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>模式中的字母表示未知数字且须双向一致，数字则须相等。棋盘与模式都不超过 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>50</mn>
</math></span>，枚举对齐位置可行。</p>
<p>每个左上角用两张映射表检查字母与数字的一一对应，遇数字格直接比较。</p>
<p>按行优先枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>i</mi>
  <mo>,</mo>
  <mi>j</mi>
  <mo stretchy="false">)</mo>
</math></span>，第一次匹配成功即返回。</p>
</blockquote>
<p>我们不妨记 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 分别为矩阵 <code v-pre>board</code> 的行数和列数，记 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>r</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
</math></span> 分别为矩阵 <code v-pre>pattern</code> 的行数和列数。</p>
<p>我们可以从小到大枚举矩阵 <code v-pre>board</code> 中的每一个可能的子矩阵的左上角位置 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>i</mi>
  <mo>,</mo>
  <mi>j</mi>
  <mo stretchy="false">)</mo>
</math></span>，然后判断以 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>i</mi>
  <mo>,</mo>
  <mi>j</mi>
  <mo stretchy="false">)</mo>
</math></span> 为左上角的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>r</mi>
  <mo>&#xD7;</mo>
  <mi>c</mi>
</math></span> 的子矩阵是否与 <code v-pre>pattern</code> 匹配。如果找到了一个匹配的子矩阵，我们就返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mi>i</mi>
  <mo>,</mo>
  <mi>j</mi>
  <mo stretchy="false">)</mo>
</math></span>。否则，我们返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo stretchy="false">(</mo>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo>,</mo>
  <mo>&#x2212;</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>m</mi>
  <mo>&#xD7;</mo>
  <mi>n</mi>
  <mo>&#xD7;</mo>
  <mi>r</mi>
  <mo>&#xD7;</mo>
  <mi>c</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 分别是矩阵 <code v-pre>board</code> 的行数和列数，而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>r</mi>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
</math></span> 分别是矩阵 <code v-pre>pattern</code> 的行数和列数。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi mathvariant="normal">&#x3A3;</mi>
</math></span> 是字符集，本题中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi mathvariant="normal">&#x3A3;</mi>
</math></span> 包括数字和小写字母，因此 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo>&#x2264;</mo>
  <mn>36</mn>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func findPattern(board [][]int, pattern []string) []int {</span></span>
<span class="line"><span>	m, n := len(board), len(board[0])</span></span>
<span class="line"><span>	r, c := len(pattern), len(pattern[0])</span></span>
<span class="line"><span>	check := func(i, j int) bool {</span></span>
<span class="line"><span>		d1 := [26]int{}</span></span>
<span class="line"><span>		d2 := [10]int{}</span></span>
<span class="line"><span>		for a := 0; a &#x3C; r; a++ {</span></span>
<span class="line"><span>			for b := 0; b &#x3C; c; b++ {</span></span>
<span class="line"><span>				x, y := i+a, j+b</span></span>
<span class="line"><span>				if pattern[a][b] >= '0' &#x26;&#x26; pattern[a][b] &#x3C;= '9' {</span></span>
<span class="line"><span>					v := int(pattern[a][b] - '0')</span></span>
<span class="line"><span>					if v != board[x][y] {</span></span>
<span class="line"><span>						return false</span></span>
<span class="line"><span>					}</span></span>
<span class="line"><span>				} else {</span></span>
<span class="line"><span>					v := int(pattern[a][b] - 'a')</span></span>
<span class="line"><span>					if d1[v] > 0 &#x26;&#x26; d1[v]-1 != board[x][y] {</span></span>
<span class="line"><span>						return false</span></span>
<span class="line"><span>					}</span></span>
<span class="line"><span>					if d2[board[x][y]] > 0 &#x26;&#x26; d2[board[x][y]]-1 != v {</span></span>
<span class="line"><span>						return false</span></span>
<span class="line"><span>					}</span></span>
<span class="line"><span>					d1[v] = board[x][y] + 1</span></span>
<span class="line"><span>					d2[board[x][y]] = v + 1</span></span>
<span class="line"><span>				}</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		return true</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for i := 0; i &#x3C; m-r+1; i++ {</span></span>
<span class="line"><span>		for j := 0; j &#x3C; n-c+1; j++ {</span></span>
<span class="line"><span>			if check(i, j) {</span></span>
<span class="line"><span>				return []int{i, j}</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return []int{-1, -1}</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/match-alphanumerical-pattern-in-matrix-i" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/3000-3099/3078.Match%20Alphanumerical%20Pattern%20in%20Matrix%20I/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-3083" tabindex="-1">3083. 字符串及其反转中是否存在同一子字符串 <a class="header-anchor" href="#q-3083" aria-label="Permalink to &quot;3083. 字符串及其反转中是否存在同一子字符串 {#q-3083}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个字符串 <code>s</code> ，请你判断字符串 <code>s</code> 是否存在一个长度为 <code>2</code> 的子字符串，在 <code>s</code> 反转后的字符串中也出现。</p>&#10;&#10;<p>如果存在这样的子字符串，返回 <code>true</code>；如果不存在，返回 <code>false</code> 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>s = &quot;leetcode&quot;</span></p>&#10;&#10;<p><strong>输出：</strong><span>true</span></p>&#10;&#10;<p><strong>解释：</strong>子字符串 <code>&quot;ee&quot;</code> 的长度为 <code>2</code>，它也出现在 <code>reverse(s) == &quot;edocteel&quot;</code> 中。</p>&#10;</div>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>s = &quot;abcba&quot;</span></p>&#10;&#10;<p><strong>输出：</strong><span>true</span></p>&#10;&#10;<p><strong>解释：</strong>所有长度为 <code>2</code> 的子字符串 <code>&quot;ab&quot;</code>、<code>&quot;bc&quot;</code>、<code>&quot;cb&quot;</code>、<code>&quot;ba&quot;</code> 也都出现在 <code>reverse(s) == &quot;abcba&quot;</code> 中。</p>&#10;</div>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>s = &quot;abcd&quot;</span></p>&#10;&#10;<p><strong>输出：</strong><span>false</span></p>&#10;&#10;<p><strong>解释：</strong>字符串 <code>s</code> 中不存在满足「在其反转后的字符串中也出现」且长度为 <code>2</code> 的子字符串。</p>&#10;</div>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 100</code></li>&#10;	<li>字符串 <code>s</code> 仅由小写英文字母组成。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表或数组 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p><span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mo>&#x2264;</mo>
  <mn>100</mn>
</math></span>，长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 的子串种类有限。存在某个长为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 的片段同时出现在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 与 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的反转中即可。</p>
<p>先把反转串的所有相邻对放进集合，再扫原串的相邻对做查询。</p>
<p>一次建集、一次查询，均为线性。</p>
</blockquote>
<p>我们可以用一个哈希表或者二维数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mi>t</mi>
</math></span> 来存储字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 反转后的所有长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 的子字符串。</p>
<p>然后我们遍历字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span>，对于每一个长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>2</mn>
</math></span> 的子字符串，我们判断它是否在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mi>t</mi>
</math></span> 中出现过，是则返回 <code v-pre>true</code>。否则，遍历结束后返回 <code v-pre>false</code>。</p>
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
  <msup>
    <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
    <mn>2</mn>
  </msup>
  <mo stretchy="false">)</mo>
</math></span>。其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的长度；而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi mathvariant="normal">&#x3A3;</mi>
</math></span> 为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 的字符集，本题中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi mathvariant="normal">&#x3A3;</mi>
</math></span> 为小写英文字母，所以 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo>=</mo>
  <mn>26</mn>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func isSubstringPresent(s string) bool {</span></span>
<span class="line"><span>	st := [26][26]bool{}</span></span>
<span class="line"><span>	for i := 0; i &#x3C; len(s)-1; i++ {</span></span>
<span class="line"><span>		st[s[i+1]-'a'][s[i]-'a'] = true</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for i := 0; i &#x3C; len(s)-1; i++ {</span></span>
<span class="line"><span>		if st[s[i]-'a'][s[i+1]-'a'] {</span></span>
<span class="line"><span>			return true</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return false</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/existence-of-a-substring-in-a-string-and-its-reverse" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/3000-3099/3083.Existence%20of%20a%20Substring%20in%20a%20String%20and%20Its%20Reverse/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-3104" tabindex="-1">3104. 查找最长的自包含子串 🔒 <a class="header-anchor" href="#q-3104" aria-label="Permalink to &quot;3104. 查找最长的自包含子串 🔒 {#q-3104}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="困难">困难</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串、排序</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给定字符串 <code>s</code>，你需要找到 <code>s</code> 的 <strong>最长自包含</strong> <span>子串</span> 的长度。</p>&#10;&#10;<p>如果 <code>s</code> 的一个子串 <code>t</code> 满足 <code>t != s</code> 且 <code>t</code> 中的每一个字符在 <code>s</code> 的剩余部分都不存在，则被称为是 <strong>自包含</strong> 的。</p>&#10;&#10;<p>如果存在  <code>s</code> 的最长自包含子串，返回它的长度，否则返回 -1。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<div>&#10;<p><span><b>输入：</b>s = &quot;abba&quot;</span></p>&#10;&#10;<p><span><b>输出：</b>2</span></p>&#10;&#10;<p><strong>解释：</strong><br>&#10;让我们检查子串 <code>&quot;bb&quot;</code>。你可以发现子串外没有其它 <code>&quot;b&quot;</code>。因此答案为 2。</p>&#10;</div>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<div>&#10;<p><span><b>输入：</b></span><span>s = &quot;abab&quot;</span></p>&#10;&#10;<p><span><b>输出：</b></span><span>-1</span></p>&#10;&#10;<p><strong>解释：</strong><br>&#10;我们选择的每一个子串都不满足描述的特点（子串内外包含有一些字母）。所以答案是 -1。</p>&#10;</div>&#10;&#10;<p><strong>示例 3：</strong></p>&#10;&#10;<div>&#10;<p><span><b>输入：</b></span><span>s = &quot;abacd&quot;</span></p>&#10;&#10;<p><span><b>输出：</b></span><span>4</span></p>&#10;&#10;<p><strong>解释：</strong><br>&#10;让我们检查子串 <code>&quot;<span>abac</span>&quot;</code>。子串之外只有一个字母 <code>&quot;d&quot;</code>。子串内没有 <code>&quot;d&quot;</code>，所以它满足条件并且答案为 4。</p>&#10;</div>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>2 &lt;= s.length &lt;= 5 * 10<sup>4</sup></code></li>&#10;	<li><code>s</code> 只包含小写英文字母。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：枚举 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>自包含子串要求其中每个字符的全部出现都落在该区间内，且不能是整个串。枚举全部子串再检查 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>26</mn>
</math></span> 个字符的首末位置，时间为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <msup>
    <mi>n</mi>
    <mn>2</mn>
  </msup>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo stretchy="false">)</mo>
</math></span>，偏大。</p>
<p>合法区间的左端必是某个字符的首次出现：再往左扩只会引入新字符或其更早出现，破坏自包含。字符种类至多 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>26</mn>
</math></span>，以首次出现为左端的候选很少。</p>
<p>为此记录每个字符的首末下标，枚举左端 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span>，向右推进 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span> 并维护必须覆盖到的最右位置 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>x</mi>
</math></span>。一旦某字符的首次出现落在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 左侧便停止；当 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>x</mi>
  <mo>=</mo>
  <mi>j</mi>
</math></span> 且区间不是全集时更新最长长度。</p>
</blockquote>
<p>我们注意到，满足条件的子串的开头一定是某个字符第一次出现的位置。</p>
<p>因此，我们可以用两个数组或哈希表 <code v-pre>first</code> 和 <code v-pre>last</code> 分别记录每个字符第一次和最后一次出现的位置。</p>
<p>接下来，我们枚举每个字符 <code v-pre>c</code>，假设 <code v-pre>c</code> 第一次出现的位置是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span>，最后一次出现的位置是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>x</mi>
</math></span>，那么我们可以从 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>i</mi>
</math></span> 开始向后遍历，对于每个位置 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
</math></span>，我们找到 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
</math></span> 第一次出现的位置 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
</math></span> 和最后一次出现的位置 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>b</mi>
</math></span>，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mo>&lt;</mo>
  <mi>i</mi>
</math></span>，说明 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
  <mo stretchy="false">[</mo>
  <mi>j</mi>
  <mo stretchy="false">]</mo>
</math></span> 在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
</math></span> 的左边，不符合枚举条件，我们可以直接退出循环。否则，我们更新 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>x</mi>
  <mo>=</mo>
  <mo data-mjx-texclass="OP" movablelimits="true">max</mo>
  <mo stretchy="false">(</mo>
  <mi>m</mi>
  <mi>x</mi>
  <mo>,</mo>
  <mi>b</mi>
  <mo stretchy="false">)</mo>
</math></span>。如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>m</mi>
  <mi>x</mi>
  <mo>=</mo>
  <mi>j</mi>
</math></span> 且 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>j</mi>
  <mo>&#x2212;</mo>
  <mi>i</mi>
  <mo>+</mo>
  <mn>1</mn>
  <mo>&lt;</mo>
  <mi>n</mi>
</math></span>，我们更新答案为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
  <mi>n</mi>
  <mi>s</mi>
  <mo>=</mo>
  <mo data-mjx-texclass="OP" movablelimits="true">max</mo>
  <mo stretchy="false">(</mo>
  <mi>a</mi>
  <mi>n</mi>
  <mi>s</mi>
  <mo>,</mo>
  <mi>j</mi>
  <mo>&#x2212;</mo>
  <mi>i</mi>
  <mo>+</mo>
  <mn>1</mn>
  <mo stretchy="false">)</mo>
</math></span>。</p>
<p>最后返回答案即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#xD7;</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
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
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
</math></span> 是字符集的大小，本题中字符集为小写字母，所以 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo>=</mo>
  <mn>26</mn>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func maxSubstringLength(s string) int {</span></span>
<span class="line"><span>	first := [26]int{}</span></span>
<span class="line"><span>	last := [26]int{}</span></span>
<span class="line"><span>	for i := range first {</span></span>
<span class="line"><span>		first[i] = -1</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	n := len(s)</span></span>
<span class="line"><span>	for i, c := range s {</span></span>
<span class="line"><span>		j := int(c - 'a')</span></span>
<span class="line"><span>		if first[j] == -1 {</span></span>
<span class="line"><span>			first[j] = i</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		last[j] = i</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	ans := -1</span></span>
<span class="line"><span>	for k := 0; k &#x3C; 26; k++ {</span></span>
<span class="line"><span>		i := first[k]</span></span>
<span class="line"><span>		if i == -1 {</span></span>
<span class="line"><span>			continue</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		mx := last[k]</span></span>
<span class="line"><span>		for j := i; j &#x3C; n; j++ {</span></span>
<span class="line"><span>			a, b := first[s[j]-'a'], last[s[j]-'a']</span></span>
<span class="line"><span>			if a &#x3C; i {</span></span>
<span class="line"><span>				break</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			mx = max(mx, b)</span></span>
<span class="line"><span>			if mx == j &#x26;&#x26; j-i+1 &#x3C; n {</span></span>
<span class="line"><span>				ans = max(ans, j-i+1)</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return ans</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/find-longest-self-contained-substring" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/3100-3199/3104.Find%20Longest%20Self-Contained%20Substring/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-3120" tabindex="-1">3120. 统计特殊字母的数量 I <a class="header-anchor" href="#q-3120" aria-label="Permalink to &quot;3120. 统计特殊字母的数量 I {#q-3120}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="简单">简单</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个字符串 <code>word</code>。如果 <code>word</code> 中同时存在某个字母的小写形式和大写形式，则称这个字母为 <strong>特殊字母</strong> 。</p>&#10;&#10;<p>返回 <code>word</code> 中<strong> </strong><strong>特殊字母 </strong>的数量。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1:</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>word = &quot;aaAbcBC&quot;</span></p>&#10;&#10;<p><strong>输出：</strong><span>3</span></p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<p><code>word</code> 中的特殊字母是 <code>'a'</code>、<code>'b'</code> 和 <code>'c'</code>。</p>&#10;</div>&#10;&#10;<p><strong>示例 2:</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>word = &quot;abc&quot;</span></p>&#10;&#10;<p><strong>输出：</strong><span>0</span></p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<p><code>word</code> 中不存在大小写形式同时出现的字母。</p>&#10;</div>&#10;&#10;<p><strong>示例 3:</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>word = &quot;abBCab&quot;</span></p>&#10;&#10;<p><strong>输出：</strong>1</p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<p><code>word</code> 中唯一的特殊字母是 <code>'b'</code>。</p>&#10;</div>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= word.length &lt;= 50</code></li>&#10;	<li><code>word</code> 仅由小写和大写英文字母组成。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表或数组 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>特殊字母指同一字母的大小写均出现过。若对每个字母再扫一遍原串，重复访问达 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo stretchy="false">)</mo>
</math></span>。</p>
<p>只需知道每个字符是否出现，集合一次扫描即可回答全部 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>26</mn>
</math></span> 对查询。</p>
<p>因此先把 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
  <mi>o</mi>
  <mi>r</mi>
  <mi>d</mi>
</math></span> 放入集合，再枚举 <code v-pre>a</code>/<code v-pre>A</code> 至 <code v-pre>z</code>/<code v-pre>Z</code>，大小写同时存在则计数加一。</p>
</blockquote>
<p>我们用一个哈希表或数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 来记录字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
  <mi>o</mi>
  <mi>r</mi>
  <mi>d</mi>
</math></span> 中出现的字符。然后遍历 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>26</mn>
</math></span> 个字母，如果小写字母和大写字母都在 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>s</mi>
</math></span> 中出现，则特殊字符的数量加一。</p>
<p>最后返回特殊字符的数量即可。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>+</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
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
</math></span> 为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>w</mi>
  <mi>o</mi>
  <mi>r</mi>
  <mi>d</mi>
</math></span> 的长度；而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
</math></span> 为字符集大小，本题中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo>&#x2264;</mo>
  <mn>128</mn>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func numberOfSpecialChars(word string) (ans int) {</span></span>
<span class="line"><span>	s := make([]bool, 'z'+1)</span></span>
<span class="line"><span>	for _, c := range word {</span></span>
<span class="line"><span>		s[c] = true</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for i := 0; i &#x3C; 26; i++ {</span></span>
<span class="line"><span>		if s['a'+i] &#x26;&#x26; s['A'+i] {</span></span>
<span class="line"><span>			ans++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/count-the-number-of-special-characters-i" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/3100-3199/3120.Count%20the%20Number%20of%20Special%20Characters%20I/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-3121" tabindex="-1">3121. 统计特殊字母的数量 II <a class="header-anchor" href="#q-3121" aria-label="Permalink to &quot;3121. 统计特殊字母的数量 II {#q-3121}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个字符串 <code>word</code>。如果 <code>word</code> 中同时出现某个字母 <code>c</code> 的小写形式和大写形式，并且<strong> 每个 </strong>小写形式的 <code>c</code> 都出现在第一个大写形式的 <code>c</code> 之前，则称字母 <code>c</code> 是一个 <strong>特殊字母</strong> 。</p>&#10;&#10;<p>返回 <code>word</code> 中 <strong>特殊字母</strong> 的数量。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1:</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>word = &quot;aaAbcBC&quot;</span></p>&#10;&#10;<p><strong>输出：</strong><span>3</span></p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<p>特殊字母是 <code>'a'</code>、<code>'b'</code> 和 <code>'c'</code>。</p>&#10;</div>&#10;&#10;<p><strong>示例 2:</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>word = &quot;abc&quot;</span></p>&#10;&#10;<p><strong>输出：</strong><span>0</span></p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<p><code>word</code> 中不存在特殊字母。</p>&#10;</div>&#10;&#10;<p><strong>示例 3:</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>word = &quot;AbBCab&quot;</span></p>&#10;&#10;<p><strong>输出：</strong><span>0</span></p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<p><code>word</code> 中不存在特殊字母。</p>&#10;</div>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= word.length &lt;= 2 * 10<sup>5</sup></code></li>&#10;	<li><code>word</code> 仅由小写和大写英文字母组成。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：哈希表或数组 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>本题还要求全部小写出现都在该字母首次大写之前。只判断存在性会把后出现的小写误算进去。</p>
<p>每个字母只需比较「最后一次小写」与「第一次大写」的下标。一次遍历即可记下这两个位置。</p>
<p>为此维护 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>f</mi>
  <mi>i</mi>
  <mi>r</mi>
  <mi>s</mi>
  <mi>t</mi>
</math></span> 与 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>l</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>t</mi>
</math></span>，再枚举 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mn>26</mn>
</math></span> 对字母，当 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>l</mi>
  <mi>a</mi>
  <mi>s</mi>
  <mi>t</mi>
  <mo stretchy="false">[</mo>
  <mi>a</mi>
  <mo stretchy="false">]</mo>
</math></span> 存在、 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>f</mi>
  <mi>i</mi>
  <mi>r</mi>
  <mi>s</mi>
  <mi>t</mi>
  <mo stretchy="false">[</mo>
  <mi>A</mi>
  <mo stretchy="false">]</mo>
</math></span> 存在且前者更左时计入答案。</p>
</blockquote>
<p>我们定义两个哈希表或数组 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">first</mtext>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">last</mtext>
</math></span>，用于存储每个字母第一次出现的位置和最后一次出现的位置。</p>
<p>然后我们遍历字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">word</mtext>
</math></span>，更新 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">first</mtext>
</math></span> 和 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">last</mtext>
</math></span>。</p>
<p>最后我们遍历所有的小写字母和大写字母，如果 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">last</mtext>
  <mo stretchy="false">[</mo>
  <mi>a</mi>
  <mo stretchy="false">]</mo>
</math></span> 存在且 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">first</mtext>
  <mo stretchy="false">[</mo>
  <mi>b</mi>
  <mo stretchy="false">]</mo>
</math></span> 存在且 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">last</mtext>
  <mo stretchy="false">[</mo>
  <mi>a</mi>
  <mo stretchy="false">]</mo>
  <mo>&lt;</mo>
  <mtext mathvariant="italic">first</mtext>
  <mo stretchy="false">[</mo>
  <mi>b</mi>
  <mo stretchy="false">]</mo>
</math></span>，则说明字母 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>a</mi>
</math></span> 是一个特殊字母，将答案加一。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>+</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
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
</math></span> 为字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">word</mtext>
</math></span> 的长度；而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
</math></span> 为字符集大小，本题中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo>&#x2264;</mo>
  <mn>128</mn>
</math></span>。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func numberOfSpecialChars(word string) (ans int) {</span></span>
<span class="line"><span>	first := make([]int, 'z'+1)</span></span>
<span class="line"><span>	last := make([]int, 'z'+1)</span></span>
<span class="line"><span>	for i, c := range word {</span></span>
<span class="line"><span>		if first[c] == 0 {</span></span>
<span class="line"><span>			first[c] = i + 1</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		last[c] = i + 1</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for i := 0; i &#x3C; 26; i++ {</span></span>
<span class="line"><span>		if last['a'+i] > 0 &#x26;&#x26; last['a'+i] &#x3C; first['A'+i] {</span></span>
<span class="line"><span>			ans++</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/count-the-number-of-special-characters-ii" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/3100-3199/3121.Count%20the%20Number%20of%20Special%20Characters%20II/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-3137" tabindex="-1">3137. K 周期字符串需要的最少操作次数 <a class="header-anchor" href="#q-3137" aria-label="Permalink to &quot;3137. K 周期字符串需要的最少操作次数 {#q-3137}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个长度为 <code>n</code> 的字符串 <code>word</code> 和一个整数 <code>k</code> ，其中 <code>k</code> 是 <code>n</code> 的因数。</p>&#10;&#10;<p>在一次操作中，你可以选择任意两个下标 <code>i</code> 和 <code>j</code>，其中 <code>0 &lt;= i, j &lt; n</code> ，且这两个下标都可以被 <code>k</code> 整除，然后用从 <code>j</code> 开始的长度为 <code>k</code> 的子串替换从 <code>i</code> 开始的长度为 <code>k</code> 的子串。也就是说，将子串 <code>word[i..i + k - 1]</code> 替换为子串 <code>word[j..j + k - 1]</code> 。</p>&#10;&#10;<p>返回使 <code>word</code> 成为 <strong>K 周期字符串</strong> 所需的<strong> 最少</strong> 操作次数。</p>&#10;&#10;<p>如果存在某个长度为 <code>k</code> 的字符串 <code>s</code>，使得 <code>word</code> 可以表示为任意次数连接 <code>s</code> ，则称字符串 <code>word</code> 是 <strong>K 周期字符串</strong> 。例如，如果 <code>word == &quot;ababab&quot;</code>，那么 <code>word</code> 就是 <code>s = &quot;ab&quot;</code> 时的 2 周期字符串 。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>word = &quot;leetcodeleet&quot;, k = 4</span></p>&#10;&#10;<p><strong>输出：</strong><span>1</span></p>&#10;&#10;<p><strong>解释：</strong>可以选择 i = 4 和 j = 0 获得一个 4 周期字符串。这次操作后，word 变为 &quot;leetleetleet&quot; 。</p>&#10;</div>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<div>&#10;<p><strong>输入：</strong><span>word = &quot;leetcoleet&quot;, k = 2</span></p>&#10;&#10;<p><strong>输出：</strong>3</p>&#10;&#10;<p><strong>解释：</strong>可以执行以下操作获得一个 2 周期字符串。</p>&#10;&#10;<table>&#10;	<tbody>&#10;		<tr>&#10;			<th>i</th>&#10;			<th>j</th>&#10;			<th>word</th>&#10;		</tr>&#10;		<tr>&#10;			<td>0</td>&#10;			<td>2</td>&#10;			<td>etetcoleet</td>&#10;		</tr>&#10;		<tr>&#10;			<td>4</td>&#10;			<td>0</td>&#10;			<td>etetetleet</td>&#10;		</tr>&#10;		<tr>&#10;			<td>6</td>&#10;			<td>0</td>&#10;			<td>etetetetet</td>&#10;		</tr>&#10;	</tbody>&#10;</table>&#10;</div>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= n == word.length &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>1 &lt;= k &lt;= word.length</code></li>&#10;	<li><code>k</code> 能整除 <code>word.length</code> 。</li>&#10;	<li><code>word</code> 仅由小写英文字母组成。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：计数 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>每次把长 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 的一块换成另一块，目标是整串由同一块重复而成。枚举目标块再计算替换次数与块数成正比。</p>
<p>操作次数等于块数减去保留次数最多的那种块。统计各块出现次数即可，不必真的改写字符串。</p>
<p>按步长 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 切片后用计数器取最大值，返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mrow data-mjx-texclass="ORD">
    <mo>/</mo>
  </mrow>
  <mi>k</mi>
</math></span> 减去该最大值。</p>
</blockquote>
<p>我们可以将字符串 <code v-pre>word</code> 按照长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 的子串进行分组，然后统计每个子串出现的次数，最后返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mrow data-mjx-texclass="ORD">
    <mo>/</mo>
  </mrow>
  <mi>k</mi>
</math></span> 减去出现次数最多的子串的次数即可。</p>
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
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func minimumOperationsToMakeKPeriodic(word string, k int) int {</span></span>
<span class="line"><span>	cnt := map[string]int{}</span></span>
<span class="line"><span>	n := len(word)</span></span>
<span class="line"><span>	mx := 0</span></span>
<span class="line"><span>	for i := 0; i &#x3C; n; i += k {</span></span>
<span class="line"><span>		s := word[i : i+k]</span></span>
<span class="line"><span>		cnt[s]++</span></span>
<span class="line"><span>		mx = max(mx, cnt[s])</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	return n/k - mx</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/minimum-number-of-operations-to-make-word-k-periodic" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/3100-3199/3137.Minimum%20Number%20of%20Operations%20to%20Make%20Word%20K-Periodic/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details>
<details class="leetcode-question" name="leetcode-questions">
<summary class="leetcode-question-heading"><h2 id="q-3138" tabindex="-1">3138. 同位字符串连接的最小长度 <a class="header-anchor" href="#q-3138" aria-label="Permalink to &quot;3138. 同位字符串连接的最小长度 {#q-3138}&quot;">&ZeroWidthSpace;</a></h2><span class="leetcode-question-meta"><span class="leetcode-difficulty" data-level="中等">中等</span><span>1 种解法</span></span></summary>
<div class="leetcode-question-body">
<p class="leetcode-question-tags">标签：哈希表、字符串、计数</p>

<details open class="leetcode-statement details custom-block"><summary>题目、示例与约束</summary>
<div v-pre><p>给你一个字符串 <code>s</code> ，它由某个字符串 <code>t</code> 和若干 <code>t</code>  的 <strong>同位字符串</strong> 连接而成。</p>&#10;&#10;<p>请你返回字符串 <code>t</code> 的 <strong>最小</strong> 可能长度。</p>&#10;&#10;<p><strong>同位字符串</strong> 指的是重新排列一个字符串的字母得到的另外一个字符串。例如，&quot;aab&quot;，&quot;aba&quot; 和 &quot;baa&quot; 是 &quot;aab&quot; 的同位字符串。</p>&#10;&#10;<p> </p>&#10;&#10;<p><strong>示例 1：</strong></p>&#10;&#10;<div>&#10;<p><span><b>输入：</b>s = &quot;abba&quot;</span></p>&#10;&#10;<p><span><b>输出：</b>2</span></p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<p>一个可能的字符串 <code>t</code> 为 <code>&quot;ba&quot;</code> 。</p>&#10;</div>&#10;&#10;<p><strong>示例 2：</strong></p>&#10;&#10;<div>&#10;<p><span><b>输入：</b>s = &quot;cdef&quot;</span></p>&#10;&#10;<p><span><b>输出：</b>4</span></p>&#10;&#10;<p><strong>解释：</strong></p>&#10;&#10;<p>一个可能的字符串 <code>t</code> 为 <code>&quot;cdef&quot;</code> ，注意 <code>t</code> 可能等于 <code>s</code> 。</p>&#10;&#10;<p><strong>示例</strong><strong> 3：</strong></p>&#10;&#10;<p><strong>输入：</strong>s = &quot;abcbcacabbaccba&quot;</p>&#10;&#10;<p><b>输出：</b>3</p>&#10;</div>&#10;&#10;<p> </p>&#10;&#10;<p><strong>提示：</strong></p>&#10;&#10;<ul>&#10;	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>&#10;	<li><code>s</code> 只包含小写英文字母。</li>&#10;</ul></div>
</details>
<details class="details custom-block"><summary>方法一：枚举 · Go 实现</summary>
<div v-pre>
<blockquote>
<p><strong>思考</strong></p>
<p>原串由若干相同字母表的块拼接而成，所求为最短块长。块长必须整除 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span>，从小到大试即可，至多试因子个数次。</p>
<p>若长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 的块合法，则每段的字符计数乘 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
  <mrow data-mjx-texclass="ORD">
    <mo>/</mo>
  </mrow>
  <mi>k</mi>
</math></span> 应等于全串计数。一次 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo stretchy="false">)</mo>
</math></span> 扫描可验证。</p>
<p>因此先统计全串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>c</mi>
  <mi>n</mi>
  <mi>t</mi>
</math></span>，再枚举整除 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 的 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 并检查每段。第一个通过者即为最短 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>t</mi>
</math></span>。</p>
</blockquote>
<p>根据题目描述，字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">t</mtext>
</math></span> 的长度一定是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">s</mtext>
</math></span> 的长度的因子，我们可以从小到大枚举字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">t</mtext>
</math></span> 的长度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span>，然后检查是否满足题目要求，如果满足则返回。因此，问题转化为如何检查字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">t</mtext>
</math></span> 的长度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 是否满足题目要求。</p>
<p>我们首先统计字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">s</mtext>
</math></span> 中每个字符出现的次数，记录在数组或哈希表 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 中。</p>
<p>然后，我们定义一个函数 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">check</mtext>
  <mo stretchy="false">(</mo>
  <mi>k</mi>
  <mo stretchy="false">)</mo>
</math></span>，用来检查字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">t</mtext>
</math></span> 的长度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 是否满足题目要求。我们可以遍历字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">s</mtext>
</math></span>，每次取长度为 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>k</mi>
</math></span> 的子串，然后统计每个字符出现的次数，如果每个字符出现的次数乘以 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mfrac>
    <mi>n</mi>
    <mi>k</mi>
  </mfrac>
</math></span> 不等于 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">cnt</mtext>
</math></span> 中的值，则返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">false</mtext>
</math></span>。遍历结束，如果都满足，则返回 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">true</mtext>
</math></span>。</p>
<p>时间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mi>n</mi>
  <mo>&#xD7;</mo>
  <mi>A</mi>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 是字符串 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mtext mathvariant="italic">s</mtext>
</math></span> 的长度，而 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>A</mi>
</math></span> 是 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>n</mi>
</math></span> 的因子个数。空间复杂度 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi>O</mi>
  <mo stretchy="false">(</mo>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mi mathvariant="normal">&#x3A3;</mi>
  <mo data-mjx-texclass="ORD" stretchy="false">|</mo>
  <mo stretchy="false">)</mo>
</math></span>，其中 <span class="leetcode-math"><math xmlns="http://www.w3.org/1998/Math/MathML">
  <mi mathvariant="normal">&#x3A3;</mi>
</math></span> 是字符集，本题中为小写字母集合。</p>
</div>
<div class="language-go vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">go</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0" v-pre=""><code><span class="line"><span>func minAnagramLength(s string) int {</span></span>
<span class="line"><span>	n := len(s)</span></span>
<span class="line"><span>	cnt := [26]int{}</span></span>
<span class="line"><span>	for _, c := range s {</span></span>
<span class="line"><span>		cnt[c-'a']++</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	check := func(k int) bool {</span></span>
<span class="line"><span>		for i := 0; i &#x3C; n; i += k {</span></span>
<span class="line"><span>			cnt1 := [26]int{}</span></span>
<span class="line"><span>			for j := i; j &#x3C; i+k; j++ {</span></span>
<span class="line"><span>				cnt1[s[j]-'a']++</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>			for j, v := range cnt {</span></span>
<span class="line"><span>				if cnt1[j]*(n/k) != v {</span></span>
<span class="line"><span>					return false</span></span>
<span class="line"><span>				}</span></span>
<span class="line"><span>			}</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>		return true</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>	for i := 1; ; i++ {</span></span>
<span class="line"><span>		if n%i == 0 &#x26;&#x26; check(i) {</span></span>
<span class="line"><span>			return i</span></span>
<span class="line"><span>		}</span></span>
<span class="line"><span>	}</span></span>
<span class="line"><span>}</span></span></code></pre>
</div></details>
<div class="leetcode-question-sources"><p><a href="https://leetcode.cn/problems/minimum-length-of-anagram-concatenation" target="_blank" rel="noopener noreferrer">力扣原题</a> · <a href="https://github.com/doocs/leetcode/blob/91ef8c241a5eaabf96f9ca8d45cfb1a338bcb011/solution/3100-3199/3138.Minimum%20Length%20of%20Anagram%20Concatenation/README.md" target="_blank" rel="noopener noreferrer">Doocs 题解来源</a></p></div></div>
</details></div>`},null,-1)])])}const w=s(m,[["render",o]]);export{d as __pageData,w as default};
