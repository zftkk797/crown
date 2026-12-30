/* 從 Firebase 主控台複製來的設定，貼在這裡就能連線。這些值本來就是公開的，不是密碼；
   誰能讀寫什麼，由資料庫規則管。空著的話，遊戲照樣能自己玩。
   firebase 是多人連線（crown-world），ai 是 AI（crown-ai），兩個互不影響，沒填的那個就是關著。
   ai 的格式：{firebase:{apiKey:'…',…整段 firebaseConfig},recaptcha:'reCAPTCHA 的網站金鑰'} */
window.SITE={firebase:null,ai:null};
/* 另外放的檔案：create.js 創角畫面，hero.js 像素小人（原始檔在 tools/hero/）；wonder.js 路上的事（文字在 wonder-text.js）；ai-core.js、ai-origin.js 自己寫出身，ai 有填才載入 */
document.addEventListener('DOMContentLoaded',()=>['create.js','hero.js','wonder-text.js','wonder.js',...(window.SITE.ai?['ai-core.js','ai-origin.js']:[])].forEach(f=>{const s=document.createElement('script');s.src=f;s.async=false;document.body.append(s)}));
