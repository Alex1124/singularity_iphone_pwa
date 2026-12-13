# 奇點・精神修煉 20261213ver

2026-12-13 優化版：iPhone／Android 通用的冥想修煉 PWA，部署目標為 GitHub Pages
（`https://alex1124.github.io/singularity_iphone_pwa/`）。

## 功能

- **課程**：5 大境界 × 4 小境界＝20 課，另有 5 分鐘休息課；每課 5 階段
  （澄淨心思、構建模型、操作與維持、自我驗證準備、回歸現實），
  時長可選 5／10／20 分鐘。開始、暫停、繼續（AI 語音從暫停處接續）、
  重聽指引、提早結束（標示「已中斷（未完成）」）皆完整支援。
- **AI 自然語音**：六種 20–30 歲年輕聽感的預錄 AI 語音
  （Arbor 隨和百搭、Breeze 活潑真誠、Ember 自信樂觀、Juniper 開朗積極、
  Maple 愉快坦率、Sol 機敏自在），每種 83 段、共 498 段，
  涵蓋 20 課＋休息課的每階段引導、長段落中段提醒、試聽與結束引導。
  字幕隨播放進度逐句亮起，語速可微調並保留自然音高。
  封裝格式為純文字：每種聲音一個語音包 `assets/voice-<key>.js`
  （83 段原始 mp3 位元組的 base64 對照表），只在選定該聲音時載入該包、
  解碼為 Blob/objectURL 播放，切換聲音會釋放舊 objectURL 與舊包資料，
  不會一次載入六包；載入失敗時自動改用裝置語音。
  這些是相近風格的 AI 語音，**非 ChatGPT 原聲**；
  較低沉成熟的 Cove、Spruce 未納入。
- **裝置語音**：也可改用系統預設聲音或裝置提供的中文聲音
  （Android 上會列出 Google 國語等 Android／Google 語音）。
  Apple 不開放 Siri 聲音（包括 Siri 聲音 2）給網頁使用，
  因此它不會出現在清單中，選「系統預設」也不等同 Siri 聲音 2。
  系統預設無聲時會自動改用裝置最佳中文聲音並提示。
- **3D 空間動畫**：中央原點奇點隨呼吸（吸 4 秒、呼 6 秒）脹縮，
  左右（X／琥珀）、上下（Y／青）、前後（Z／綠）三軸有標籤與箭頭，
  地面透視網格呈現深度；凝點、延線、成面、立界、節點成域、光點流轉、
  物件變化、邊界重組歸一等想像畫面都在 3D 空間中呈現，
  並有即時方向提示。可拖曳旋轉視角、雙指或按鈕縮放、開關自動旋轉、
  重置視角，或切回 2D 平面模式。WebGL 不可用時自動退回 2D。
- **試煉與日誌**：記憶配對與三維移動試煉（反思型課程為書寫任務）；
  修煉日誌（專注／不適程度、筆記、試煉結果）只存在本機
  `localStorage`，可匯出 JSON。無帳號、無追蹤、無外部請求。
- **PWA**：manifest、SVG 圖示與 service worker 齊備（manifest 另引用儲存庫
  根目錄既有的 `icon-192.png`／`icon-512.png` 作為安裝圖示，請勿刪除這兩個檔）；
  核心檔案預先快取可離線開啟，AI 語音只快取實際選用過的聲音包。
  練習中會嘗試以 Wake Lock 保持螢幕開啟；切換到背景會自動暫停。
- **其他**：靜音模式（只顯示文字）、呼吸引導提示、環境底音與階段鈴聲
  （WebAudio 合成）、專注模式、弱化文字、降低動畫強度。

## 部署到 GitHub Pages

本封裝**只含 UTF-8 文字檔**（html／js／md／txt／webmanifest／svg／.nojekyll，
無 mp3／png 二進位檔），總量約 19.3 MiB。因為上傳通道（GitHub 連接器
snapshot push）只接受 UTF-8 文字檔、單次上限 16 MiB，建議**分兩批 push**
（每批皆 < 16 MiB）：

