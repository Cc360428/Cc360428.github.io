import{_ as a,a as i,c as n,ad as e}from"./chunks/framework.DuwxPmnV.js";const c=JSON.parse('{"title":"Markdown与图表：完整实践与解答","description":"结构、链接与图示；完整实践与解答，理论笔记与未执行示例。","frontmatter":{"title":"Markdown与图表：完整实践与解答","description":"结构、链接与图示；完整实践与解答，理论笔记与未执行示例。","showdocs":{"topics":[{"id":"markdown","title":"Markdown 与图表","link":"/topics/markdown/"}],"kind":"Markdown与图表完整实践与解答","scope":"general","audience":"general","group":"工程与工具","seriesTitle":"Markdown与图表：结构、链接与图示","summary":"结构、链接与图示；完整实践与解答，理论笔记与未执行示例。","status":"active","related":[],"prev":{"text":"Markdown结构、链接与图表","link":"/tools/documentation/markdown/authoring-and-diagrams"},"next":false},"layout":"ReadingPage","sidebar":false,"aside":false,"prev":{"text":"Markdown结构、链接与图表","link":"/tools/documentation/markdown/authoring-and-diagrams"},"next":false},"headers":[],"relativePath":"tools/documentation/markdown/practice/application.md","filePath":"tools/documentation/markdown/practice/application.md"}'),t={name:"tools/documentation/markdown/practice/application.md"};function l(p,s,h,r,k,o){return i(),n("div",null,[...s[0]||(s[0]=[e(`<h1 id="markdown与图表-完整实践与解答" tabindex="-1">Markdown与图表：完整实践与解答 <a class="header-anchor" href="#markdown与图表-完整实践与解答" aria-label="Permalink to &quot;Markdown与图表：完整实践与解答&quot;">​</a></h1><p>先看<a href="/tools/documentation/markdown/authoring-and-diagrams#part-4">上一篇的图表示例</a>，再打开本页<a href="#source">带超时分支的完整文档</a>。对照状态表和时序图检查相对链接，试着只读正文解释超时后发生了什么。示例未执行，阅读顺序与预期见 <a href="#readme">README</a>。</p><h2 id="project" tabindex="-1">Markdown 完整文档例 <a class="header-anchor" href="#project" aria-label="Permalink to &quot;Markdown 完整文档例 {#project}&quot;">​</a></h2><p>Markdown完整文档例包含相对链接、代码围栏、状态表和Mermaid源码。示例未执行；渲染器是否启用Mermaid是站点配置问题，原始文本仍完整说明正常与失败分支。</p><h2 id="exercise" tabindex="-1">Markdown 时序练习 <a class="header-anchor" href="#exercise" aria-label="Permalink to &quot;Markdown 时序练习 {#exercise}&quot;">​</a></h2><p>题目：客户端超时但服务可能已写入，应画哪条分支？</p><details class="details custom-block"><summary>参考答案</summary><p>画请求、服务写入、响应丢失及客户端超时，后续先查询或按契约幂等重试；不能把超时直接画成服务未处理。</p></details><h2 id="recovery" tabindex="-1">Markdown 锚点恢复 <a class="header-anchor" href="#recovery" aria-label="Permalink to &quot;Markdown 锚点恢复 {#recovery}&quot;">​</a></h2><p>Markdown锚点恢复先保留旧ID或建立明确跳转，再移动内容。删除图片前检查引用者；本例只删除复制目录，站点现有文章不会被改写，自动锚点行为仍需由实际生成器核对。</p><h2 id="source" tabindex="-1">完整源码、配置与输入 <a class="header-anchor" href="#source" aria-label="Permalink to &quot;完整源码、配置与输入 {#source}&quot;">​</a></h2><p>下列文件与仓库同源，包含完整实现和输入；不是运行证明。部分练习只需人工阅读配置，不强制构造模拟器。</p><h3 id="article-md" tabindex="-1">article.md <a class="header-anchor" href="#article-md" aria-label="Permalink to &quot;article.md&quot;">​</a></h3><div class="language-markdown vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">markdown</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;"># Review a request result</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">See [</span><span style="--shiki-light:#032F62;--shiki-light-text-decoration:underline;--shiki-dark:#DBEDFF;--shiki-dark-text-decoration:underline;">the explanation</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">](</span><span style="--shiki-light:#24292E;--shiki-light-text-decoration:underline;--shiki-dark:#E1E4E8;--shiki-dark-text-decoration:underline;">explanation.md</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">). This file uses CommonMark plus a</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">table and Mermaid extension; without those extensions, read the source text.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">## Example input</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`json</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">{</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">&quot;request_id&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;fictional-1&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">, </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">&quot;state&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;pending&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">| Observation | Decision |</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">| --- | --- |</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">| Response received | Inspect status and body |</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">| Timeout | Query state or retry with contractual idempotency |</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`mermaid</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">sequenceDiagram</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    participant C as Client</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    participant S as Service</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    C-&gt;&gt;S: Submit request with idempotency key</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    S-&gt;&gt;S: Commit operation</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    S--xC: Response lost</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    Note over C: Timeout does not prove no write</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    C-&gt;&gt;S: Query request state</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    S--&gt;&gt;C: Existing result</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">Text alternative: the service commits, the response is lost, and the client</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">queries the request state. A timeout alone cannot prove the write did not occur.</span></span></code></pre></div><h3 id="explanation-md" tabindex="-1">explanation.md <a class="header-anchor" href="#explanation-md" aria-label="Permalink to &quot;explanation.md&quot;">​</a></h3><div class="language-markdown vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">markdown</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;"># Explanation</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">The diagram separates operation completion from receipt of the response.</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">The API must define idempotency semantics before any automatic retry.</span></span></code></pre></div><h3 id="requirements-txt" tabindex="-1">requirements.txt <a class="header-anchor" href="#requirements-txt" aria-label="Permalink to &quot;requirements.txt&quot;">​</a></h3><div class="language-text vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span># A CommonMark reader; table and Mermaid support are optional extensions.</span></span>
<span class="line"><span># No renderer, plugin or preview was installed or run.</span></span></code></pre></div><h2 id="readme" tabindex="-1">项目README与完整依赖 <a class="header-anchor" href="#readme" aria-label="Permalink to &quot;项目README与完整依赖 {#readme}&quot;">​</a></h2><p>README提供前置、完整自跑或阅读方式、预期、失败案例与恢复清理。本轮没有执行任何示例、产品CLI、模型或外部API。</p><div class="language-markdown vp-adaptive-theme"><button title="复制代码" class="copy"></button><span class="lang">markdown</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;"># Markdown与图表：完整教学包</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">示例未执行。全部输入为教学虚构资料，不能用于真实账号、生产数据或外部系统。</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">## 前置与依赖</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">CommonMark读者即可；表格和Mermaid是可选扩展，不声明任何站点均原生支持。</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">## 文件与输入</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">-</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> \`article.md\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">：本包完整文件。</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">-</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> \`explanation.md\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">：本包完整文件。</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">-</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> \`requirements.txt\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">：本包完整文件。</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">## 读者将来自跑或阅读</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">复制本包所有文件到独立目录，在该目录作为当前工作目录。以下是读者自用资料，本轮禁止执行。</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`text</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">只阅读article.md与explanation.md；在读者另行选择的渲染器中可预览，本轮不预览。</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">## 正常预期</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">正文、相对链接、JSON代码和时序图源文件齐全；无Mermaid支持仍能通过文字理解超时分支。</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">## 失败案例与恢复</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">删除代码围栏结尾会把后续文档吞入代码块；把explanation.md改名而不改链接会断链。</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">## 清理及能力边界</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">不产生运行资源；保留链接对应文件后清理复制包即可。</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">## 来源</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">-</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [</span><span style="--shiki-light:#032F62;--shiki-light-text-decoration:underline;--shiki-dark:#DBEDFF;--shiki-dark-text-decoration:underline;">官方依据</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">](</span><span style="--shiki-light:#24292E;--shiki-light-text-decoration:underline;--shiki-dark:#E1E4E8;--shiki-dark-text-decoration:underline;">https://spec.commonmark.org/0.31.2/</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">)（2026-10-17资料核对；不是运行证明）</span></span></code></pre></div><h2 id="sources" tabindex="-1">依据与适用范围 <a class="header-anchor" href="#sources" aria-label="Permalink to &quot;依据与适用范围 {#sources}&quot;">​</a></h2><ul><li><a href="https://spec.commonmark.org/0.31.2/" target="_blank" rel="noopener noreferrer">本课官方依据</a>，资料核对日2026-10-17。</li></ul><p>本课完成的是列明任务的理论与静态资料，不代表产品全部能力或三平台运行通过。历史文档保留旧URL；涉及账号、版本、价格与界面位置时，以对应官方资料及实际授权环境为准。</p>`,23)])])}const E=a(t,[["render",l]]);export{c as __pageData,E as default};
