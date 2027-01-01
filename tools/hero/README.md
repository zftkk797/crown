# 像素小人

- `mk.py`：把位置表（B、HD、HIP、ACC）塞進 `hero.src.js`，產生最上層的 `hero.js`。改小人先改這裡，不要直接改 `hero.js`。
- `bake*.py`、`v4.py`、`act.py` 等：把 GPT 畫的原圖切成 `n/` 的遊戲圖。原圖沒放進倉庫，路徑寫死在 /tmp，要重跑得先把原圖放回去。
- `bakeh.py`：改頭的大小。現在是原本的 0.9 倍。
- `i/h-*-c*` 是原舊畫風圖資，保留作備援，不再是正常時裝渲染來源。

## 歷史時裝換色方案（停用）
`cos.py` 是換色表：每套時裝拿哪個職業的身體、哪個顏色換成什麼。改完跑 `cos.py` 再跑 `mk.py`。這份舊表只有歷史用途，2.1 不使用。

## 2.1 時裝
不啟用舊的 COS.json 職業換色表。120 套時裝均由 `costume-art.js` 以原本職業動作底圖為姿勢底層，另加每套的服裝版型、圖騰、頭飾與背部結構（黑翼等採用原有天使羽翼動作素材重新著色）。保留獨立頭部、種族、男女、握點、裝備、染色與存檔編號。這是遊戲內的可程序合成分層，而非雲端逐套生成的 126 張 PNG 原圖；原始 Google Drive 檔案未更改。
- `node tools/hero/costume_preview.cjs --bake` 重製站立快速預覽圖集與頭飾圖集。需要 `@napi-rs/canvas` 和 `sharp`。
- `HERO_ASSET_REV=8648573 python tools/hero/mk.py` 重建 renderer，保留原本角色資源的有效快取。
- `node tools/test_costumes.cjs` 分四個程序驗證所有 120 套男女 240 個站姿、240 組 11 格實際動畫及角色種族和配件。原有 `COS.json` 留存作歷史資料。
