/* ================= AI 連線 =================
   由 site-config.js 在 SITE.ai 有填的時候才載入。自訂出身（ai-origin.js）用這一份連線。
   金鑰留在 Google 那邊，網頁上只有本來就能公開的 firebaseConfig 和 reCAPTCHA 網站金鑰。
   ask(模型, 規則, 玩家的內容, 欄位) 回傳 AI 給的物件；連不上就丟錯誤，由叫它的人決定備用做法。 */
(()=>{
const C=window.SITE&&window.SITE.ai;if(!C||!C.firebase||window.CrownAI)return;
const MODEL={talk:'gemini-3.5-flash-lite',big:'gemini-3.8-flash',...(C.model||{})},SDK='https://www.gstatic.com/firebasejs/13.5.1/',WAIT=20000;
const limit=(p,ms)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n(Error('timeout')),ms))]);
let up=null;
const boot=()=>up=up||(async()=>{const [A0,K,L]=await Promise.all(['app','app-check','ai'].map(x=>import(`${SDK}firebase-${x}.js`)));const app=A0.getApps().find(a=>a.name==='crown-ai')||A0.initializeApp(C.firebase,'crown-ai');
 if(C.recaptcha)K.initializeAppCheck(app,{provider:new K.ReCaptchaEnterpriseProvider(C.recaptcha),isTokenAutoRefreshEnabled:true});
 return {L,ai:L.getAI(app,{backend:new L.GoogleAIBackend(),useLimitedUseAppCheckTokens:!!C.recaptcha})}})().catch(e=>{up=null;throw e});
window.CrownAI={who:'Google',
 async ask(kind,system,user,fields){const {L,ai}=await limit(boot(),WAIT),pr={};for(const k in fields)pr[k]=fields[k]==='list'?L.Schema.array({items:L.Schema.string()}):L.Schema.string();
  const m=L.getGenerativeModel(ai,{model:MODEL[kind]||MODEL.talk,systemInstruction:system,generationConfig:{responseMimeType:'application/json',responseSchema:L.Schema.object({properties:pr}),temperature:0,maxOutputTokens:2048,thinkingConfig:{thinkingLevel:L.ThinkingLevel.LOW}}},{timeout:WAIT});
  return JSON.parse((await limit(m.generateContent({contents:[{role:'user',parts:[{text:user}]}]}),WAIT)).response.text())}};
})();
