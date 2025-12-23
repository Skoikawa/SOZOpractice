const elem = document.getElementById("event");
const nam = document.getElementById("name");
const inquiry = document.getElementById("inquiry");

elem.addEventListener("click", function () {

  if (nam.value === "") {
    alert("名前が入力されていません");
    return;
  }

  if (inquiry.value === "") {
    alert("問い合わせ内容が入力されていません");
    return;
  }

  alert("投稿しました");
});