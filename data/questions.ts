import { Question } from '@/types'

// A = 优势隐身型, B = 优势过载型, C = 优势错位型, D = 优势孤岛型
// 每个选项固定 +2 分，便于后续调整分值
export const questions: Question[] = [
  {
    id: 1,
    text: '当你持续输出了一段时间内容，但咨询和成交依然不稳定时，你最常见的反应是：',
    options: [
      { label: 'A', text: '继续默默打磨内容，希望再专业一点、再深一点', type: 'hidden', score: 2 },
      { label: 'B', text: '觉得自己还没准备到最成熟，不急着往前推', type: 'overload', score: 2 },
      { label: 'C', text: '怀疑是不是自己做了很多，但没打在真正影响结果的地方', type: 'misaligned', score: 2 },
      { label: 'D', text: '想过要找人协同或借力，但最后还是更习惯自己来', type: 'isolated', score: 2 },
    ],
  },
  {
    id: 2,
    text: '当别人认可你的内容或能力，但没有进一步付费动作时，你通常会：',
    options: [
      { label: 'A', text: '不太主动推进，担心太用力会破坏自然感', type: 'hidden', score: 2 },
      { label: 'B', text: '回去继续调整表达、产品或内容，想再完善一点', type: 'overload', score: 2 },
      { label: 'C', text: '想不清问题到底出在曝光、表达、产品还是成交路径上', type: 'misaligned', score: 2 },
      { label: 'D', text: '觉得如果有更会成交或更会链接的人配合会更快，但又不太想依赖别人', type: 'isolated', score: 2 },
    ],
  },
  {
    id: 3,
    text: '你最接近真实的一种状态是：',
    options: [
      { label: 'A', text: '我其实有不少想法和价值，但外界未必能真正感知到', type: 'hidden', score: 2 },
      { label: 'B', text: '我脑子里会先想很多，没想透时很难快速动作', type: 'overload', score: 2 },
      { label: 'C', text: '我做了不少对的事，但总感觉没打中最关键的一点', type: 'misaligned', score: 2 },
      { label: 'D', text: '我很多问题都知道可以找人配合，但还是习惯自己扛', type: 'isolated', score: 2 },
    ],
  },
  {
    id: 4,
    text: '在你准备推出一个服务、产品或新的商业动作时，你更常见的状态是：',
    options: [
      { label: 'A', text: '有东西，但不太愿意高频表达、反复强调自己', type: 'hidden', score: 2 },
      { label: 'B', text: '会想再优化一轮，等更稳一点再推出', type: 'overload', score: 2 },
      { label: 'C', text: '容易把力气放在自己擅长的部分，而不是最该突破的部分', type: 'misaligned', score: 2 },
      { label: 'D', text: '会把很多事情都揽在自己身上，很难真正交出去', type: 'isolated', score: 2 },
    ],
  },
  {
    id: 5,
    text: '如果你回看过去一段时间最影响结果的一种惯性，更可能是：',
    options: [
      { label: 'A', text: '明明有东西可讲，但没有持续让市场记住我', type: 'hidden', score: 2 },
      { label: 'B', text: '花了很多时间想清楚、准备好，却迟迟没高频验证', type: 'overload', score: 2 },
      { label: 'C', text: '一直在做事，但结果总不如预期聚焦', type: 'misaligned', score: 2 },
      { label: 'D', text: '生意一推进，最后又变成我自己在撑', type: 'isolated', score: 2 },
    ],
  },
  {
    id: 6,
    text: '你最容易陷入的误区是：',
    options: [
      { label: 'A', text: '以为只要内容够好、价值够深，别人自然会来', type: 'hidden', score: 2 },
      { label: 'B', text: '以为再准备一下、再成熟一点，推进会更顺', type: 'overload', score: 2 },
      { label: 'C', text: '以为自己的问题是做得不够多，其实是方向和顺序没有打准', type: 'misaligned', score: 2 },
      { label: 'D', text: '以为等自己再强一点，再去借力、合作或放大', type: 'isolated', score: 2 },
    ],
  },
  {
    id: 7,
    text: '面对"主动推进成交、推进关系、推进合作"这类动作时，你更真实的状态是：',
    options: [
      { label: 'A', text: '知道重要，但这类动作天然让我比较耗能', type: 'hidden', score: 2 },
      { label: 'B', text: '知道该做，但总想等时机更对、准备更足再做', type: 'overload', score: 2 },
      { label: 'C', text: '知道要推进，但经常搞不清先推进哪个环节最有效', type: 'misaligned', score: 2 },
      { label: 'D', text: '知道靠自己慢，但也不太放心把关键环节交给别人', type: 'isolated', score: 2 },
    ],
  },
  {
    id: 8,
    text: '下面哪句话最像你当前商业里的真实卡点：',
    options: [
      { label: 'A', text: '我不是没优势，而是我的优势没有被市场清晰看见', type: 'hidden', score: 2 },
      { label: 'B', text: '我不是不努力，而是很多推进动作被我自己放慢了', type: 'overload', score: 2 },
      { label: 'C', text: '我不是没在做，而是很多努力没有形成结果闭环', type: 'misaligned', score: 2 },
      { label: 'D', text: '我不是没能力，而是我的生意太依赖我本人', type: 'isolated', score: 2 },
    ],
  },
  {
    id: 9,
    text: '当结果不理想时，你第一反应更容易是：',
    options: [
      { label: 'A', text: '再输出一点、再表达一点，但不太想主动推进', type: 'hidden', score: 2 },
      { label: 'B', text: '再调一下、再想一下、再准备一下', type: 'overload', score: 2 },
      { label: 'C', text: '再多做一些，但不一定先停下来判断哪件最关键', type: 'misaligned', score: 2 },
      { label: 'D', text: '再自己扛一阵，先不急着找人协同', type: 'isolated', score: 2 },
    ],
  },
  {
    id: 10,
    text: '如果让你选一个最让你疲惫的地方，它更可能是：',
    options: [
      { label: 'A', text: '持续对外显化自己的价值这件事', type: 'hidden', score: 2 },
      { label: 'B', text: '在不确定的情况下快速行动和验证', type: 'overload', score: 2 },
      { label: 'C', text: '找到真正该优先突破的关键动作', type: 'misaligned', score: 2 },
      { label: 'D', text: '让别人进入我的业务系统，并放心协同', type: 'isolated', score: 2 },
    ],
  },
  {
    id: 11,
    text: '你更希望通过这次测评搞清楚哪件事：',
    options: [
      { label: 'A', text: '为什么我明明有优势，却总是不够被看见、被信任', type: 'hidden', score: 2 },
      { label: 'B', text: '为什么我明明很认真，却总是推进偏慢', type: 'overload', score: 2 },
      { label: 'C', text: '为什么我做了很多对的事，却还是没形成稳定结果', type: 'misaligned', score: 2 },
      { label: 'D', text: '为什么我明明不差，却始终难以把业务放大', type: 'isolated', score: 2 },
    ],
  },
  {
    id: 12,
    text: '如果未来 3 个月只能优先解决一个问题，你最想先突破的是：',
    options: [
      { label: 'A', text: '让市场更清楚地看见我的价值与优势', type: 'hidden', score: 2 },
      { label: 'B', text: '停止过度准备，开始更快地验证和推进', type: 'overload', score: 2 },
      { label: 'C', text: '把我的优势用到真正最影响结果的地方', type: 'misaligned', score: 2 },
      { label: 'D', text: '让我的业务不再只靠我一个人撑着', type: 'isolated', score: 2 },
    ],
  },
  {
    id: 13,
    text: '当你明知某个方向应该尽快测试时，你最常见的卡点是：',
    options: [
      { label: 'A', text: '我还没有把它表达得足够清楚，不太想太早拿出去', type: 'hidden', score: 2 },
      { label: 'B', text: '我总觉得还要再想透一点，免得走弯路', type: 'overload', score: 2 },
      { label: 'C', text: '我不确定这是不是现在最值得优先测的事', type: 'misaligned', score: 2 },
      { label: 'D', text: '我知道这件事如果有人协助会更快，但我还是习惯先自己顶着', type: 'isolated', score: 2 },
    ],
  },
  {
    id: 14,
    text: '你最容易出现的一种情况是：',
    options: [
      { label: 'A', text: '别人觉得你不错，但很难马上想起"你具体能帮我什么"', type: 'hidden', score: 2 },
      { label: 'B', text: '事情已经大致清楚了，但你还是会继续打磨和推迟', type: 'overload', score: 2 },
      { label: 'C', text: '你常常把时间花在擅长的事上，而不是最关键的事上', type: 'misaligned', score: 2 },
      { label: 'D', text: '你明知道某些事不该自己做，却还是不放心交出去', type: 'isolated', score: 2 },
    ],
  },
  {
    id: 15,
    text: '在商业上，你最常见的一种"看似努力，实则低效"的方式是：',
    options: [
      { label: 'A', text: '输出了不少内容，却没有把优势变成清晰的市场认知', type: 'hidden', score: 2 },
      { label: 'B', text: '做了很多准备工作，却迟迟没有足够真实的市场反馈', type: 'overload', score: 2 },
      { label: 'C', text: '做了很多动作，却没有形成一条从优势到结果的主路径', type: 'misaligned', score: 2 },
      { label: 'D', text: '承担了太多本该分工、协同或借力完成的工作', type: 'isolated', score: 2 },
    ],
  },
  {
    id: 16,
    text: '如果一句话概括你当前最需要升级的能力，你觉得更像是：',
    options: [
      { label: 'A', text: '让我的优势被更清晰地表达、记住和信任', type: 'hidden', score: 2 },
      { label: 'B', text: '让我的优势不再过度消耗在准备和顾虑里', type: 'overload', score: 2 },
      { label: 'C', text: '让我的优势更精准地对准结果最关键的位置', type: 'misaligned', score: 2 },
      { label: 'D', text: '让我的优势不只停留在我个人身上，而能进入协作和系统', type: 'isolated', score: 2 },
    ],
  },
]
