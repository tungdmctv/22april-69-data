(function(){
  function getQuery(){
    try {
      var fromSearch=new URLSearchParams(location.search).get('q');
      if(fromSearch && fromSearch.trim()) return fromSearch.trim();
    } catch(e) {}
    try {
      var m=location.href.match(/[?&]q=([^&#]+)/);
      if(m) return decodeURIComponent(m[1].replace(/\+/g,' ')).trim();
    } catch(e) {}
    return '';
  }

  function escapeHtml(s){
    return String(s).replace(/[&<>"']/g,function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }

  function render(){
    var q=getQuery();
    var input=document.getElementById('q');
    if(input) input.value=q;
    var results=document.getElementById('results');
    var summary=document.getElementById('summary');
    var data=window.SEARCH_INDEX||[];
    if(!summary || !results) return;
    if(!q){summary.textContent='พิมพ์คำค้นหาเพื่อเริ่มค้น';results.innerHTML='';return;}
    var needle=q.toLowerCase();
    var out=[];
    for(var i=0;i<data.length;i++){
      var x=data[i], title=(x.t||''), snippet=(x.s||''), url=(x.u||'');
      var hay=(title+' '+snippet+' '+url).toLowerCase();
      if(hay.indexOf(needle)!==-1){
        var score=0;
        if(title.toLowerCase().indexOf(needle)!==-1) score+=20;
        if(url.toLowerCase().indexOf(needle)!==-1) score+=8;
        score += (hay.split(needle).length-1);
        out.push({u:url,t:title,s:snippet,score:score});
      }
    }
    out.sort(function(a,b){return b.score-a.score;});
    out=out.slice(0,80);
    summary.textContent='ผลการค้นหา: '+out.length+' รายการ';
    if(!out.length){results.innerHTML='<div class="empty">ไม่พบผลลัพธ์</div>';return;}
    var html='';
    for(var j=0;j<out.length;j++){
      var r=out[j], href=(r.u&&r.u.slice(-1)==='/')?r.u:(r.u+'/');
      html += '<a class="result" href="'+escapeHtml(href)+'"><div><strong>'+
        escapeHtml(r.t||r.u)+'</strong></div><div class="snippet">'+escapeHtml((r.s||'')+'...')+
        '</div><div class="meta">'+escapeHtml(r.u)+'</div></a>';
    }
    results.innerHTML=html;
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
