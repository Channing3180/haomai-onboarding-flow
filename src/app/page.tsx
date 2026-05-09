const journey = [
  {
    id: "01",
    day: "Day 1",
    title: "登录",
    sees: "用户看到需要短信验证登录。",
    goals: ["确权：确认用户身份"],
    feeling: "有一点兴趣，也有一点试探，想先看看是不是真的有用。",
    action: "配合完成短信验证，进入下一步。",
    emotion: 6,
  },
  {
    id: "02",
    day: "Day 1",
    title: "互动视频",
    sees: "用户看到一段互动视频，理解我们会操作手机帮他获客。",
    goals: [
      "建立共鸣：让用户觉得我们懂他的获客焦虑",
      "展示价值：看懂我们如何操作手机获客",
      "损失厌恶：让用户感觉不用我们就会有损失",
      "收集信息：收集用户基础信息",
    ],
    feeling: "开始理解产品怎么做，觉得这件事可能真的能帮到自己。",
    action: "继续看视频，并愿意回答基础问题。",
    emotion: 8,
  },
  {
    id: "03",
    day: "Day 1",
    title: "权限索取",
    sees: "用户看到需要开启无障碍权限，才能让我们操作手机执行任务。",
    goals: ["获取权限：让用户授予无障碍权限"],
    feeling: "负面感上升：觉得开启权限很麻烦。",
    action: "无奈地配合，去系统里开启无障碍权限。",
    emotion: 4,
  },
  {
    id: "04",
    day: "Day 1",
    title: "执行（5min）",
    sees: "用户看到我们正在操作他的手机执行获客任务。",
    goals: ["呈现执行感：让用户看到我们正在操作手机，高效完整地完成获客任务"],
    abilities: [
      "内容库：直接调用发文内容",
      "Users 库：快速找到潜在用户",
      "脚本执行：加速手机操作",
    ],
    feeling: "看到手机真的在动，焦虑下降，开始建立信任。",
    action: "停下来观察执行动作、进度和结果更新。",
    emotion: 7,
  },
  {
    id: "05",
    day: "Day 1",
    title: "总结报告",
    sees: "用户看到本次执行结果，并看到「继续生成深度运营计划」按钮。",
    goals: ["验证价值：让用户看到执行结果", "引导下一步：用深度运营计划承接"],
    feeling: "看到有结果，开始觉得这件事值得继续。",
    action: "查看报告，并点击生成深度运营计划。",
    emotion: 8,
  },
  {
    id: "06",
    day: "Day 1",
    title: "充值页面",
    sees: "用户看到免费版和 Pro 的能力对比，以及首冲优惠倒计时。",
    goals: [
      "引导 Pro：推动用户充值 Pro",
      "引导即刻充值：首冲优惠制造冲动消费",
    ],
    feeling: "进入付费犹豫：想继续，但会开始衡量值不值。",
    action: "对比 Pro 权益，决定升级或暂时放弃。",
    emotion: 6,
  },
  {
    id: "07",
    day: "Day 1",
    title: "AI 对话",
    sees: "用户看到 AI 引导他建立运营认知，并生成 5 天获客方案。",
    goals: [
      "建立认知：顶尖公司也在用这套运营方法",
      "收集信息：继续补齐必要信息",
      "生成方案：给出 5 天运营方案",
      "引导加微信：承接后续服务",
    ],
    feeling: "开始期待更完整的方案，希望它能替自己想清楚。",
    action: "补充信息，并确认 AI 生成的方案。",
    emotion: 8,
  },
  {
    id: "08",
    day: "Day 1",
    title: "方案执行（2-4h）",
    sees: "用户看到方案已开始执行，结果会通过微信持续同步。",
    goals: ["建立信任：任务结果实时微信同步", "引导付费：推动免费用户升级"],
    feeling: "任务被托管出去，心理负担下降。",
    action: "离开页面，等待微信同步结果。",
    emotion: 8,
  },
  {
    id: "09",
    day: "Day 1",
    title: "总结报告",
    sees: "用户看到 Day 1 的推进结果，以及下一步建议。",
    goals: [
      "验证价值：让用户感知计划正在推进",
      "引导建议：进入 AI 对话继续调整",
    ],
    feeling: "看到计划在推进，信任感继续增强。",
    action: "查看阶段成果，并进入下一步建议。",
    emotion: 8,
  },
  {
    id: "10",
    day: "Day 1",
    title: "AI 对话",
    sees: "用户看到明天继续的提醒，并被引导补充产品信息。",
    goals: [
      "强化记忆：让用户记得明天继续",
      "增加沉没成本：补信息或调整方案",
    ],
    feeling: "觉得已经投入了，不想让今天的进度中断。",
    action: "补充产品信息，或调整方案细节。",
    emotion: 7,
  },
  {
    id: "11",
    day: "Day 2",
    title: "微信通知",
    sees: "用户在微信里看到小红书留言和同城潜在客户提醒。",
    goals: ["验证价值：提示小红书已有 X 个留言", "制造损失厌恶：提示同城新增 XXX 个潜在客户"],
    feeling: "被新结果拉回，担心错过潜在客户。",
    action: "点击微信通知，回到页面查看详情。",
    emotion: 8,
  },
  {
    id: "12",
    day: "Day 2",
    title: "AI 对话",
    sees: "用户看到昨日结果被带入，并看到 Day 2 的计划说明。",
    goals: ["加深信任：解释下一步运营计划", "引导执行：继续执行计划"],
    feeling: "感觉系统记得昨天的上下文，继续执行的阻力降低。",
    action: "确认第二天计划，必要时微调。",
    emotion: 7,
  },
  {
    id: "13",
    day: "Day 2",
    title: "继续执行",
    sees: "用户看到今日任务可以接着昨天继续执行。",
    goals: ["启动执行：开始第二天计划"],
    feeling: "形成惯性，觉得今天继续跑是自然动作。",
    action: "点击开始，等待第二天手机执行任务。",
    emotion: 7,
  },
] as const;

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fbfbfa] text-stone-950">
      <section className="mx-auto w-full max-w-[96rem] px-5 py-8 sm:px-8 lg:py-12">
        <header className="page-intro">
          <h1>onboarding流程</h1>
        </header>

        <div className="journey-board" aria-label="onboarding流程">
          {journey.map((item) => (
            <article key={item.id} className="journey-column">
              <section className="journey-band band-seeing">
                <div className="step-title">
                  <span>{item.id}</span>
                  <div>
                    <small>{item.day}</small>
                    <h2>{item.title}</h2>
                  </div>
                </div>

                <div className="step-content">
                  <div className="text-block">
                    <strong>用户看到</strong>
                    <p>{item.sees}</p>
                  </div>
                  <div className="text-block">
                    <strong>目标</strong>
                    <ol>
                      {item.goals.map((goal) => (
                        <li key={goal}>{goal}</li>
                      ))}
                    </ol>
                  </div>
                  {"abilities" in item && item.abilities.length > 0 ? (
                    <div className="text-block capability-block">
                      <strong>能力</strong>
                      <ol type="a">
                        {item.abilities.map((ability) => (
                          <li key={ability}>{ability}</li>
                        ))}
                      </ol>
                    </div>
                  ) : null}
                </div>
              </section>

              <section className="journey-band band-experience">
                <div className="emotion-meter">
                  <span>用户情绪</span>
                  <strong>{item.emotion}/10</strong>
                  <i style={{ width: `${item.emotion * 10}%` }} />
                </div>
                <dl>
                  <div>
                    <dt>用户体感</dt>
                    <dd>{item.feeling}</dd>
                  </div>
                  <div>
                    <dt>用户动作</dt>
                    <dd>{item.action}</dd>
                  </div>
                </dl>
              </section>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
