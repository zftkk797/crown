/* 從 Firebase 主控台複製來的設定，貼在這裡就能連線。這些值本來就是公開的，不是密碼；
   誰能讀寫什麼，由 database.rules.json 管。空著的話，遊戲照樣能自己玩。 */
window.SITE={firebase:null};
/* 另外放的檔案：create.js 創角畫面，hero.js 像素小人（原始檔在 tools/hero/） */
document.addEventListener('DOMContentLoaded',()=>['create.js','hero.js'].forEach(f=>{const s=document.createElement('script');s.src=f;s.async=false;document.body.append(s)}));
