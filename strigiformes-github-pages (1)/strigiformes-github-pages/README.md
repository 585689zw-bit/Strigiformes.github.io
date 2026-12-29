# Strigiformes｜GitHub Pages 網站

這是依照 Wix 公開頁面可讀取到的文字與圖片資源製作的第一版靜態網站。

## 檔案
- `index.html`：網站內容與結構
- `style.css`：版面、顏色、桌機與手機 RWD
- `script.js`：手機導覽選單與表單示範互動

## 發布到 GitHub Pages
1. 解壓縮此資料夾。
2. 將 `index.html`、`style.css`、`script.js` 上傳到你的 `585689zw.github.io` Repository 根目錄。
3. 在 Repository 的 Settings → Pages，選擇 Deploy from a branch、`main`、`/(root)`，儲存。
4. 等待部署完成後，開啟 `https://585689zw.github.io/`。

## 注意
- 圖片目前引用原 Wix CDN 圖片網址，需保持網路連線；若要完全獨立，之後可把圖片下載到 `images/` 並改成本地路徑。
- 生態影片按鈕目前連到 YouTube 搜尋結果，尚未嵌入 Wix 原本的影片。
- 社群表單目前只有前端版面，不會儲存或傳送資料；正式收件需串接表單服務。
- 此為依照公開頁面內容重製的第一版，非 Wix 原始碼匯出，因此無法保證與 Wix 每個像素完全一致。
