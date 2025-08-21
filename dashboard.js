let pages=[], posts=[];

function showSection(id){
  document.querySelectorAll('.section').forEach(sec=>sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function addPage(){
  const title=document.getElementById("pageTitle").value;
  const content=document.getElementById("pageContent").value;
  if(!title||!content){ alert("Fill both fields!"); return; }
  pages.push({title,content});
  renderPages();
  document.getElementById("pageTitle").value="";
  document.getElementById("pageContent").value="";
}

function addPost(){
  const title=document.getElementById("postTitle").value;
  const content=document.getElementById("postContent").value;
  if(!title||!content){ alert("Fill both fields!"); return; }
  posts.push({title,content});
  renderPosts();
  document.getElementById("postTitle").value="";
  document.getElementById("postContent").value="";
}

function renderPages(){
  let html="";
  pages.forEach((p,i)=>{html+=`<div class='card'><h3>Page #${i+1}: ${p.title}</h3><p>${p.content}</p></div>`});
  document.getElementById("pagesList").innerHTML=html;
}

function renderPosts(){
  let html="";
  posts.forEach((p,i)=>{html+=`<div class='card'><h3>Post #${i+1}: ${p.title}</h3><p>${p.content}</p></div>`});
  document.getElementById("postsList").innerHTML=html;
}

function renderPreview(){
  let navLinks=`<a href="#home">Home</a>`;
  pages.forEach((p,i)=>navLinks+=`<a href="#page${i}">${p.title}</a>`);
  if(posts.length>0) navLinks+=`<a href="#blog">Blog</a>`;

  let html=`<html><head><style>
  body{font-family:Arial;padding:20px} header{background:#4a90e2;color:white;padding:1rem;text-align:center}
  nav{background:#333;padding:.5rem;text-align:center} nav a{color:white;margin:0 10px;text-decoration:none} nav a:hover{text-decoration:underline}
  section{margin-bottom:2rem} article{border-bottom:1px solid #ddd;padding-bottom:1rem;margin-bottom:1rem}
  </style></head><body>
  <header><h1>My AI Website</h1></header>
  <nav>${navLinks}</nav>
  <section id="home"><h2>🏠 Welcome</h2><p>Built using AI Web Builder</p></section>
  ${pages.map((p,i)=>`<section id="page${i}"><h2>${p.title}</h2><p>${p.content}</p></section>`).join("")}
  ${posts.length>0?`<section id="blog"><h2>📝 Blog</h2>${posts.map(p=>`<article><h3>${p.title}</h3><p>${p.content}</p></article>`).join("")}</section>`:""}
  </body></html>`;
  document.getElementById("previewFrame").srcdoc=html;
}
