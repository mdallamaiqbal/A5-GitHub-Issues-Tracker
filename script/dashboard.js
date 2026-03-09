const allBtn=document.getElementById("all");
const openBtn=document.getElementById("open");
const closedBtn=document.getElementById("closed");
const issues=document.querySelector(".Issues");
const searchInput=document.getElementById('input-search');
const searchBtn=document.getElementById('search-btn');
let allIssues=[];
const loadIssues=()=>{
    spinner(true);
    const url="https://phi-lab-server.vercel.app/api/v1/lab/issues";
    fetch(url).then(res=>res.json())
    .then(data=>{
        allIssues=data.data;
        disPlayIssues(allIssues);
         spinner(false);
    }
    )
}
const disPlayIssues=(cards)=>{
     const cardContainer=document.getElementById('card-container');
     cardContainer.innerHTML="";
     issueCount(cards);
    cards.forEach(card=>{
        const bgTextColor=card.status==="open"?"text-xl text-[#00A96E] bg-[#CBFADB]" :"text-xl text-[#A855F7] bg-[#F0E2FF]"
        const border=card.status==="open"?"border-t-3 border-[#00A96E]":"border-t-3 border-[#A855F7]"
        const priorityColor=card.priority ==='high'?"bg-[#FEECEC] text-[#EF4444]"
        :card.priority ==='medium'?"bg-[#FFF6D1] text-[#F59E0B]":"bg-[#EEEFF2] text-[#9CA3AF]"
        const cardContent=document.createElement('div');
        cardContent.innerHTML=`
          <div onclick="loadModal(${card.id})" class="card bg-[#FFF] h-full shadow-lg space-y-3 ${border}">
                 <div class="flex justify-between pt-4 px-4">
                    <div class="w-[24px] h-[24px] p-4  rounded-full flex items-center justify-center ${bgTextColor}"><i class="fa-regular fa-circle-check "></i></div>
                    <h3 class="${priorityColor} py-1 px-5 rounded-full">${card.priority.toUpperCase()}</h3>
                 </div>
                 <h2 class="font-semibold px-4">${card.title}</h2>
                 <p class="text-[#64748B] text-sm px-4">${card.description}</p>
                 <div class="px-4">
                    <span class="bg-[#FEECEC] text-[#EF4444] p-2 rounded-full font-medium text-sm"><i class="fa-solid fa-bug"></i> ${card.labels[0] ? card.labels[0]: 'Not found' }</span>
                    <span class="bg-[#FFF8DB] text-[#D97706] p-2 rounded-full font-medium text-sm"><i class="fas fa-life-ring"></i> ${card.labels[1] ? card.labels[1]: 'Not found'}</span>
                 </div>
                 <hr class="border border-[#E4E4E7]">
                 <p class="px-4 text-[#64748B] text-sm">${card.author}</p>
                 <p class="px-4 text-[#64748B] text-sm pb-4">${card.createdAt}</p>
              </div>
        `
        cardContainer.append(cardContent);
    })
}
const spinner=(status)=>{
    if(status==true){
        document.getElementById("loading").classList.remove("hidden")
        document.getElementById("loading").classList.add("card-container")
    }
    else{
         document.getElementById("loading").classList.add("hidden")
        document.getElementById("loading").classList.remove("card-container")
    }
}
const loadModal=(id)=>{
    const url=`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`
    fetch(url).then(res=>res.json())
    .then(data=>displayModal(data.data)
    ) 
}
const displayModal=(card)=>{
const modalContainer=document.getElementById('modal-container');
 const bgTextColor=card.status==="open"?"bg-[#00A96E]" :"bg-[#A855F7]";
  const priorityColor=card.priority ==='high'?"bg-[#FEECEC] text-[#EF4444]"
        :card.priority ==='medium'?"bg-[#FFF6D1] text-[#F59E0B]":"bg-[#EEEFF2] text-[#9CA3AF]"
modalContainer.innerHTML=`<div class="bg-[#FFFFFF]">
         <h3 class="text-2xl font-bold">${card.title}</h3>
         <div class="pt-3 flex gap-2 items-center">
            <span class="text-white ${bgTextColor} text-sm px-2 py-1 rounded-full">${card.status}</span>
            <p class="text-sm text-[#64748B]">- ${card.author} -</p>
            <p class="text-sm text-[#64748B]">${card.createdAt}</p>
         </div>
         <div class="mt-6 flex gap-3">
         <span class="bg-[#FEECEC] text-[#EF4444] p-2 rounded-full font-medium text-sm"><i class="fa-solid fa-bug"></i> ${card.labels[0] ? card.labels[0]: 'Not found' }</span>
         <span class="bg-[#FFF8DB] text-[#D97706] p-2 rounded-full font-medium text-sm"><i class="fas fa-life-ring"></i>${card.labels[1] ? card.labels[1]: 'Not found'}</span>
        </div>
        <p class="mt-6 text-[#64748B]">${card.description}</p>
        <div class="bg-[#F8FAFC] mt-6 p-4 grid grid-cols-2">
          <div>
            <h4 class="text-[#64748B]">Assignee:</h4>
            <p class="font-semibold">${card.author}</p>
          </div>
          <div>
            <h4 class="text-[#64748B]">Priority:</h4>
            <p class=" w-[70px] flex justify-center ${priorityColor} text-sm px-3 py-1 rounded-full">${card.priority.toUpperCase()}</p>
          </div>
        </div>
       </div>`
document.getElementById('my_modal').showModal();
}
loadIssues()
const issueCount=(cards)=>{
    issues.textContent=`${cards.length} Issues`
}
const removeActive=()=>{
allBtn.classList.remove('btn-primary');
openBtn.classList.remove('btn-primary');
closedBtn.classList.remove('btn-primary');
}
allBtn.addEventListener("click",()=>{
    removeActive();
    allBtn.classList.add("btn-primary");
    disPlayIssues(allIssues)
});
openBtn.addEventListener("click",()=>{
    removeActive();
    openBtn.classList.add("btn-primary");
    const openIssues=allIssues.filter(issue=>issue.status==="open");
    disPlayIssues(openIssues);
});
closedBtn.addEventListener("click",()=>{
    removeActive();
    closedBtn.classList.add("btn-primary");
    const closedIssues=allIssues.filter(issue=>issue.status==="closed");
    disPlayIssues(closedIssues);
});
searchBtn.addEventListener('click',()=>{
    const searchValue=searchInput.value.trim().toLowerCase();
    spinner(true);
    fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${searchValue}`)
    .then(res=>res.json())
    .then(data=>{
        const searchData=data.data;
        const filterSearch=searchData.filter(title=>
            title.title.toLowerCase().includes(searchValue)
        )
        if(filterSearch.length===0){
            spinner(false);
            alert("Issue Not Found");
            disPlayIssues(allIssues);
            searchInput.value="";
            return
        }
       disPlayIssues(filterSearch);
       spinner(false);
       searchInput.value="";
    })
    
})