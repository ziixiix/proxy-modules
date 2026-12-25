# proxy-modules

自用代理模块合集，支持 Shadowrocket / Surge / Loon / Quantumult X / Stash。

作者：TG [@ziixiix](https://t.me/ziixiix)

## Nicegram 会员

Nicegram 会员状态模块，覆盖 `nicegram.cloud` 用户信息接口与 Qonversion 订阅校验，纯 jq 实现，无需脚本文件。

| 客户端 | 文件 | 导入链接 |
|---|---|---|
| Shadowrocket / Surge | `nicegram/Zii-Nicegram.sgmodule` | [点击导入](https://raw.githubusercontent.com/ziixiix/proxy-modules/main/nicegram/Zii-Nicegram.sgmodule) |
| Loon | `nicegram/Zii-Nicegram.plugin` | [点击导入](https://raw.githubusercontent.com/ziixiix/proxy-modules/main/nicegram/Zii-Nicegram.plugin) |
| Quantumult X（需 1.5.2 845+） | `nicegram/Zii-Nicegram.snippet` | [点击导入](https://raw.githubusercontent.com/ziixiix/proxy-modules/main/nicegram/Zii-Nicegram.snippet) |
| Stash（需 2.8+） | `nicegram/Zii-Nicegram.stoverride` | [点击导入](https://raw.githubusercontent.com/ziixiix/proxy-modules/main/nicegram/Zii-Nicegram.stoverride) |

使用前请开启 HTTPS 解密（MITM）并信任证书。导入后重启 Nicegram 生效。

## YouTube+Music合并版

YouTube / YouTube Music 去广告、画中画与后台播放，开关在模块的「编辑参数」里改（屏蔽上传按钮、屏蔽选段按钮、屏蔽 Shorts 按钮、字幕翻译语言）。

| 客户端 | 文件 | 导入链接 |
|---|---|---|
| Shadowrocket / Surge | `youtube/Zii-YouTube.sgmodule` | [点击导入](https://raw.githubusercontent.com/ziixiix/proxy-modules/main/youtube/Zii-YouTube.sgmodule) |

脚本来源：Maasea / Civili，合并整理。

## Reddit 去广告

Reddit 过滤推广、关 NSFW 提示、自动开启翻译。Shadowrocket / Surge 版翻译开关在模块的「编辑参数」里改，其他客户端翻译固定开启。冷启动第一屏可能有一条广告，下拉刷新一次后消失，之后滑动无广告。

| 客户端 | 文件 | 导入链接 |
|---|---|---|
| Shadowrocket / Surge | `reddit/Zii-Reddit.sgmodule` | [点击导入](https://raw.githubusercontent.com/ziixiix/proxy-modules/main/reddit/Zii-Reddit.sgmodule) |
| Loon | `reddit/Zii-Reddit.plugin` | [点击导入](https://raw.githubusercontent.com/ziixiix/proxy-modules/main/reddit/Zii-Reddit.plugin) |
| Quantumult X（需 1.5.2 845+） | `reddit/Zii-Reddit.snippet` | [点击导入](https://raw.githubusercontent.com/ziixiix/proxy-modules/main/reddit/Zii-Reddit.snippet) |
| Stash（需 2.8+） | `reddit/Zii-Reddit.stoverride` | [点击导入](https://raw.githubusercontent.com/ziixiix/proxy-modules/main/reddit/Zii-Reddit.stoverride) |

## 说明

- 模块仅供学习交流，请勿转载贩卖。
- 接口改版可能导致失效，欢迎反馈。
