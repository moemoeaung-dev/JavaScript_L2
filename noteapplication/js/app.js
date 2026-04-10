// UI 
const addbtn=document.getElementById('add');

addbtn.addEventListener("click",()=>addnewnote());

function addnewnote(text){

    const note=document.createElement('div');
    note.classList.add('note');
    note.innerHTML=`

            <div class="tools">
                <button class="edit"><i class="fas fa-edit"></i></button>
                <button class="delete"><i class="fas fa-trash-alt"></i></button>
            </div>

            <div class="${text ? '': 'hidden'}"> </div>
            <textarea class="${text ? 'hidden' : ''}"></textarea>  
            `;
  

    const editbtn=note.querySelector('.edit'),
        deletebtn=note.querySelector('.delete');
    
    const main=note.querySelector('.main');
    const textarea=note.querySelector('textarea');

    // console.log(note);

    document.body.appendChild(note);
}