# OpenFormosa README 規範（草稿 v0.1）

> 狀態：草稿，待 Eric 審閱。定案後放到 `OpenFormosa/.github`，所有 repo 沿用。
> 視覺與敘事的共通原則見 [BRAND-STYLE.md](BRAND-STYLE.md)。可直接複製的範本見 [README-TEMPLATE.md](templates/README.md) 與 [README-TEMPLATE.en.md](templates/README.en.md)。

## 1. 為什麼要統一

目前 7 個 repo 的 README 各自長大。有的只有英文，有的只有中文。有的有徽章，有的沒有。授權段寫法有 4 種。致謝段只有 0 個 repo 有。

讀者在 repo 之間跳轉時，每次都要重新找「怎麼裝」「能不能商用」「去哪裡問」。統一格式可以讓讀者在 10 秒內找到這三件事。新貢獻者也可以照範本寫，不用猜。

## 2. 三條核心原則

1. **先講為什麼，再講怎麼做。** 第一段說明這個專案解決什麼問題。安裝步驟放在後面。
2. **每個 README 回答同一組問題，順序也相同。** 它是什麼？為什麼做？怎麼開始？效果如何？有什麼限制？怎麼參與？授權是什麼？
3. **簡單但完整。** README 是入口，不是手冊。超過一個畫面的細節移到 `docs/`，README 只留連結。

## 3. 檔案與語言

| 檔案 | 內容 |
| --- | --- |
| `README.md` | 繁體中文，完整版 |
| `README.en.md` | 英文，章節與 `README.md` 一一對應 |
| `assets/banner.png` | 橫幅，1280×320，依 BRAND-STYLE 產生 |
| `docs/` | 詳細文件。中文放 `docs/`，英文放 `docs/en/` |

- 兩個語言版本的章節數、順序、程式碼範例要完全一致。數字只能改一處時，先改中文版，同一個 PR 內同步英文版。
- 兩個檔案的第一行橫幅下方都放語言切換列：`**繁體中文** · [English](README.en.md)`。
- 不在同一份 README 裡中英交錯。唯一例外是「授權」段的法律句子可以中英並列。
- 程式碼註解與 CLI 輸出維持英文，避免兩版範例不同步。

**為什麼選中文為主。** OpenFormosa 的主體是台灣社群。中文版是完整版，英文版是給國際研究者的對照版。現有 Barbet 已用 `docs/en/README_en.md`，統一後改為根目錄的 `README.en.md`，GitHub 讀者比較容易找到。

## 4. 固定章節順序

只有一個 `#`（H1）。固定章節用 `##`（H2）。章節內需要分段才用 `###`（H3）。不使用 `####` 以下。

| 順序 | 中文標題 | English heading | 必要性 |
| ---: | --- | --- | --- |
| 0 | 橫幅、H1、一句話、徽章列、語言切換、入口連結 | Banner, H1, one-liner, badges, language switch, entry links | 必要 |
| 1 | `## 為什麼做這個` | `## Why` | 必要 |
| 2 | `## 快速開始` | `## Quick start` | 必要 |
| 3 | `## 安裝` | `## Installation` | 必要，網站類可寫本機預覽 |
| 4 | `## 使用範例` | `## Usage` | 必要 |
| 5 | `## 效果` | `## Results` | 模型與評測專案必要，其他選用 |
| 6 | `## 文件` | `## Documentation` | 有 `docs/` 時必要 |
| 7 | `## 限制` | `## Limitations` | 模型必要，其他選用 |
| 8 | `## 參與貢獻` | `## Contributing` | 必要 |
| 9 | `## 授權` | `## License` | 必要 |
| 10 | `## 致謝` | `## Acknowledgements` | 必要 |
| 11 | `## 引用` | `## Citation` | 模型與評測專案建議 |

- 專案特有的內容（例如 BlueMagpie 的「批次推論引擎」、barbet-harness-library 的「瀏覽技能」）放在 `## 使用範例` 底下當 H3，或移到 `docs/`。
- 「命名由來」這類故事放在 `## 為什麼做這個` 的最後一段，最多三句。
- README 超過 300 行時，加目錄（放在入口連結之後）。

