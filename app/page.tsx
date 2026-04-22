import Link from 'next/link'

const TARGET_USERS = [
  '偏 I 型、深度思考型的个体创业者或一人公司',
  '有一定专业能力、技能或内容输出',
  '始终无法稳定成交，不知道问题出在哪里',
  '正在寻找系统化的商业诊断，而不是零散建议',
]

const DISCOVERIES = [
  '你的核心优势如何在支撑你的业务',
  '你的优势在哪些地方已经过载或失配',
  '这种优势 / 盲点结构如何具体影响你的商业结果',
  '你当前最关键的商业主卡点是什么',
  '后续可以采取的具体突破方向',
]

const STEPS = [
  { num: '01', title: '回答 16 道题', desc: '约 3 分钟，每题 4 个选项，选择最接近你真实状态的那个' },
  { num: '02', title: '获取诊断结果', desc: '立即看到你的主卡点类型、辅助倾向和详细分析' },
  { num: '03', title: '预约深诊', desc: '如需进一步厘清，可预约一对一"优势驱动的商业卡点深诊"' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-slate-900 px-5 pb-16 pt-20 text-center">
        <div className="mx-auto max-w-2xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-amber-400">
            优势驱动的商业卡点测评
          </p>
          <h1 className="mb-6 text-2xl font-bold leading-snug text-white sm:text-3xl">
            为什么很多偏 I 型、深度思考型创业者，
            <br className="hidden sm:block" />
            有能力、有内容，却始终无法稳定成交？
          </h1>
          <p className="mx-auto mb-10 max-w-lg text-base leading-relaxed text-slate-300">
            这不是因为你不适合做商业，而可能是因为：你的优势没有被正确使用，甚至已经在某些地方变成了阻力。
          </p>
          <Link href="/quiz" className="btn-primary text-lg">
            开始测评
          </Link>
          <p className="mt-4 text-sm text-slate-500">约 3 分钟 · 16 道题 · 免费获取结果</p>
        </div>
      </section>

      {/* Target Users */}
      <section className="px-5 py-16">
        <div className="section-container">
          <h2 className="mb-8 text-center text-xl font-bold text-slate-900">这套测评适合谁</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {TARGET_USERS.map((item, i) => (
              <div key={i} className="card flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-700">
                  {i + 1}
                </span>
                <p className="text-sm leading-relaxed text-slate-600">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discoveries */}
      <section className="border-y border-slate-100 bg-white px-5 py-16">
        <div className="section-container">
          <h2 className="mb-8 text-center text-xl font-bold text-slate-900">
            这套测评能帮你看清什么
          </h2>
          <div className="space-y-4">
            {DISCOVERIES.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <svg className="mt-1 h-5 w-5 flex-shrink-0 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-[15px] leading-relaxed text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-5 py-16">
        <div className="section-container">
          <h2 className="mb-8 text-center text-xl font-bold text-slate-900">测评流程</h2>
          <div className="space-y-6">
            {STEPS.map((step) => (
              <div key={step.num} className="card flex gap-5">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
                  {step.num}
                </div>
                <div>
                  <h3 className="mb-1 text-base font-semibold text-slate-800">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-500">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-slate-100 bg-slate-900 px-5 py-16 text-center">
        <div className="mx-auto max-w-lg">
          <h2 className="mb-4 text-xl font-bold text-white">准备好了吗？</h2>
          <p className="mb-8 leading-relaxed text-slate-300">
            不是娱乐测试，不是人格标签。这是一次认真的商业卡点诊断。
          </p>
          <Link href="/quiz" className="btn-primary text-lg">
            开始测评
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white px-5 py-8 text-center text-xs text-slate-400">
        <p>优势驱动的商业卡点测评 · 由优势商业教练 Annie 设计</p>
        <p className="mt-1">本测评仅供参考，不构成专业心理咨询或商业顾问服务。</p>
      </footer>
    </div>
  )
}
