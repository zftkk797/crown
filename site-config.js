/* 從 Firebase 主控台複製來的設定，貼在這裡就能連線。這些值本來就是公開的，不是密碼；
   誰能讀寫什麼，由 database.rules.json 管。空著的話，遊戲照樣能自己玩。 */
window.SITE={firebase:null};

/* 啟用 Claude 已完成的立繪及像素小人；其餘實驗功能另行合併。 */
document.documentElement.classList.add('art-pending');
const artWaitStyle=document.createElement('style');
artWaitStyle.textContent='html.art-pending #app{visibility:hidden}html.art-pending body::before{content:"正在載入人物美術…";position:fixed;inset:0;display:grid;place-items:center;background:var(--bg,#dcecfa);color:var(--ink,#1d2a44);font-weight:700;z-index:100}';
document.head.append(artWaitStyle);
document.addEventListener('DOMContentLoaded',()=>{
  let remaining=2; const finish=()=>document.documentElement.classList.remove('art-pending');
  setTimeout(finish,7000); // 網路或裝置異常時仍可使用原來的遊戲
  for(const f of ['hero.js','create.js']){
    const s=document.createElement('script');s.src=f+'?v=portrait-28d77865';s.async=false;
    s.onload=s.onerror=()=>{if(--remaining===0)finish()};document.body.append(s)
  }
});
