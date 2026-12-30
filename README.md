# Glance · 分类占比

独立展示包。由 Glance 的组件装配器和 lifelog-visual 运行时加载，无第三方依赖、无联网、无内置业务查询。见 example.yml 与 contract.sql。

参数 distributionPath（默认 distribution）指定响应内的等长列数组路径。分类 / 非负权重 / 当前页面查询串（可省） / 系列色号 0–7（可省）。完整分母，禁止提前截断。shape 为 strip 或 ring，center 为环心单位。图例支持键盘浏览、触控及点击，窄屏环与图例纵排；系列色需双主题 --lifelog-s0…s7。分母为 0 时显示 —。 链接仅接受 ? 开头的本页参数。面向摘要，不分页。支持 Glance 深浅主题与容器布局。独立使用需配套注入 data-scope、样式和运行时。

验证：node --test tests/*.test.mjs
