fetch("http://localhost:3000/projects")
.then(r=>r.json())
.then(d=>document.getElementById("projects").innerHTML=d.map(p=>`<p>${p.title}</p>`).join(""))
.catch(()=>document.getElementById("projects").innerHTML="Backend not running.");