import { ResultType, ResultContent, ResultSection } from '@/types'
import { overloadResult } from './overload'
import { hiddenResult } from './hidden'
import { misalignedResult } from './misaligned'
import { isolatedResult } from './isolated'

const allResults: Record<ResultType, ResultContent> = {
  hidden: hiddenResult,
  overload: overloadResult,
  misaligned: misalignedResult,
  isolated: isolatedResult,
}

export function getResultContent(type: ResultType): ResultContent {
  return allResults[type]
}

export const RESULT_TYPE_NAMES: Record<ResultType, string> = {
  hidden: '优势隐身型',
  overload: '优势过载型',
  misaligned: '优势错位型',
  isolated: '优势孤岛型',
}

// ─── Secondary tendency analyses (section 十二) ───
// Keyed by "primary+secondary". The user provided exact text for 4 combinations.
// Other combinations fall back to a generic template.

const SECONDARY_ANALYSES: Record<string, string> = {
  // 过载型 + 隐身型 (from user's original overload report)
  'overload+hidden': `除了"优势过载型"之外，你还带有明显的：
优势隐身型倾向

这意味着，你的问题不只是"准备过度"，还有一层是：
即使你已经有真实优势，这些优势也还没有被市场足够清晰地感知到。

具体来说，你可能同时存在这种状态：

• 你一边在准备、在优化、在打磨
• 一边又没有足够清楚地把价值显化给市场
• 所以你不仅推出慢，而且就算推出，也不一定足够清楚地被理解

这两者叠加起来，会形成一种很典型的局面：
你既慢，又不够清楚地被看见

这意味着什么？

• 你比别人更晚拿到反馈
• 你比别人更难让市场迅速理解你的价值
• 于是你更容易继续怀疑"是不是还不够好"
• 然后你又会回到准备和优化里

所以你的问题不是一个点，而是一个小循环：
准备过度 → 显化不足 → 反馈更晚 → 更继续准备

这也是为什么，你会比单纯的"想太多"更难破局。因为你不是只被过载拖慢，你还同时被"优势没被看见"削弱了结果释放。`,

  // 隐身型 + 过载型
  'hidden+overload': `除了"优势隐身型"之外，你还带有明显的：
优势过载型倾向

这意味着，你的问题不只是"没被看见"，还有一层是：

你在真正显化自己的优势之前，往往已经先花了太多时间准备、打磨和确认。

这两者叠加起来，会形成一种很典型的局面：

你既不够清楚地被市场看见，又比本来可以更慢地进入市场

这意味着：

• 你推出更晚
• 你显化更慢
• 你反馈来得更晚
• 你又更容易怀疑是不是还不够好
• 然后继续回去准备

所以你的问题不是简单的"表达不够"，而是一个小循环：

准备偏多 → 显化偏慢 → 反馈偏晚 → 更继续准备

这会让你的真实优势，被锁在一个很难快速释放出来的系统里。`,

  // 错位型 + 过载型
  'misaligned+overload': `除了"优势错位型"之外，你还带有明显的：
优势过载型倾向

这意味着，你的问题不只是"用偏了"，还有一层是：

即使你已经把优势用在某个方向上，你也很容易在那个方向上用得过满、过慢、过谨慎。

这两者叠加起来，会形成一种很典型的局面：

你不仅优先级可能打偏，而且打偏之后还投入得特别认真

这意味着：

• 你不只是做错位努力
• 你还会高质量、持续性地做错位努力
• 于是错误努力的成本被放大
• 结果更难及时纠正

所以你的问题不是简单的"方向偏了"，而是一个小循环：

优势错位 → 过度投入 → 更难停下来重排 → 结果继续不动

这也是为什么，你会感觉自己付出很多，却始终没有那种"终于打到点上了"的反馈。`,

  // 孤岛型 + 过载型
  'isolated+overload': `除了"优势孤岛型"之外，你还带有明显的：
优势过载型倾向

这意味着，你的问题不只是"很多事都自己扛"，还有一层是：

你在扛这些事情的时候，还会反复打磨、反复确认、反复不放心。

这两者叠加起来，会形成一种很典型的局面：

你不仅一个人扛得多，而且每一件扛起来的事都很难快速放手

这意味着：

• 你不只是承担太多
• 你还会把每一项承担做得很深、很满、很谨慎
• 于是业务会更重
• 借力会更难
• 放大速度会更慢

所以你的问题不是简单的"不会协作"，而是一个小循环：

自己扛太多 → 每件事又投入过深 → 更难交出去 → 更继续自己扛

这也是为什么，你会感觉自己越来越重，却又很难轻下来。`,
}

// Generic fallback for combinations not explicitly provided
const GENERIC_SECONDARY: Record<ResultType, { issue: string; effect: string; loop: string }> = {
  hidden: {
    issue: '即使你已经有真实优势，这些优势也还没有被市场足够清晰地感知到',
    effect: '你不仅{primary}，而且你的价值没有被足够清楚地显化给市场',
    loop: '{feature} → 显化不足 → 反馈更晚 → 更继续{feature}',
  },
  overload: {
    issue: '你的优势在某些环节已经过度使用，从支撑力变成了延迟力',
    effect: '你不仅{primary}，而且在推进节奏上比实际需要的更慢',
    loop: '{feature} → 准备过度 → 推进更慢 → 更继续{feature}',
  },
  misaligned: {
    issue: '你的优势被用在了舒服的地方，而不是最影响结果的关键点上',
    effect: '你不仅{primary}，又没有一个清晰的突破口',
    loop: '{feature} → 方向分散 → 结果不聚焦 → 更继续{feature}',
  },
  isolated: {
    issue: '你的优势停留在个人层面，没有进入协作、借力和系统化',
    effect: '你不仅{primary}，又完全没有外部力量来帮你加速',
    loop: '{feature} → 拒绝借力 → 增长受限 → 更继续{feature}',
  },
}

export function getSecondaryAnalysis(primary: ResultType, secondary: ResultType): ResultSection {
  const secondaryName = RESULT_TYPE_NAMES[secondary]
  const key = `${primary}+${secondary}`
  const explicitBody = SECONDARY_ANALYSES[key]

  if (explicitBody) {
    return {
      title: `十二、你的辅助倾向：${secondaryName}`,
      body: explicitBody,
    }
  }

  // Generic fallback
  const profile = GENERIC_SECONDARY[secondary]
  const primaryName = RESULT_TYPE_NAMES[primary]
  const featureMap: Record<ResultType, string> = {
    hidden: '隐身',
    overload: '过载',
    misaligned: '错位',
    isolated: '孤岛',
  }
  const feature = featureMap[primary]

  const body = `除了"${primaryName}"之外，你还带有明显的：
${secondaryName}倾向

这意味着，你的问题不只是${primaryName}的核心特征，还有一层是：
${profile.issue}

这两者叠加起来，会形成一种很典型的局面：
${profile.effect.replace('{primary}', `${primaryName}的核心困境`)}
${profile.loop.replace(/\{feature\}/g, feature)}

这也是为什么，你会比单纯的${primaryName}更难破局。因为你不是只被一种倾向拖住，而是被两种倾向同时影响。`

  return {
    title: `十二、你的辅助倾向：${secondaryName}`,
    body,
  }
}
