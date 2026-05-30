# 🐢 CodeQuest — 學 Coding 小冒險

一個完全免費、可離線使用的 PWA 遊戲，幫助 8 歲小朋友由零開始學 JavaScript！

## 遊戲內容

| 關卡 | 主題 | 學習內容 |
|------|------|----------|
| 1 | 🏷️ 變數 | let、文字、數字 |
| 2 | 🎨 顏色 | CSS color、background |
| 3 | 🔄 Loop 循環 | for loop、i++ |
| 4 | 🔀 If / Else | 條件判斷、比較符號 |
| 5 | ⚡ Function | 定義、呼叫、return |
| 6 | 📋 Array 陣列 | 清單、index、push |

## 🚀 放上 GitHub Pages（5步完成）

### 第一步：建立 GitHub 帳號
去 [github.com](https://github.com) 免費註冊

### 第二步：建立新 Repository
- 點右上角 "+" → "New repository"
- Repository name 填：`codequest`
- 選 "Public"
- 點 "Create repository"

### 第三步：上傳所有檔案
把整個 `codequest` 資料夾的所有檔案上傳：
- 點 "uploading an existing file"
- 把所有檔案拖進去
- 點 "Commit changes"

### 第四步：開啟 GitHub Pages
- 進入 Repository → Settings → Pages
- Source 選 "Deploy from a branch"
- Branch 選 "main" → 點 Save

### 第五步：等幾分鐘
你的遊戲網址會係：
```
https://你的用戶名.github.io/codequest/
```

## 📱 安裝成 App（PWA）

**Android：** 打開 Chrome → 右上角選單 → 「加到主畫面」

**iPhone/iPad：** 打開 Safari → 底部分享按鈕 → 「加至主畫面」

## 🎮 遊戲特色

- ✅ 完全免費，無廣告
- ✅ 離線可玩（裝了之後不需要網絡）
- ✅ XP 進度自動儲存
- ✅ 中文介面，適合香港小朋友
- ✅ 每題有詳細解釋
- ✅ 小龜角色增加趣味性

## 🛠️ 加新關卡

打開 `js/levels.js`，跟著現有格式加新 level 物件即可！
每道題有三種類型：
- `"choice"` — 四選一
- `"blanks"` — 從選項選答案填空

## 圖標

如需自定圖標，替換 `icons/` 資料夾入面的 PNG 檔案：
- `icon-192.png` — 192×192 像素
- `icon-512.png` — 512×512 像素

推薦用 [favicon.io](https://favicon.io) 免費生成。
