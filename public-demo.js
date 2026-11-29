import { calculateSplit, csv } from "./src/domain.js";
const form=document.querySelector("#allocation-form");
const result=document.querySelector("#result");
const error=document.querySelector("#error");
const download=document.querySelector("#download");
let rows=[];
function calculate(event){
  event?.preventDefault();
  rows=[];result.replaceChildren();download.hidden=true;error.textContent="";
  try{
    const data=new FormData(form);
    const producers=["a","b"].map((id,i)=>({name:"Producer "+String.fromCharCode(65+i),kg:data.get("kg-"+id),points:data.get("points-"+id)}));
    rows=calculateSplit(document.querySelector("#amount").value,producers,document.querySelector("#premium").value);
    const wrap=document.createElement("div");wrap.className="table-wrap";
    const table=document.createElement("table");
    const head=table.createTHead().insertRow();
    for(const text of ["Producer","Base (USDC)","Premium (USDC)","Total (USDC)"]){const th=document.createElement("th");th.textContent=text;head.append(th);}
    const body=table.createTBody();
    for(const row of rows){const tr=body.insertRow();for(const value of [row.name,row.base,row.premium,row.total])tr.insertCell().textContent=value;}
    wrap.append(table);result.append(wrap);download.hidden=false;
  }catch(cause){error.textContent=cause.message;}
}
form.addEventListener("submit",calculate);
download.addEventListener("click",()=>{
  if(!rows.length)return;
  const content=csv([["Producer","Base (USDC)","Premium (USDC)","Total (USDC)"],...rows.map(p=>[p.name,p.base,p.premium,p.total])]);
  const url=URL.createObjectURL(new Blob([content],{type:"text/csv;charset=utf-8"}));
  const link=document.createElement("a");link.href=url;link.download="safraflux-fictional-allocation.csv";link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
});
calculate();
