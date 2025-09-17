const loadLessons=()=>{
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then(res=>res.json())
    .then(data=>displayLessons(data.data))
};
let loadLevelWords=(id)=>{
    const url=`https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
    .then(res=>res.json())
    .then(data=>displayLevelWords(data.data))
}
let displayLevelWords=(words)=>{
    let wordsContainer=document.getElementById("words-container");
    wordsContainer.innerHTML="";
    words.forEach(word => {
            
        let card=document.createElement("div");
    card.innerHTML=`
    <div class="card bg-white p-7 space-y-5 text-center">
          <h2 class="font-bold text-2xl">${word.word}</h2>
          <p>Meaning /Pronounciation</p>
          <h2 class="text-gray-500 text-2xl font-bangla">${word.meaning}/${word.pronunciation}</h2>
          <div class="flex justify-between items-center">
          <button class="bg-[#1A91FF10] p-4 rounded-lg hover:bg-[#1A91FF70]"><i class="fa-solid fa-circle-info"></i></button>
          <button class="bg-[#1A91FF10] p-4 rounded-lg hover:bg-[#1A91FF70]"><i class="fa-solid fa-volume-high"></i></button>
        </div>
        </div>
    `
    wordsContainer.append(card)
    });
    
}
const displayLessons=(lessons)=>{
    const levelsContainer=document.getElementById("levels-container");
    levelsContainer.innerHTML="";
    for(let lesson of lessons){
        
        let btnDiv=document.createElement("div")
        btnDiv.innerHTML=`
        <button onclick="loadLevelWords(${lesson.level_no})" class="btn btn-outline btn-primary">Lesson-${lesson.level_no}</button>
        `
        levelsContainer.append(btnDiv)
    }
}
loadLessons();
