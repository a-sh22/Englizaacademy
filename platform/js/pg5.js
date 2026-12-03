// Engliza v5 pages: remove decorative emojis from UI labels (buttons, titles, badges).
(function(){
  var EMO=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{2190}-\u{21FF}\u{2B05}\u{25B6}\u{25C0}]/gu;
  var SEL=[
    "button","h1","h2","h3","h4",".vaultBtn",".unlocked-badge",".owned-badge",".word-price",".phrase-price",
    ".watch-label",".empty-btn",".section-title",".locked-word-type",".locked-card-type",".level-badge",
    ".word-level-badge",".stat-title",".reward-coins",".card-info-title",".word-info-title",".word-learning-title",
    ".stat-label",".balance",".pg-strip",".validation",".nav-chip",".eyebrow",".hero-note",".bottom-message-title",".speaking-intro-title","th",".section-kicker",".questions-title",".phrase-section-title",".dialogue-title",".your-turn-title",".practice-guide-intro-title",".result-title"
  ].join(",");
  var SKIP=".pg-keep,.arrow-circle,.audio-main,.feature-icon,.reader-tools,.search-box,.icon-btn,[class*='example'],[class*='info-text'],textarea,input";
  function clean(root){
    if(!root||!root.querySelectorAll) return;
    var els=[].slice.call(root.querySelectorAll(SEL));
    if(root.matches&&root.matches(SEL)) els.push(root);
    els.forEach(function(el){
      if(el.closest(SKIP)) return;
      var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null);
      var n; while((n=w.nextNode())){
        if(n.parentElement&&n.parentElement.closest(SKIP)) continue;
        var t=n.nodeValue; if(!EMO.test(t)) continue; EMO.lastIndex=0;
        var c=t.replace(EMO,"").replace(/\s{2,}/g," ");
        if(c!==t) n.nodeValue=c;
      }
    });
  }
  function start(){
    clean(document.body);
    var busy=false;
    new MutationObserver(function(ms){
      if(busy) return; busy=true;
      ms.forEach(function(m){
        if(m.type==="characterData"){ var p=m.target.parentElement; if(p) clean(p.closest(SEL)||null); }
        m.addedNodes.forEach(function(x){ if(x.nodeType===1) clean(x); else if(x.nodeType===3&&x.parentElement) clean(x.parentElement.closest(SEL)||null); });
      });
      busy=false;
    }).observe(document.body,{childList:true,subtree:true,characterData:true});
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",start); else start();
})();