## 5. 開頭區塊（第 0 段）

開頭區塊決定讀者是否繼續看。它固定長這樣：

```markdown
<p align="center"><img src="assets/banner.png" alt="BlueMagpie-TTS 藍鵲" width="100%"></p>

# BlueMagpie-TTS

一句話說明它是什麼、給誰用。第二句說明它和現有做法最大的差別。

[徽章列]

**繁體中文** · [English](README.en.md)

[線上試用](...) · [模型](...) · [文件](...) · [Discord](https://discord.gg/N4YnrjjcW7)
```

- H1 用正式名稱，保留 hyphen，例如 `BlueMagpie-TTS`。中文俗名（藍鵲）放在橫幅與一句話裡，不放進 H1。
- 一句話以主詞開頭：「BlueMagpie-TTS 是……」。不超過 60 個字。
- 有數字時，數字要附比較對象與條件，例如「在同一份內部測試集上，CER 從 11.45% 降到 7.44%」。

## 6. 徽章

徽章只放讀者做決定需要的資訊。固定順序，最多 5 個，全部用 `style=flat-square`。

| 順序 | 徽章 | 何時放 | 顏色 |
| ---: | --- | --- | --- |
| 1 | License | 一律 | `0b6b50`（綠） |
| 2 | Hugging Face | 有模型或資料集 | `154f83`（藍） |
| 3 | Demo | 有線上試用 | `c64332`（紅） |
| 4 | Python / Node 版本 | 是套件時 | `64584c`（灰） |
| 5 | Discord | 一律 | `17120d`（墨） |

範例：

```markdown
<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-0b6b50?style=flat-square" alt="License: Apache 2.0"></a>
  <a href="https://huggingface.co/OpenFormosa/BlueMagpie-TTS"><img src="https://img.shields.io/badge/Hugging%20Face-model-154f83?style=flat-square" alt="Hugging Face"></a>
  <a href="https://huggingface.co/spaces/voidful/BlueMagpie-TTS-Demo"><img src="https://img.shields.io/badge/demo-try%20it-c64332?style=flat-square" alt="Demo"></a>
  <img src="https://img.shields.io/badge/python-3.10%E2%80%933.12-64584c?style=flat-square" alt="Python 3.10 to 3.12">
  <a href="https://discord.gg/N4YnrjjcW7"><img src="https://img.shields.io/badge/Discord-join-17120d?style=flat-square" alt="Discord"></a>
</p>
```

- 不放 logo 參數，避免第三方商標散落在每個 README。
- 不放 star、download 數這類會變動、也不幫助讀者做決定的徽章。
- 不放和事實不符的徽章，例如程式碼還沒有 CI 就不放 build passing。

## 7. 各章節寫法

### 為什麼做這個

- 2 到 4 句。先講現有工具在台灣情境的具體困難，再講這個專案怎麼處理。
- 用具體例子。例如「這個 feature 明天上線」這種中英夾雜的句子。
- 不寫願景口號。避免「以台灣為根」「開啟新篇章」這類句子（與網站的用語規則一致）。

### 快速開始

- 最多 3 步。從零到看到第一個結果，目標 5 分鐘內。
- 每一步都是可以直接複製貼上的指令。
- 最後一步告訴讀者「成功的樣子」，例如「打開 `hello.wav` 會聽到……」。

### 安裝

- 先列支援環境表（語言版本、作業系統、硬體）。
- 選用功能用 `pip install -e ".[mlx]"` 這類 extras 寫法，並說明用途。

### 使用範例

- 從最常用到最少用排列。
- 每個範例前一句說明「什麼時候用這個」。

### 效果

- 表格必須寫清楚：比較對象、測試集、條件、指標方向（↓ 越低越好）。
- 表格下方一句「怎麼讀這些數字」，用一般人懂的話解釋。例如「每 100 個字，唸錯從約 11 個降到 7 個」。
- 內部測試集要明說是內部測試集。
- 不描述訓練資料的來源與內容。需要時只寫「訓練資料不公開」。

