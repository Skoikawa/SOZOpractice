const doggetphoto = class{
    constructor(buttonId,photoId,count){
        this.button = document.getElementById(buttonId);
        this.photo = document.getElementById(photoId);
        this.count = count;

    this.button.addEventListener("click",()=>{
        this.getimage();
       
    });
}

async getimage(){
        try{
            const res = await fetch(`
                https://dog.ceo/api/breed/hound/images/random/${this.count}`
            );
            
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

       showImage(imageList){
        this.photo.innerHTML ="";

        imageList.forEach((url) => {
          const img = document.createElement("img");
          img.src = url;
          this.photo.appendChild(img);
        });
       }
    }    

new doggetphoto("dog__button","dog__photo",3);