- **第一批**（約 10.4 MiB）：`.nojekyll`、`index.html`、`sw.js`、
  `assets/three.min.js`、`assets/manifest.webmanifest`、`assets/icon.svg`、
  `README.md`、`TEST-REPORT.md`、`assets/voice-arbor.js`、
  `assets/voice-breeze.js`、`assets/voice-ember.js`
- **第二批**（約 8.9 MiB）：`assets/voice-juniper.js`、`assets/voice-maple.js`、
  `assets/voice-sol.js`、`SHA256SUMS.txt`

1. 將上述檔案放到儲存庫 `Alex1124/singularity_iphone_pwa` 的根目錄
   （`assets/` 保持相對結構），取代舊版檔案；舊檔案若不在新版清單中請一併
   移除，**但保留根目錄既有的 `icon-192.png`／`icon-512.png`**——
   manifest 與 apple-touch-icon 引用它們（純文字封裝不含 png）。
   第一批完成後網站即可運作（Arbor／Breeze／Ember 可用，
   其餘三種聲音在第二批完成前會自動改用裝置語音）。
2. 在 GitHub 儲存庫 Settings → Pages 選擇以預設分支根目錄發布。
3. 所有路徑皆為相對路徑，在子路徑 `/singularity_iphone_pwa/` 下可正常運作，
   不需要改任何設定。
4. 使用者第一次開啟需連網（service worker 預先快取核心檔案約 1.0 MB）；
   選定 AI 聲音時再下載該聲音包（約 3.0–3.2 MiB）並快取，
   之後可離線開啟與播放已選用過的聲音。
5. 日後更新版本時，請同步更改 `sw.js` 內的快取名稱與頁面版本字樣，
   使用者重新整理即可取得新版（HTML 為 network-first）。

本機預覽：

```sh
python3 -m http.server 8000
# 開啟 http://localhost:8000/
```

（直接以 `file://` 開啟也能練習，但 service worker 與部分瀏覽器語音功能需要 http(s) 環境。）

## 檔案結構

```
index.html                  主程式（HTML/CSS/JS 單檔）
sw.js                       service worker（離線快取）
.nojekyll                   GitHub Pages 停用 Jekyll 處理
assets/
  three.min.js              Three.js（本地檔案，無 CDN 依賴）
  manifest.webmanifest      PWA manifest（版本 20261213ver）
  icon.svg                  文字 SVG 圖示（另引用 repo 根目錄 icon-192/512.png）
  voice-arbor.js            Arbor 語音包（83 段 base64，選定時才載入）
  voice-breeze.js           Breeze 語音包
  voice-ember.js            Ember 語音包
  voice-juniper.js          Juniper 語音包
  voice-maple.js            Maple 語音包
  voice-sol.js              Sol 語音包
README.md                   本文件
TEST-REPORT.md              發布前測試報告
SHA256SUMS.txt              全部檔案的 SHA-256 校驗碼
```

同名 zip 僅供備份，部署以本資料夾的文字檔分兩批 push 為準。

## 隱私與安全

- 無 API 金鑰、密碼或 token；無任何外部網路請求（字型改用系統繁中字體）。
- 頁面設有 Content-Security-Policy，限制只能載入同源資源。
- 日誌筆記以 `textContent` 呈現，不會被當成 HTML 執行。
- 修煉紀錄只存在使用者瀏覽器的 `localStorage`，清除瀏覽資料即消失；
  重要紀錄請用「匯出 JSON」備份。

## 使用界線

奇點、精神能量與維度是想像模型的名稱，不是物理或超自然能力。
不要以修煉代替睡眠、強迫屏息或追求失去身體感。
若頭暈、心悸、焦慮或現實感降低，請結束練習、睜眼休息；
持續不適時尋求專業協助。
