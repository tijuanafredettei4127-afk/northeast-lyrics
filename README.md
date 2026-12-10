# 东北歌词生成器 · northeast-lyrics

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Skill](https://img.shields.io/badge/Skill-SKILL.md-blue)](SKILL.md)

一个给 AI 用的 **东北风格歌词生成 Skill**。把任意主题写成“东北热歌”：**无意义咒语开场** + 草根叙事、自嘲幽默、大白话金句、一辙到底的押韵。

适用：原创东北风歌词、土味热歌、喊麦、二人转味小调、短视频 BGM 填词，或把“加班 / 还债 / 催婚 / 返乡”这类主题改写成东北味。

## 效果预览

> 主题：中年打工失败叙事

```
[Chant]
哐叽哐叽哐 哐叽哐叽哐
哐叽哐叽 哐叽哐叽 哐——

[副歌]
嘎哈呀 嘎哈呀 咋就混成这个样
一年到头瞎忙活 兜里还是溜溜光
人家出门开轿车 我出门蹬二八大杠
你说这日子过的 憋屈不憋屈得慌
```

> 主题：求财许愿

```
[Chant]
叮当叮当响 元宝往里闯
财神爷你听我讲 我家大门朝南敞
小人靠边站 贵人往里让
今年要是不发财 我把财神像擦锃亮
```

更多完整示例见 [`references/examples.md`](references/examples.md)。

## 它怎么工作

```
用户主题
  → 先写无意义 Chant（拟音/咒语，2~4 句）
  → 再写主题句（大白话、能喊）
  → 定人设与时间线
  → 选辙（中东、言前、江阳、灰堆、由求、发花）
  → 主歌（场景 → 细节 → 转折 → 自嘲金句）
  → 副歌（主题句 + 对比/排比 + 认命或顿悟）
  → 桥段/尾声（回村、吃饭、知足）
  → 自检（能喊、押韵、有画面、不低俗）
```

技能内含三份方法论：

| 文件 | 内容 |
|---|---|
| [`SKILL.md`](SKILL.md) | 技能入口：参数、步骤、输出格式、自检清单 |
| [`references/chant.md`](references/chant.md) | 无意义开场的原理、音节积木、10 个模板、24 条现成 Chant |
| [`references/style-guide.md`](references/style-guide.md) | 三首样本拆解、主题句公式、六辙押韵、12 种修辞、母题矩阵 |
| [`references/lexicon.md`](references/lexicon.md) | 东北方言、生活意象、儿化、玄学词库、慎用词 |
| [`references/examples.md`](references/examples.md) | 3 首原创示例 + “程序员 996”改写示范 |
| [`references/corpus.md`](references/corpus.md) | 参考语料（版权归原作者，仅作风格研究） |

## 安装

这是一个标准 `SKILL.md` 技能目录，放进你的 AI 工具的 skills 目录即可。

### DeepSeek Harness（DSH）

用户级（所有项目可用）：

```powershell
# Windows PowerShell
git clone https://github.com/<your-name>/northeast-lyrics.git "$env:USERPROFILE\.dsh\skills\northeast-lyrics"
```

```bash
# macOS / Linux
git clone https://github.com/<your-name>/northeast-lyrics.git ~/.dsh/skills/northeast-lyrics
```

也可以放到共享的 `~/.agents/skills/`（DSH 同样会读取），或项目级 `<项目>/.dsh/skills/`、`<项目>/.agents/skills/`。

安装后新开一个会话，或等技能目录刷新，技能就会出现在可用列表里。

### 其他工具

任何支持 `SKILL.md`（YAML frontmatter + Markdown）的 Agent 工具都能用：把整个目录放进它约定的 skills 路径即可。不依赖 DSH 专有 API。

### 只想临时用

把 `SKILL.md` 和 `references/` 一起拷进项目，让 AI 直接读 `SKILL.md` 也行。

## 使用

直接说需求，命中触发词即可：

- “帮我写一首东北歌词，主题是过年回家被催婚”
- “把这个主题改成东北味：互联网大厂裁员”
- “来一首求财的，像来财咒那种”
- “写个喊麦版，8 句，能卡点”
- “这首歌词帮我改成东北话版本”

可选参数（不说就按默认）：

| 参数 | 默认 | 可换 |
|---|---|---|
| 主题 | 必填 | 任意生活主题 |
| 人设 | 40 岁上下东北爷们儿 | 青年、女性、老板、学生、宝妈 |
| 情绪 | 自嘲 + 一点暖 | 爆笑、丧燃、豪迈、催泪 |
| 开场 | 2~4 句无意义 Chant | 半咒语半主题、直接主题句 |
| 篇幅 | 主歌 + 副歌 ×2 + 尾声 | 短视频 8 句版 |
| 韵辙 | 按主题自动选 | 中东 / 言前 / 江阳 / 灰堆 / 由求 / 发花 |

输出是一首完整歌词：歌名（3 个备选）、段落标记、正文、3 行创作说明。

## 目录结构

```
northeast-lyrics/
├── SKILL.md                     # 技能入口（frontmatter + 生成流程）
├── README.md
├── LICENSE
├── references/
│   ├── chant.md                 # 无意义开场构造法
│   ├── style-guide.md           # 风格拆解与方法论
│   ├── lexicon.md               # 方言与意象词库
│   ├── examples.md              # 原创示例 + 改写示范
│   └── corpus.md                # 参考语料（注意版权）
├── scripts/
│   └── validate.mjs             # 结构自检脚本
└── .github/workflows/validate.yml
```

## 自定义

- **换语料**：把你的歌词按 `corpus.md` 的格式放进去，再让 AI 对照 `style-guide.md` 的方法拆解，更新“样本对照”表。
- **加 Chant**：在 `chant.md` 的音节表和“现成 Chant 备选”里补条目，注意别和原作咒语撞车。
- **加母题**：在 `style-guide.md` 的母题矩阵里加一行（人设 / 冲突 / 意象 / 推荐辙 / 收尾方向）。
- **加方言**：在 `lexicon.md` 对应分类补词，标注语气和风险。
- **调尺度**：改 `SKILL.md` 的“输入参数”和“自检”两节，比如允许更狠的自嘲，或要求更短。

改完跑一下自检：

```bash
node scripts/validate.mjs
```

## 发布到 GitHub

仓库已在本地初始化并完成首次提交。换成本人仓库地址后推送即可：

```bash
git remote add origin https://github.com/<your-name>/northeast-lyrics.git
git push -u origin main
```

首次提交使用的是占位作者（`northeast-lyrics`）。想换成自己，先设置 Git 身份再改写作者：

```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"
git commit --amend --reset-author --no-edit
```

推之前建议在 GitHub 仓库里确认 License 显示为 MIT，并决定是否保留 `references/corpus.md`（见下方版权说明）。

## 版权与免责声明

- 代码、文档、原创示例：MIT，可自由使用、修改、商用。
- `references/corpus.md` 中的参考语料版权归**原作者/原唱**所有，仅用于学习风格，**不得抄袭、洗稿或商业使用**。公开发布或商用前，请删除该文件或自行取得授权。
- 本技能生成的内容由使用者自行负责，请勿用于地域歧视、人身攻击或侵犯他人名誉。

## 贡献

欢迎提 PR：新增母题、方言词、原创示例、英文 README、其他方言版本（川渝、天津、陕西……）。

提交前：

```bash
node scripts/validate.mjs
```

## License

[MIT](LICENSE)
