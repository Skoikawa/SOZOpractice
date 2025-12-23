const elem = document.getElementById("event");
const nam = document.getElementById("name");
const inquiry = document.getElementById("inquiry");

elem.addEventListener("click", function () {

  if (nam.value > 90 && nam.value <= 100 ) {
    alert("あなたの成績は秀です");
    }else if (nam.value < 90 && nam.value >= 80  ) {
    alert("あなたの成績は優です");
    }else if (nam.value < 80 && nam.value >= 70 ) {
    alert("あなたの成績は良です");
    }else if (nam.value < 70 && nam.value >= 60 ) {
    alert("あなたの成績は可です");
    }else if (nam.value < 60 && nam.value !== "") {
    alert("あなたの成績は不可です");
    }else if(nam.value ==="") {
    alert("点数を入力してください");
    }else if(nam.value > 100){
    alert("100点を超えています");    
    }

});