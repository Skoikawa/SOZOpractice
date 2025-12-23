//タイトルと内容を投稿するクラス
class PostForm{
  constructor(){
    this.form = document.getElementById("form");
    this.articleTitle = document.getElementById("article__title");
    this.articleContents = document.getElementById("article__contents");
    this.inputTitle = document.getElementById("input__title");
    this.inputContents = document.getElementById("input__contents");
    this.isPosted = false;

    this.form.addEventListener(`submit`,(e) => this.handleSubmit(e));
   
  }

  async handleSubmit(e){
    e.preventDefault();

    if(this.isPosted){
      alert("投稿は一度のみです");
      return;
    }
    if(!this.checkContents()) return;
    if(!this.checkTitle()) return;

    const postData = {
      formArticleTitle:this.inputTitle.value,
      formArticleContent:this.inputContents.value,
      id:101
    };

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method:"post",
          headers:{
            "content-Type":"application/json"
          },
        body:JSON.stringify(postData)          
        }
      );

      if(!response.ok){
        throw new Error("投稿に失敗しました");
      }

      const data = await response.json();
      this.renderArticle(data); 
      this.postId = data.id;
      window.postId = data.id;
      this.isPosted = true;      
   
    alert(`投稿が完了しました！`);
    }catch(error){
      alert(error.message);
    }
  }

  renderArticle(data) {
  this.articleTitle.textContent = data.formArticleTitle;
  this.articleContents.textContent = data.formArticleContent;
}

  checkContents(){
    if (!this.inputContents.value){
      alert(`内容が入力されていません`);
      return false;
    }
    return true;
  }

  checkTitle(){
    if(!this.inputTitle.value){
      alert(`タイトルが入力されていません`);
      return false;
   }
    return true;
  }
}

new PostForm();

//編集モードへの変更クラス
class ArticleEditor{
  constructor(){
    this.viewArticle = document.getElementById("view__article");
    this.editArticle = document.getElementById("edit__article");
    
    this.viewTitle = document.getElementById("article__title");
    this.viewContent = document.getElementById("article__contents");

    this.editTitle = document.querySelector(".edit__title");
    this.editContent = document.querySelector(".edit__contents");

    this.btnEdit = document.querySelector(".edit__btn");
    this.btnCancel = document.querySelector(".cancel__btn");
    this.editArticle.style.display ="none";

    this.btnEdit.addEventListener("click",() => this.enterEditMode());
    this.btnCancel.addEventListener("click",() => this.cancelEdit());
    
  }

  enterEditMode(){
    this.editTitle.value = this.viewTitle.textContent;
    this.editContent.value = this.viewContent.textContent;

    this.viewArticle.style.display = "none";
    this.editArticle.style.display = "block";
  }

  cancelEdit(){
    this.editArticle.style.display ="none";
    this.viewArticle.style.display ="block";
  }
}
new ArticleEditor();


//更新ボタン
class ArticleUpdate{
  constructor(){
    this.modal = document.querySelector(".modal");
    this.mask = document.querySelector(".mask");
    this.modalTitle = document.getElementById("modal__title");
    this.modalContent = document.getElementById("modal__contents");
    
    this.editTitle = document.querySelector(".edit__title");
    this.editContents = document.querySelector(".edit__contents");

    this.btnUpdate = document.querySelector(".update__btn");
    this.btnModal = document.querySelector(".modal__btn");
    this.btnClose = document.querySelector(".modal__closeUpdate");

    this.viewTitle = document.getElementById("article__title");
    this.viewContents = document.getElementById("article__contents");

    this.modal.style.visibility="hidden";
    this.mask.style.visibility="hidden";    

    this.btnUpdate.addEventListener("click",() => this.updateModal());
    this.btnModal.addEventListener("click",() => this.OkModal());
    this.btnClose.addEventListener("click",() => this.closeModal());
  }

  updateModal(){
    const title = this.editTitle.value.trim();
    const content = this.editContents.value.trim();

    if(!title ||!content){
      alert("タイトルと内容が入力されていません");
      return;
    }

    this.modalTitle.textContent = title;
    this.modalContent.textContent = content;

    this.modal.style.visibility = "visible";
    this.mask.style.visibility = "visible";
  }
  
  async OkModal(){
    try{
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${window.postId}`,
        {
         method:"PATCH",
         headers:{
          "Content-Type":"application/json"
         },
         body: JSON.stringify({
          formArticleTitle:this.modalTitle.textContent,
          formArticleContent:this.modalContent.textContent 
         })
        }
      );
     
    if(!response.ok){
      console.error("更新エラー",response.status);
      return;
    }

    this.viewTitle.textContent = this.modalTitle.textContent;
    this.viewContents.textContent = this.modalContent.textContent;
    
    this.closeModal();
  
    alert("更新が完了しました");
  }catch(error){
    console.error("通信エラー:",error);
   }
  }

  closeModal(){
    this.modal.style.visibility ="hidden";
    this.mask.style.visibility ="hidden";
  }
}
new ArticleUpdate();


class DeleteModal{
  constructor(){
    this.modal = document.querySelector(".modal__delete");
    this.mask = document.querySelector(".mask__delete");
    this.modalTitle = document.getElementById("modal__deleteTitle");
    this.modalContent = document.getElementById("modal__deleteContents");

    this.btnDelete = document.querySelector(".delete__btn");
    this.btnModal = document.querySelector(".modal__deleteBtn");
    this.btnClose = document.querySelector(".modal__closeDelete");
    
    this.viewTitle = document.getElementById("article__title");
    this.viewContents = document.getElementById("article__contents");

    this.modal.style.visibility="hidden";
    this.mask.style.visibility="hidden";    

    this.btnDelete.addEventListener("click",() => this.deleteModal());
    this.btnModal.addEventListener("click",() => this.OkModal());
    this.btnClose.addEventListener("click",() => this.closeModal());
  }

  deleteModal(){
    const title = this.viewTitle.textContent.trim();
    const content = this.viewContents.textContent.trim();

    this.modalTitle.textContent = title;
    this.modalContent.textContent = content;

    this.modal.style.visibility = "visible";
    this.mask.style.visibility = "visible";
  }
  
  async OkModal(){
    try{
       const response = await fetch(
         `https://jsonplaceholder.typicode.com/posts/${window.postId}`,
         {
           method:"DELETE",
                   }
      );
     
    if(!response.ok){
      console.error("更新エラー",response.status);
      return;
    }
    
    this.viewTitle.remove();
    this.viewContents.remove();
    this.viewTitle.textContent = "";
    this.viewContents.textContent = "";
    this.closeModal();
  
    alert("投稿を削除しました");
   }catch(error){
    console.error("通信エラー:",error);
     }
    }

  closeModal(){
    this.modal.style.visibility ="hidden";
    this.mask.style.visibility ="hidden";
  }

}
new DeleteModal();