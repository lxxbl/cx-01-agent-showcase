/*
 * CX-01 public showcase.
 * This file intentionally contains only local, preset interactions.
 * It never fetches a network resource and never calls Hermes or an API.
 */
const scenarioData = {
  daily: {
    user: "生成 SOEC/SOFC 今日简报，重点关注国内技术进展和重大项目。",
    response: "已解析：SOEC + SOFC\n范围：近期公开信息\n重点：技术进展、重大项目、合作信号",
    resultTitle: "SOEC / SOFC 产业简报",
    resultText: "总简报聚焦技术突破、项目阶段、投资动作与产业链影响；每条信息附来源状态和原始链接。",
  },
  tech: {
    user: "追踪最近三年的 SOEC / SOFC 技术突破，优先看官方和研究机构来源。",
    response: "已解析：技术突破追踪\n范围：最近三年\n核验优先级：官方发布 → 研究机构 → 专业媒体",
    resultTitle: "技术突破雷达",
    resultText: "演示版会将材料、电堆、系统效率、寿命和制造工艺等线索分开整理，并标注哪些内容已被原始来源确认。",
  },
  project: {
    user: "深挖能源集团在 SOEC、SOFC 和储能方面的项目与合作机会。",
    response: "已解析：项目机会挖掘\n关注：项目阶段、地点、合作方、采购与资金信号\n输出：客户与伙伴视角",
    resultTitle: "项目机会简报",
    resultText: "演示版会优先呈现有明确地点、阶段、合作方、招标或采购信号的项目，并把潜在线索与确认事实分开。",
  },
};

const chatBody = document.querySelector("#chat-body");
const scenarioButtons = document.querySelectorAll(".scenario");

function renderScenario(key) {
  const data = scenarioData[key];
  if (!data || !chatBody) return;
  chatBody.innerHTML = `
    <div class="chat-time">TODAY · 09:00</div>
    <div class="message message-user"><span class="message-label">YOU</span><p>${data.user}</p></div>
    <div class="message message-agent"><span class="message-label">CX-01</span><p class="agent-response">${data.response.replaceAll("\n", "<br />")}</p></div>
    <div class="process-row"><span class="process-dot"></span><span>正在执行预设核验流程</span><span class="process-line"></span><span class="process-count">04 / 04</span></div>
    <div class="result-preview">
      <div class="result-head"><span class="result-tag">OUTPUT READY</span><span>5 条消息 · 纯文本排版</span></div>
      <h3>${data.resultTitle}</h3>
      <p>${data.resultText}</p>
      <div class="result-chips"><span>已确认事实</span><span>分析观点</span><span>待核验线索</span></div>
    </div>
  `;
}

scenarioButtons.forEach((button) => {
  button.addEventListener("click", () => {
    scenarioButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderScenario(button.dataset.scenario);
  });
});
