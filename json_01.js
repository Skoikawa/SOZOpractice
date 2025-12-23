const doggetphoto = class{

    constructor(buttonId,photoId){
        this.button = document.getElementById(buttonId);
        this.photo = document.getElementById(photoId);
        
    this.button.addEventListener("click",()=>{
        this.getimage();
    })   
    }

    async getimage(){
        try{
            const res = await fetch("https://dog.ceo/api/breeds/image/random") ;
            
            if (!res.ok){
            throw new Error(`非同期処理に失敗しました。`);
          }
            
            const data = await res.json();
            this.showImage(data.message);
        }
         catch(error){
          alert(error.message);
         }
       }

       showImage(imageUrl){
        this.photo.innerHTML =`
            <img src="${imageUrl}" >
        `;
       }
    }    

new doggetphoto("dog__button","dog__photo");



