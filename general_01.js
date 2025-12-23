class RegisterForm{
    constructor(){
        this.form = document.getElementById("registerForm");
        this.zipBtn= document.getElementById(`zipSearch`);

        this.form.addEventListener(`submit`,(e)=> this.handleSubmit(e));
        this.zipBtn.addEventListener('click',() => this.searchZip());
    }

    handleSubmit(e){
        e.preventDefault();

        if(!this.checkRequired()) return;
        if(!this.checkEmail()) return;
        if(!this.checkPassword())return;
        if(!this.checkZip()) return;
        
        alert('登録が完了しました！');
    }
    
    checkRequired(){
        const inputs = this.form.querySelectorAll(`input`);
        for (let input of inputs){
            if(!input.value.trim()){
                alert('未入力の項目があります');
                return false;
            }
        }
        return true;
    }

    checkEmail(){
        const email = document.getElementById('email').value;
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
       if (!regex.test(email)){
            alert('メールアドレスの形式が正しくありません');
            return false;         
    }
        return true;
}

    checkPassword(){
        const pass = document.getElementById(`password`).value;
        const confirm = document.getElementById('passwordConfirm').value;
        if(pass !== confirm){
            alert(`パスワードが一致しません`);
            return false;
        }
        return true;
    }

    checkZip(){
        const zip = document.getElementById('zip').value
        if(!/^\d{7}$/.test(zip)){
            alert('郵便番号は7桁の数字で入力してください');
            return false;
        }
        return true;
    }

    async searchZip(){
        const zip = document.getElementById('zip').value;

        if(!/^\d{7}$/.test(zip)){
            alert('郵便番号は７桁で入力してください');
            return;
        }
    

    const url = `https://zipcloud.ibsnet.co.jp/api/search?zipcode=${zip}`;

    try{
        const res = await fetch(url);
        const data = await res.json();

        if(!data.results){
            alert('住所が見つかりません');
            return;
        }

        const result = data.results[0];
        document.getElementById('pref').value = result.address1;
        document.getElementById('city').value = result.address2;
        document.getElementById('address').value = result.address3;

    }catch(error){
        alert('通信エラーが発生しました');
        }
    }
}

new RegisterForm();