### 限制

- 條列已知的失敗情境與硬體需求。
- 誠實寫出還不能做的事。這比宣稱能力更能建立信任。

### 參與貢獻（固定文字，見範本）

連到網站的[貢獻指南](https://openformosa.com/contributing/)與[行為準則](https://openformosa.com/code-of-conduct/)、Discord、openformosa.com/community/，並列出三個信箱：一般聯絡 hello@、安全問題 security@、行為準則 conduct@。

### 授權（固定句型，見範本）

- 程式碼與文件：Apache License 2.0。著作權人寫 `OpenFormosa contributors`。
- 模型權重：依各模型實際授權如實寫。今年新發布的模型與 Barbet 為 Apache 2.0。
- **BlueMagpie V1 例外**：內附的語者向量僅限非商用，V1 權重維持原授權。README 要明寫，不能統一寫成 Apache 2.0。
- 第三方內容（例如教育部教材、vendored 程式碼）另起一句，寫明維持原授權。

### 致謝（固定文字）

> 本專案的運算資源與研究支持來自 Taipei-1、臺大語音實驗室（NTU Speech Lab）與 NTU SPML Lab。感謝每一位提出問題、送出 PR 與參與討論的貢獻者。
>
> 完整的致謝名單請見 [OpenFormosa 官網致謝區](https://openformosa.com/community/#thanks)。

- 不寫個人姓名。credit 屬於所有貢獻者。
- 完整名單只在官網致謝區維護。各 repo 只放固定文字與連結，不另列機構。
- Taipei-1 只寫 Taipei-1，不加其他單位或計畫名稱。

## 8. 寫作規則

**句子。** 一句只講一件事。每句有明確主詞。中文一句盡量不超過 40 字。

**標點。**
- 不使用破折號（— 與 ——）。改用句號開新句、逗號接續，或冒號帶出說明。
- 中文用全形標點；中文與英文、數字之間加半形空格，例如「輸出 48 kHz 語音」。
- 標題不加句號（README 與網站大標題規則不同，README 標題一律不加）。

**台灣用語。** 一律使用台灣慣用語。常見對照：

| 使用 | 不使用 |
| --- | --- |
| 程式、程式碼 | 程序（指 program 時）、代碼 |
| 檔案 | 文件（指 file 時） |
| 資料 | 數據（指 data 時） |
| 預設 | 默認 |
| 支援 | 支持（指 support 功能時） |
| 介面 | 接口、界面 |
| 執行 | 運行 |
| 品質 | 質量 |
| 網路 | 網絡 |
| 軟體、硬體 | 軟件、硬件 |
| 記憶體 | 內存 |
| 伺服器 | 服務器 |
| 函式、變數、物件 | 函數、變量、對象 |
| 演算法 | 算法 |
| 字元 | 字符 |
| 影片 | 視頻 |
| 範例 | 示例、樣例 |
| 推論 | 推理（指 inference 時） |
| 斷詞器 | 分詞器（指 tokenizer 時） |
| 最佳化 | 優化（技術文件中） |
| 透過 | 通過（指 via 時） |
| 登入 | 登錄 |
| 開源 | 開放原始碼 |
| 文字 | 文本 |
| 前後文、長前後文 | 上下文、長上下文 |
| 預先訓練 | 預訓練 |
| 運算資源 | 算力 |
| 採用 | 導入 |
| 查詢 | 查找 |
| 擴充 | 擴展 |
| 情境 | 場景 |
| 詞彙表 | 詞表 |
| 點選 | 點擊 |
| 端對端 | 端到端 |
| 自行開發 | 自研 |

**名稱。** 模型名稱保留英文正式名稱與 hyphen：Barbet、BlueMagpie-TTS、BlackBear-ASR、SikaDeer-OCR、PangolinTokenizer。中文俗名：五色鳥、藍鵲、黑熊、梅花鹿、穿山甲。台語英文寫 Taigi，台羅寫 Tâi-lô，台灣華語寫 Taiwan Mandarin。

**Emoji。** 標題不用 emoji。內文不用裝飾性 emoji。支援表可以用 ✅ 與 —。

## 9. 不要寫的內容

- 訓練資料的來源、名稱、規模與組成。
- 尚未公開的數字、模型或時程。
- 內部路徑、私有 repo 名稱、個人帳號下的暫時位置（除非它就是目前唯一的公開位置，例如 Demo Space）。
- 個人姓名（語者授權等必要的事實除外）。

## 10. 套用流程

1. 規範定案後，放到 `OpenFormosa/.github`（`README-GUIDE.md`、範本、`profile/README.md`）。
2. 每個 repo 開一個 PR：只重新編排與補齊固定段落，不刪除仍正確的技術內容。超過一個畫面的細節搬到 `docs/`。
3. 每個 PR 附檢查清單（見範本最後），由 Eric 審閱與合併。
4. ASR、OCR、TTS 的新 repo 直接從範本開始寫。

## 附錄 A：各 repo 現況盤點（2026-11-27）

| Repo | 語言 | 徽章 | 快速開始 | 授權段 | 致謝 | 主要調整 |
| --- | --- | --- | --- | --- | --- | --- |
| Barbet | 中文，英文在 `docs/en/` | 有，樣式不一（含 OpenAI logo） | 有 | 只有連結 | 無 | 移出英文版、換徽章、加為什麼、授權、致謝、貢獻 |
| BlueMagpie-TTS | 中文 | 只有 Colab | 有，很完整 | **無** | 無 | 469 行，細節移到 `docs/`；補授權（V1 例外）與致謝；開頭 emoji 移除；破折號改寫 |
| barbet-harness-library | 中英混合 | 無 | 有 | 有 | 無 | 已在 PR 7 改寫，對齊本範本章節即可 |
| OpenTaigi | 中文 | 無 | 有（本機開發） | 有，中英並列 | 無 | 補英文版、為什麼、貢獻、致謝 |
| PangolinBench | 英文 | 無 | 有 | 有 | 無 | 補中文版、為什麼、致謝；補安裝段 |
| ubi_tokenizer | 英文 | 無 | 有 | 有 | 無 | 補中文版、為什麼、致謝 |
| openformosa.com | 英文 | 無 | 有（本機預覽） | **無** | 無 | 補中文版、授權（Apache 2.0，舊貢獻 MIT 見 NOTICE）、致謝；部署細節移到 `docs/` |

## 附錄 B：需要 Eric 決定的事

1. **是否新建 `OpenFormosa/.github` repo。** 建議建立。GitHub 會把其中的 `profile/README.md` 顯示在組織首頁，並讓 CONTRIBUTING、CODE_OF_CONDUCT、SECURITY 自動套用到沒有這些檔案的 repo。
2. **中文為主、英文另檔的做法是否同意。** 替代方案是英文為主（國際研究者優先），或單檔雙語。
3. **README 中與訓練資料相關的描述，是否移除：**
   - barbet-harness-library：開頭連到 `OpenFormosa/barbet-long-context-sft` 資料集，並寫「部分技能由本地 Qwen 生成」，以及 SFT 資料改造提案一節。
   - OpenTaigi：列出教材來源（教育部《咱來學臺灣閩南語》、Taiwanese-Corpus/Lan-Lai-Oh-Taigi）。這是網站內容的來源與授權聲明，不是模型訓練資料，建議保留。
   - BlueMagpie-TTS：「應用場景與合作」寫「語音資料與語者授權」徵求合作。建議保留，因為它沒有描述現有資料。
4. **BlueMagpie V1 權重的原授權名稱。** 這個環境連不到 Hugging Face，無法核對模型卡上的授權字樣。請 Eric 提供，或同意 README 寫「V1 權重與內附語者向量依 Hugging Face 模型卡條款，語者向量僅限非商用」。
