class BlackJack{
    constructor(){
        
        //デッキ作成
        this.deck =[];
        this.suits = ["spade","heart","diamond","club"];
        this.numbers = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];

        //手札作成
        this.playerHand =[];
        this.opponentHand =[];

        this.StartButton = document.querySelector(".button__Start");
        this.ResetButton = document.querySelector(".button__Reset");      
        this.AddButton = document.querySelector(".button__Add");
        this.NoAddButton = document.querySelector(".button__Noadd");
        this.StartButton.addEventListener("click",() => this.startNewGame());
        this.ResetButton.addEventListener("click",() => this.ResetGame());
        this.AddButton.addEventListener("click",() => this.AddCard());
        this.NoAddButton.addEventListener("click",() => this.NoAddCard());

        this.opponentScore = document.querySelector(".sum__Opponent") ;
        this.playerScore = document.querySelector(".sum__Player");

        this.result = document.querySelector(".result");

        this.AddButton.disabled = true ;
        this.NoAddButton.disabled = true ;
    }

//カードの値を取得
 getCardNumber(card) {
    if(["J","Q","K"].includes(card.value)) return 10;
    if(card.value === "A") return 11;
    return parseInt(card.value);
}

//デッキを初期化
 initializeDeck() {
    this.deck=[];
    for (let suit of this.suits){
        for(let value of this.numbers){
            this.deck.push({suit:suit, value:value});
        }
    }

    for (let i = this.deck.length -1; i>0; i--){
        const j = Math.floor(Math.random()*(i+1));
        [this.deck[i],this.deck[j]] = [this.deck[j],this.deck[i]];
    }
}

//カードを引く
drawCard(){
    if(this.deck.length === 0 ) this.initializeDeck();
    return this.deck.pop();
}

//手札の合計値を計算
calculateHandValue(hand){
    let total = 0;
    for (let card of hand){
        total += this.getCardNumber(card);
    }
    return total;
}

//手札を表示する関数(表示するだけ)
displayHand(hand,elementId){
    const handElement = document.getElementById(elementId);
    handElement.innerHTML = "";
    hand.forEach(card => {
        const cardImg = document.createElement("img");
        cardImg.src = `../image/${card.suit}${card.value}.png`;
        cardImg.alt = `${card.value} of ${card.suit}`;
        handElement.appendChild(cardImg);
    });
}

//ゲームの状態を更新する関数
updateGameState(){
    this.displayHand(this.playerHand,"card__Player");
    this.displayHand(this.opponentHand,"card__Opponent");
    this.playerScore.textContent = `現在の合計値：${this.calculateHandValue(this.playerHand)}`;

}

//ゲーム開始
startNewGame(){
    this.initializeDeck();
    this.playerHand = [this.drawCard(),this.drawCard()];
    this.opponentHand = [this.drawCard(),this.drawCard()];
    this.StartButton.disabled = true ;
    this.AddButton.disabled = false ;
    this.NoAddButton.disabled = false ;
    this.playerScore.textContent = "";
    this.opponentScore.textContent ="";
    this.updateGameState();
    this.opponentPlay();
}

//カードの追加
AddCard(){
    this.playerHand.push(this.drawCard());
    this.updateGameState();
    if(this.calculateHandValue(this.playerHand) > 21){
        this.endGame("バーストしました。プレイヤーの負けです。");
    }else{
        this.resultGame();
    }
}

//カードを追加しない
NoAddCard(){
    this.AddButton.disabled = true ;
    this.NoAddButton.disabled = true ;
    this.resultGame();
}

//対戦相手の行動
opponentPlay(){
    this.displayHand(this.opponentHand,"card__Opponent");
    let oppScore = this.calculateHandValue(this.opponentHand);
    let playScore = this.calculateHandValue(this.playerHand);
    this.opponentScore.textContent = `相手の合計点:${oppScore}`;

    if( oppScore <= playScore || oppScore >= playScore && oppScore <=16 ){
       this.opponentHand.push(this.drawCard());
       oppScore = this.calculateHandValue(this.opponentHand);
       }
       this.displayHand(this.opponentHand,"card__Opponent") ;
       this.opponentScore.textContent = `相手の合計点${oppScore}`;

     if(this.calculateHandValue(this.opponentHand) > 21){
        this.endGame("バーストしました。プレイヤーの勝ちです。");    
    }
}

//勝敗の判定
resultGame(){
    const playScore = this.calculateHandValue(this.playerHand);
    const oppScore = this.calculateHandValue(this.opponentHand);

    if(oppScore > playScore ){
        this.endGame("相手の勝ちです！");
    }else if(playScore > oppScore){
        this.endGame("プレイヤーの勝ちです！")
    }else if(playScore === oppScore){
        this.endGame("引き分けです！");
    }
}

//ゲーム終了時の処理
endGame(message){
    this.result.textContent = message ;
    this.AddButton.disabled = true;
    this.NoAddButton.disabled = true;
}

//リセット時の処理
ResetGame(){
    this.result.textContent = "" ;
    this.startNewGame();
}
}
new BlackJack();



