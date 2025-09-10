
document.addEventListener("DOMContentLoaded",()=>{const t=["Welcome to Shaik Baji Basha's Portfolio","Type commands or use navigation"];let e=0,n=0;const l=document.getElementById("terminal");function i(){e<t.length?n<t[e].length?(l.innerHTML+=t[e][n],n++,setTimeout(i,50)):(l.innerHTML+="<br/>",e++,n=0,setTimeout(i,500)):null}l&&i();});
