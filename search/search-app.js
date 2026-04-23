
(function(){
  var q=(new URLSearchParams(location.search).get('q')||'').trim();
  var input=document.getElementById('q'); if(input) input.value=q;
  var results=document.getElementById('results');
  var summary=document.getElementById('summary');
  var data=window.SEARCH_INDEX||[];
  if(!q){summary.textContent='พิมพ์คำค้นหาเพื่อเริ่มค้น';return;}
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
    var r=out[j], href=r.u.endsWith('/')?r.u:r.u+'/';
    html += '<a class="result" href="'+href+'"><div><strong>'+(r.t||r.u)+'</strong></div><div class="snippet">'+(r.s||'')+'...</div><div class="meta">'+r.u+'</div></a>';
  }
  results.innerHTML=html;
})();
