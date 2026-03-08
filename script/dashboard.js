const allBtn=document.getElementById("all");
const openBtn=document.getElementById("open");
const closedBtn=document.getElementById("closed");
const issues=document.querySelector(".Issues")
let allIssues=[];
const loadIssues=()=>{
    const url="https://phi-lab-server.vercel.app/api/v1/lab/issues";
    fetch(url).then(res=>res.json())
    .then(data=>{
        allIssues=data.data;
        disPlayIssues(allIssues);
    }
    )
}
const disPlayIssues=(cards)=>{
     const cardContainer=document.getElementById('card-container');
     cardContainer.innerHTML="";
     issueCount(cards);
    cards.forEach(card=>{
        const img=card.status==="open"?"./assets/Open-Status.png" :"./assets/Closed-Status.png"
        const border=card.status==="open"?"border-t-3 border-[#00A96E]":"border-t-3 border-[#A855F7]"
        const priorityColor=card.priority ==='high'?"bg-[#FEECEC] text-[#EF4444]"
        :card.priority ==='medium'?"bg-[#FFF6D1] text-[#F59E0B]":"bg-[#EEEFF2] text-[#9CA3AF]"
        const cardContent=document.createElement('div');
        cardContent.innerHTML=`
          <div class="card bg-[#FFF] h-full shadow-lg space-y-3 ${border}">
                 <div class="flex justify-between pt-4 px-4">
                   <img src="${img}" class="w-[24px]" alt="">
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
        cardContainer.append(cardContent)
       
        
    })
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