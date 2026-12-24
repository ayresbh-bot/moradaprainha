(function(){
  'use strict';
  var script=document.currentScript;
  var dataUrl=script&&script.dataset.postsUrl||'/assets/blog-posts.json';
  var root=script&&script.dataset.root||'';
  var homeGrid=document.getElementById('blog-carousel');
  var journalGrid=document.getElementById('journal-grid');
  var status=document.getElementById('journal-results');
  var empty=document.getElementById('journal-empty');
  var search=document.getElementById('journal-search');
  var filterButtons=Array.from(document.querySelectorAll('[data-category]'));
  function esc(v){return String(v||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function card(post,prefix){return '<article class="journal-card"><a class="journal-card__image" href="'+prefix+'blog/'+esc(post.slug)+'.html" tabindex="-1" aria-hidden="true"><img src="'+prefix+'assets/fotos/'+esc(post.image)+'" alt="" loading="lazy"></a><div class="journal-card__body"><p class="eyebrow">'+esc(post.category)+'</p><h3><a href="'+prefix+'blog/'+esc(post.slug)+'.html">'+esc(post.title)+'</a></h3><p>'+esc(post.excerpt)+'</p><a class="journal-card__read" href="'+prefix+'blog/'+esc(post.slug)+'.html">Ler matéria <span aria-hidden="true">↗</span></a></div></article>';}
  function shuffle(items){var arr=items.slice();for(var i=arr.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=arr[i];arr[i]=arr[j];arr[j]=t;}return arr;}
  fetch(dataUrl).then(function(response){if(!response.ok)throw new Error('Não foi possível carregar as matérias.');return response.json();}).then(function(posts){
    if(homeGrid){
      var order=shuffle(posts),start=Math.floor(Math.random()*posts.length);
      function paint(){var chosen=[];for(var i=0;i<3;i++)chosen.push(order[(start+i)%order.length]);homeGrid.innerHTML=chosen.map(function(post){return card(post,root);}).join('');var count=document.getElementById('home-blog-count');if(count)count.textContent='3 matérias · '+posts.length+' no diário';}
      paint();
      document.querySelectorAll('[data-blog-shift]').forEach(function(button){button.addEventListener('click',function(){start=(start+(Number(button.dataset.blogShift)||1)+posts.length)%posts.length;paint();});});
    }
    if(journalGrid){
      var active='Todos';
      function render(){var term=(search&&search.value||'').trim().toLocaleLowerCase('pt-BR');var found=posts.filter(function(post){var text=[post.title,post.category,post.excerpt,post.intro].join(' ').toLocaleLowerCase('pt-BR');return (active==='Todos'||post.category===active)&&(!term||text.indexOf(term)!==-1);});journalGrid.innerHTML=found.map(function(post){return card(post,'../');}).join('');if(status)status.textContent=found.length+' '+(found.length===1?'matéria':'matérias');if(empty)empty.hidden=found.length!==0;}
      filterButtons.forEach(function(button){button.addEventListener('click',function(){active=button.dataset.category;filterButtons.forEach(function(item){item.classList.toggle('is-active',item===button);});render();});});
      if(search)search.addEventListener('input',render);
      render();
    }
  }).catch(function(error){console.warn(error);});
})();
