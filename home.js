function goToLogin() { window.location.href = "login.html"; }

// Generate floating bubbles
for (let i=0;i<20;i++){
  let bubble=document.createElement('div');
  bubble.classList.add('bubble');
  let size=Math.random()*80+20;
  bubble.style.width=bubble.style.height=size+'px';
  bubble.style.left=Math.random()*window.innerWidth+'px';
  bubble.style.animationDuration=5+Math.random()*5+'s';
  bubble.style.animationDelay=Math.random()*5+'s';
  document.body.appendChild(bubble);
}
