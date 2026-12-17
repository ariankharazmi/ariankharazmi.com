(function(){
 var match=location.search.match(/[?&]q=([^&]*)/),q='',count=0;
 if(match)try{q=decodeURIComponent(match[1].replace(/\+/g,' '))}catch(e){}
 document.forms[0].elements.q.value=q;
 var rows=document.getElementsByTagName('li');
 for(var i=0;i<rows.length;i++){
  if((rows[i].textContent||rows[i].innerText).toLowerCase().indexOf(q.toLowerCase())<0)rows[i].style.display='none';
  else count++;
 }
 if(!count)document.getElementById('result').appendChild(document.createTextNode('No matches. Try a different search.'));
})();
