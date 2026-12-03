<!--
OpenFormosa README 範本（繁體中文版）。規範見 README-GUIDE.md。
複製後：替換所有 {{...}}，刪除不適用的選用段落與這段註解。
英文版用 README-TEMPLATE.en.md，章節一一對應。
-->

<p align="center"><img src="assets/banner.png" alt="{{專案名稱}} {{中文俗名}}" width="100%"></p>

# {{專案名稱}}

{{專案名稱}} 是{{一句話說明它是什麼、給誰用}}。{{第二句：它和現有做法最大的差別，有數字就附條件}}。

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-0b6b50?style=flat-square" alt="License: Apache 2.0"></a>
  <!-- 選用：有模型或資料集 -->
  <a href="https://huggingface.co/OpenFormosa/{{HF_REPO}}"><img src="https://img.shields.io/badge/Hugging%20Face-model-154f83?style=flat-square" alt="Hugging Face"></a>
  <!-- 選用：有線上試用 -->
  <a href="{{DEMO_URL}}"><img src="https://img.shields.io/badge/demo-try%20it-c64332?style=flat-square" alt="Demo"></a>
  <!-- 選用：是套件 -->
  <img src="https://img.shields.io/badge/python-{{版本}}-64584c?style=flat-square" alt="Python {{版本}}">
  <a href="https://discord.gg/N4YnrjjcW7"><img src="https://img.shields.io/badge/Discord-join-17120d?style=flat-square" alt="Discord"></a>
</p>

<p align="center"><b>繁體中文</b> · <a href="README.en.md">English</a></p>

<p align="center">
  <a href="{{DEMO_URL}}">線上試用</a> · <a href="https://huggingface.co/OpenFormosa/{{HF_REPO}}">模型</a> · <a href="docs/">文件</a> · <a href="https://openformosa.com/community/">社群</a>
</p>

## 為什麼做這個

{{現有工具在台灣情境遇到的具體困難，舉一個例子。}}{{這個專案怎麼處理。}}{{選用：命名由來，最多三句。}}

## 快速開始

1. 安裝：

   ```bash
   pip install {{套件名稱}}
   ```

2. 執行第一個例子：

   ```python
   {{最短可執行範例}}
   ```

3. {{成功的樣子，例如「打開 hello.wav 會聽到……」}}

## 安裝

| 項目 | 需求 |
| --- | --- |
| Python | {{版本}} |
| 作業系統 | {{Linux、macOS}} |
| 硬體 | {{GPU／Apple Silicon／CPU}} |

{{從原始碼安裝、選用功能（extras）的說明。}}

## 使用範例

### {{最常用的情境}}

{{一句話說明什麼時候用。}}

```python
{{範例}}
```

### {{第二常用的情境}}

{{...}}

## 效果

<!-- 模型與評測專案必要，其他專案可刪除 -->

| 系統 | 條件 | {{指標}} ↓ |
| --- | --- | ---: |
| **{{專案名稱}}** | {{條件}} | **{{數字}}** |
| {{比較對象}} | {{同一測試集}} | {{數字}} |

**怎麼讀這些數字：** {{用一般人懂的話解釋，例如「每 100 個字，唸錯從約 11 個降到 7 個」。}}

{{測試集是內部或公開、評測方式，一句話。}}

## 文件

- [{{主題}}](docs/{{檔名}}.md)
- [{{主題}}](docs/{{檔名}}.md)

## 限制

- {{已知失敗情境}}
- {{硬體需求}}
- {{還不能做的事}}

## 參與貢獻

OpenFormosa 是社群專案，每個人都可以是貢獻者。

- 討論與提問：[Discord](https://discord.gg/N4YnrjjcW7) 或 [社群頁](https://openformosa.com/community/)
- 回報問題或提議功能：[Issues](../../issues)
- 送出修改：請先讀[貢獻指南](https://openformosa.com/contributing/)
- 一般聯絡：<hello@openformosa.com>
- 安全問題：<security@openformosa.com>（請不要公開發 issue）
- 行為準則：[openformosa.com/code-of-conduct](https://openformosa.com/code-of-conduct/)，回報請寄 <conduct@openformosa.com>

## 授權

本 repository 的程式碼與文件以 [Apache License 2.0](LICENSE) 釋出，© 2026 OpenFormosa contributors。

<!-- 有模型權重時，選一句： -->
模型權重同樣以 Apache License 2.0 釋出。
<!-- BlueMagpie V1 專用：
BlueMagpie V1 的模型權重與內附語者向量依 Hugging Face 模型卡的條款使用，內附語者向量僅限非商用。這部分不在 Apache License 2.0 範圍內。
-->

<!-- 有第三方內容時： -->
{{第三方內容}}不在此授權範圍內，依其原始條款使用。

## 致謝

本專案的運算資源與研究支持來自 Taipei-1、臺大語音實驗室（NTU Speech Lab）與 NTU SPML Lab。感謝每一位提出問題、送出 PR 與參與討論的貢獻者。

完整的致謝名單請見 [OpenFormosa 官網致謝區](https://openformosa.com/community/#thanks)。

## 引用

<!-- 模型與評測專案建議保留 -->

```bibtex
@misc{openformosa{{簡稱}}2026,
  title  = {{{專案名稱}}: {{英文副標}}},
  author = {{OpenFormosa contributors}},
  year   = {2026},
  url    = {https://github.com/OpenFormosa/{{REPO}}}
}
```

<!--
PR 檢查清單（貼到 PR 描述）：
- [ ] 章節順序與 README-GUIDE 第 4 節相同，只有一個 H1
- [ ] README.md 與 README.en.md 章節一一對應
- [ ] 徽章順序正確、最多 5 個、flat-square、無 logo
- [ ] 快速開始 3 步內，最後一步寫出成功的樣子
- [ ] 數字附比較對象與條件
- [ ] 無破折號；台灣用語；中英之間有空格
- [ ] 授權如實（BlueMagpie V1 例外）；著作權人為 OpenFormosa contributors
- [ ] 致謝為固定文字；無個人姓名
- [ ] 未描述訓練資料來源
- [ ] 沒有刪掉仍正確的技術內容（移到 docs/ 時附連結）
-->
