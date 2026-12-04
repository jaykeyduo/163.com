# Surface: 提货单转报关单草单

mode: Operate

## Direction contract

THESIS: 工作台把单一窗口录入草单本身当作主工作面，左侧只负责把 DO 送进去、把 Excel/HTML 送出来，拒绝再做一张「关务仪表盘」。

OWN-WORLD: 海关夜班台——海军蓝侧栏、金线压边；草单区是单一窗口蓝头、黄底必填、灰底返填。打印版是宋体横版 JG01。

STORY: 制单员上传 DO，立刻看见能对着单一窗口填的一票；缺项用黄底说话。

FIRST VIEWPORT: 左栏 300px 上传与导出；右栏空态一句工作说明，载入后是完整单一窗口表头+表体。

FORM: 官方单证复刻（用户钉死草单格式）；code-led；seed 未掷，因本云端会话按任务原文无人应答。

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
