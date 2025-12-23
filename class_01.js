class Gacha{
    constructor(characters){
     this.characters = characters;
     this.count = 0;   
    }

    Gacha__result(){
     const random = Math.floor(Math.random()*this.characters.length);
     const result = this.characters[random]
     console.log(`ランク${result.rank}の${result.name}が当たりました！`);
    }

    Gacha__count(){
     this.count++;
     console.log(`現在${this.count}回ガチャを引きました`);   
    }
}   
const characters = [
    {name:"大友",rank:"A"},
    {name:"西野",rank:"B"},
    {name:"水野",rank:"B"},
    {name:"木村",rank:"C"},
    {name:"石原",rank:"C"},
    {name:"花田",rank:"C"}
];

const gacha1 = new Gacha(characters);

const gacha__button = document.getElementById("gacha__button");

gacha__button.addEventListener("click",function(){
  console.log("ガチャの結果は......");
  gacha1.Gacha__result();
  gacha1.Gacha__count();
  
})
