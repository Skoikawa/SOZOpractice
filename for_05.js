
const participant =[
 {name:'taro',age:15,address:'東京都千代田区'},
 {name:'hanako',age:18,address:'東京都杉並区'},
 {name:'john',age:25,address:'東京都渋谷区'},
 {name:'mac',age:30,address:'東京都新宿区'},
 {name:'post',age:40,address:'東京都足立区'},
 {name:'malone',age:28,address:'東京都品川区'},
 {name:'lil',age:34,address:'広島県広島市'},
 {name:'peep',age:33,address:'埼玉県大宮'},
 {name:'curt',age:29,address:'北海道札幌市'},
]

const Button =  document.getElementById("Button");
const tbody =  document.getElementById("tbody");
const listtable = document.getElementById("listtable");

listtable.style.border = "1px solid #777";
listtable.style.borderCollapse = "collapse";
listtable.style.tablelayout="fixed";
listtable.style.width="100%";

const tableList__th = document.querySelectorAll("#listtable th");

tableList__th[2].style.backgroundColor = "red";
tableList__th[3].style.backgroundColor = "orange";


for (let i = 0; i < tableList__th.length; i++) {
  tableList__th[i].style.border = "1px solid #777";
  tableList__th[i].style.padding = "10px";
}


Button.addEventListener("click",function() {
    for(let i = 0; i<participant.length; i++){
        const tr =document.createElement("tr");

        tr.innerHTML=`
        <td>${i+1}</td>
        <td>${participant[i].name}</td>
        <td>${participant[i].age}</td>
        <td>${participant[i].address}</td>
        `;

        tbody.appendChild(tr);
        }
  
    listtable.style.display = "table";
    listtable.style.border = "1px solid #777";
    listtable.style.borderCollapse = "collapse";

    const tableList__td = document.querySelectorAll("#listtable td");

    for (let i = 0; i < tableList__td.length; i++) {
    tableList__td[i].style.border = "1px solid #777";
    tableList__td[i].style.padding = "10px";
  }

    Button.style.display = "none";
       
});

 






