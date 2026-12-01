# 名古屋旅遊

以 Three.js 即時渲染的 60 秒直式紙地圖動畫。可在網頁播放、暫停和拖曳進度。四位人物使用輪廓裁切紙片，車輛使用 3D 模型。

## 本機預覽

在 repo 根目錄啟動靜態伺服器，例如執行 `python -m http.server 8000`，再開啟 http://localhost:8000。瀏覽器需支援 WebGL。

## 程式碼

- `film.js` 負責時間軸、鏡頭、紙片和場景渲染。
- `miniatures.js` 和 `vehicle-cues.js` 負責車輛模型及行駛、停靠。
- `clearance.js` 驗證人物和車輛的動線間距。
- `transit-times.js` 繪製車程字幕。
- `player.js` 提供網頁播放控制。
- `render.mjs` 可用 Node.js 24、Microsoft Edge 和 FFmpeg 匯出 MP4。透過 `EDGE_PATH` 和 `FFMPEG_PATH` 指定本機執行檔，然後執行 `node render.mjs export`。

底圖採用[日本國土地理院標準地圖](https://maps.gsi.go.jp/development/ichiran.html)，並配合動畫調色。地標和人物紙片使用生成式圖像。Three.js 的授權見 `vendor/THREE-LICENSE.txt`。
