# proxy-modules

自用代理模块合集，支持 Shadowrocket / Surge / Loon / Quantumult X / Stash。

作者：TG [@ziixiix](https://t.me/ziixiix)

## Nicegram 会员

Nicegram 会员状态模块，覆盖 `nicegram.cloud` 用户信息接口与 Qonversion 订阅校验，纯 jq 实现，无需脚本文件。

| 客户端 | 文件 | 导入链接 |
|---|---|---|
| Shadowrocket / Surge | `nicegram/Nicegram-Shadowrocket-Surge.sgmodule` | [点击导入](https://raw.githubusercontent.com/ziixiix/proxy-modules/main/nicegram/Nicegram-Shadowrocket-Surge.sgmodule) |
| Loon | `nicegram/Nicegram-Loon.plugin` | [点击导入](https://raw.githubusercontent.com/ziixiix/proxy-modules/main/nicegram/Nicegram-Loon.plugin) |
| Quantumult X（需 1.5.2 845+） | `nicegram/Nicegram-QuantumultX.snippet` | [点击导入](https://raw.githubusercontent.com/ziixiix/proxy-modules/main/nicegram/Nicegram-QuantumultX.snippet) |
| Stash（需 2.8+） | `nicegram/Nicegram-Stash.stoverride` | [点击导入](https://raw.githubusercontent.com/ziixiix/proxy-modules/main/nicegram/Nicegram-Stash.stoverride) |

使用前请开启 HTTPS 解密（MITM）并信任证书。导入后重启 Nicegram 生效。

## YouTube 合并版

YouTube / YouTube Music 去广告、画中画与后台播放，开关在模块的「编辑参数」里改（屏蔽上传按钮、屏蔽选段按钮、屏蔽 Shorts 按钮、字幕翻译语言）。

| 客户端 | 文件 | 导入链接 |
|---|---|---|
| Shadowrocket / Surge | `youtube/YouTube-Shadowrocket-Surge.sgmodule` | [点击导入](https://raw.githubusercontent.com/ziixiix/proxy-modules/main/youtube/YouTube-Shadowrocket-Surge.sgmodule) |

脚本来源：Maasea / Civili，合并整理。

## 说明

- 模块仅供学习交流，请勿转载贩卖。
- 接口改版可能导致失效，欢迎反馈。
