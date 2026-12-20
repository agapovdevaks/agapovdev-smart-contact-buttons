(function(){
  'use strict';
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('[data-agfcb]').forEach(function(widget){
      var toggle=widget.querySelector('.agfcb__toggle');
      var items=widget.querySelector('.agfcb__items');
      if(!toggle||!items){return;}
      toggle.addEventListener('click',function(){
        var open=widget.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded',open?'true':'false');
        items.setAttribute('aria-hidden',open?'false':'true');
      });
      document.addEventListener('click',function(e){
        if(!widget.contains(e.target)){
          widget.classList.remove('is-open');
          toggle.setAttribute('aria-expanded','false');
          items.setAttribute('aria-hidden','true');
        }
      });
      document.addEventListener('keydown',function(e){
        if(e.key==='Escape'){
          widget.classList.remove('is-open');
          toggle.setAttribute('aria-expanded','false');
          items.setAttribute('aria-hidden','true');
          toggle.focus();
        }
      });
    });
  });
})();
