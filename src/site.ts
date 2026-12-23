// 全站文案集中在这里，改字不用翻组件。

export const SITE = {
  name: "pengyu",
  tagline: "Linux 桌面与 AI agent 的调试笔记",
  description:
    "软件工程师。在 openSUSE + KDE Plasma 上折腾底层，搭自己的多 agent 工作流，并把定位问题的过程写清楚。",
  // 留空则不渲染任何邮箱链接（不留假地址：能点但点了是死的，比没有更糟）。
  email: "weipengyufirst@outlook.com",
  links: [
    { label: "GitHub", href: "https://github.com/WeiPengyu407" },
    { label: "RSS", href: "/rss.xml" },
  ],
};

// 小字先给方位，大字才表态。少了小字这一层，大字就成了没有着落的口号。
//
// 标题写法上有两条硬规矩，都是「读起来突兀」的解药：
// 1. 每个分句自带主谓，不靠上一行小字借主语——残句一定突兀。
// 2. 落点要是判断（这是什么），不是动作流水（我做 A 然后做 B）。
//    悬空的叙述句读着像段落的第二句，缺掉的那个「第一句」就是突兀感的来源。
export const HERO = {
  eyebrow: "调试笔记",
  title: "我在 Linux 桌面上折腾底层，踩过的坑都写在这里。",
  lede: "给 KDE Plasma 换了个锁屏，桌面底下那条面板就没了。还有一回，我让两个 AI agent 互相派活，信箱里明明有任务，读出来却是空的。两回都没报错。",
};

export const ABOUT = [
  "软件工程师。日常在 openSUSE Tumbleweed + KDE Plasma Wayland 上折腾。",
  "业余在搭一套自己的 AI 工作流：让多个 agent 共享一份持久记忆，并且互相验收对方的活。",
  "我只写自己动手试过的事。起初猜错了什么，后来又是怎么查出来的，都一并写下来。",
];

// 有公开仓库就把 href 指向仓库首页。没有就留空，模板会把项目名显示成纯文本。
export const PROJECTS = [
  {
    name: "方块补全",
    blurb:
      "给 PCL2 配的 Minecraft Java 版下载器。装新实例时按哈希去重，同一份资源有好几个名字也只下载一次。启动还归 PCL2。",
    finding:
      "怎么知道装完真能玩？在 Windows Server 2025 上用 PCL2 进了原版 1.20.1 的试玩世界。按住空格 1.5 秒，退出后查存档，里面记了 3 次跳跃。",
    href: "https://github.com/WeiPengyu407/craft-download-companion",
  },
  {
    name: "AGENTS.md 逐行对照",
    blurb:
      "给 Linux 版 ChatGPT 自带的编辑器打了个补丁。改一行绿色源码，上方的 Markdown 预览跟着变。点预览就能跳回对应的源码行。",
    finding:
      "窗口一窄，一行源码能折成好几行，行号却没变。用 DOM Range 量出浏览器在哪个字换了行，预览才能跟着对齐。",
    href: "https://github.com/WeiPengyu407/agents-md-linux",
  },
  {
    name: "picture-lock",
    blurb: "把 Windows 的图片密码锁屏搬到 KDE Plasma Wayland。",
    finding: "为了改完代码就能试，我把锁屏目录换成了软链接。再一锁屏，出来的还是 KDE 默认的密码框，日志里连句提示都没有。",
    href: "",
  },
  {
    name: "双 agent 外置大脑",
    blurb:
      "让 Kimi Code 和 Cursor 共用一个 Obsidian vault 当记忆，配异步信箱协议和回写纪律。",
    finding: "有项任务标了「已完成」。我追问 Kimi 当时验了哪几步，它回了六个字——「不确定，无记录」。",
    href: "",
  },
  {
    name: "女娲造人",
    blurb: "输入一个人名，自动调研并产出一套可运行的人物思维框架 skill。",
    finding: "语录好找。碰上一件他没谈过的事，他会先问什么，又会怎么下判断？",
    href: "",
  },
  {
    name: "music-unlock",
    blurb:
      "加密音乐转普通音频的桌面工具：网易云 .ncm、QQ 音乐 .qmc/.mflac/.mgg、Apple Music。拖进去就行。",
    finding: "",
    href: "https://github.com/WeiPengyu407/music-unlock",
  },
  {
    name: "kimi-webui-ctrl-s-fix",
    blurb:
      "给 Kimi Code Web 写的 Ctrl+S 脚本。原想拦住浏览器的「保存页面」，第一版把「插嘴」也拦了。",
    finding:
      "ProseMirror 会跳过已被取消的按键。新版改在冒泡阶段兜底。实测 Kimi Code 2.10.1，不装脚本也能插嘴。",
    href: "https://github.com/WeiPengyu407/kimi-webui-ctrl-s-fix",
  },
  {
    name: "wx-remote",
    blurb: "用手机微信远程指挥自己电脑上的 AI 编程助手，常驻守护进程，现在还在跑。",
    finding: "",
    href: "",
  },
  {
    name: "deskpet",
    // finding 留空是故意的：我不知道它踩过什么坑，编一条比空着糟。
    blurb:
      "Wayland 上的桌面宠物。GTK3 + gtk-layer-shell 做透明置顶窗口，木偶式肢体动画，点了会冒气泡说话。",
    finding: "",
    href: "",
  },
];
