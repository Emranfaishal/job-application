let interviewList = [];
let rejectedList = [];
let current = '';


let total = document.getElementById('total');
// console.log(total);
let interviewCount = document.getElementById('interviewCount');
// console.log(interviewCount);
let rejectedCount = document.getElementById('rejectedCount');
// console.log(rejectedCount);


let totalId = document.getElementById('all-total');
// console.log(totalId);
let interview = document.getElementById('Interview-id');
// console.log(interview);
let rejected = document.getElementById('Rejected-id');
// console.log(rejected);


let allBtn = document.getElementById('allBtn');
// console.log(allBtn);
let interviewBtn = document.getElementById('interviewBtn');
// console.log(interviewBtn);
let rejectedFilterBtn = document.getElementById('rejectedBtn');
// console.log(rejectedFilterBtn);


let mainContainer = document.querySelector('main');
// console.log(mainContainer);
let SectionAdd = document.getElementById('sectionAdd');
// console.log(SectionAdd);
let allCards = document.getElementById('allCards');
// console.log(allCards);



function calculateCount() {
    // total add 
    total.innerText = allCards.children.length;
    interviewCount.innerText = interviewList.length;
    rejectedCount.innerText = rejectedList.length;
    // job add 
    totalId.innerText = allCards.children.length;
    interview.innerText = interviewList.length;
    rejected.innerText = rejectedList.length;
}
calculateCount();

function toggleStyle(id) {
    // bnt add color 
    allBtn.classList.add('bg-white', 'text-black')
    interviewBtn.classList.add('bg-white', 'text-black')
    rejectedFilterBtn.classList.add('bg-white', 'text-black')
    // bnt remove color 
    allBtn.classList.remove('bg-[#3B82F6]', 'text-white')
    interviewBtn.classList.remove('bg-[#3B82F6]', 'text-white')
    rejectedFilterBtn.classList.remove('bg-[#3B82F6]', 'text-white')

    let selected = document.getElementById(id);
    // console.log(selected);
    current = id;
    selected.classList.remove('bg-white', 'text-black')
    selected.classList.add('bg-[#3B82F6]', 'text-white')


    if (id == 'allBtn') {
        allCards.classList.remove('hidden');
        SectionAdd.classList.add('hidden')
    }
    else if (id == 'interviewBtn') {
        allCards.classList.add('hidden');
        SectionAdd.classList.remove('hidden')
        interviewAddText();
    }
    else if (id == 'rejectedBtn') {
        allCards.classList.add('hidden');
        SectionAdd.classList.remove('hidden')
        rejectedAddText()
    }
}

mainContainer.addEventListener('click', function (event) {


    // Interview Button
    let one = event.target.classList.contains('thriving-btn');
    // console.log(one);
    let two = event.target.classList.contains('struggling-btn');
    // console.log(two);
    let three = event.target.closest('.deleteBtn');
    // console.log(three);
    if (event.target.classList.contains('thriving-btn')) {

        let cardsNode = event.target.parentNode.parentNode;
        console.log(cardsNode);
        let mobile = cardsNode.querySelector('.mobile').innerText;
        // console.log(mobile);
        let react = cardsNode.querySelector('.react').innerText;
        // console.log(react);
        let remote = cardsNode.querySelector('.remote').innerText;
        // console.log(remote);
        let tk = cardsNode.querySelector('.tk').innerText;
        // console.log(tk);
        let build = cardsNode.querySelector('.build').innerText;
        // console.log(build);

        cardsNode.querySelector('.applied').innerText = 'INTERVIEW';

        let jobCard = {
            mobile,
            react,
            remote,
            tk,
            applied: 'INTERVIEW',
            build
        };

        let jobExist = interviewList.find(item => item.mobile === mobile);
        // console.log(jobExist);
        if (!jobExist) {
            interviewList.push(jobCard);
        }

        // remove from struggling list
        rejectedList = rejectedList.filter(item => item.mobile !== mobile);

        if (current === 'rejectedBtn') {
            rejectedAddText();
        }

        calculateCount();
    }

    // Rejected Button
    else if (two) {

        let cardsNode = event.target.parentNode.parentNode;
        // console.log(cardsNode);
        let mobile = cardsNode.querySelector('.mobile').innerText;
        // console.log(mobile);
        let react = cardsNode.querySelector('.react').innerText;
        // console.log(react);
        let remote = cardsNode.querySelector('.remote').innerText;
        // console.log(remote);
        let tk = cardsNode.querySelector('.tk').innerText;
        // console.log(tk);
        let build = cardsNode.querySelector('.build').innerText;
        // console.log(build);
        cardsNode.querySelector('.applied').innerText = 'REJECTED';

        let jobCard = {
            mobile,
            react,
            remote,
            tk,
            applied: 'REJECTED',
            build
        };

        let jobExist = rejectedList.find(item => item.mobile === mobile);
        // console.log(jobExist);
        if (!jobExist) {
            rejectedList.push(jobCard);
        }

        // remove from thriving list
        interviewList = interviewList.filter(item => item.mobile !== mobile);

        if (current === 'interviewBtn') {
            interviewAddText();
        }

        calculateCount();
    }

    // Delete Button
    else if (three) {

        let cardsNode = event.target.parentNode.parentNode.parentNode;
        // console.log(cardsNode);
        let mobile = cardsNode.querySelector('.mobile').innerText;
        // console.log(mobile);
        interviewList = interviewList.filter(item => item.mobile !== mobile);
        rejectedList = rejectedList.filter(item => item.mobile !== mobile);

        cardsNode.remove();

        calculateCount();

        if (current === 'interviewBtn') {
            interviewAddText();
        }

        if (current === 'rejectedBtn') {
            rejectedAddText();
        }
    }

});


function interviewAddText() {

    SectionAdd.innerHTML = '';

    if (interviewList.length === 0) {
        SectionAdd.innerHTML = `
             <div class="text-center bg-white p-30 rounded-2xl mt-10 mb-10">
                <i class="fa-regular fa-file-lines text-7xl text-[#7DA8FF]"></i>
                <p class="mt-4 text-gray-500 font-semibold text-2xl">No jobs Interview</p>
                <p class="mt-4 text-gray-500 font-semibold">Check back soon for new job opportunities</p>
            </div>
        `;
        return;
    }


    for (let inter of interviewList) {

        let div = document.createElement('div');
        // console.log(div);
        div.className = 'card flex justify-between bg-white rounded-2xl p-8 mb-10'
        div.innerHTML = `
                <div class="space-y-6">
                    <div>
                        <p class="mobile  text-2xl font-bold">${inter.mobile}</p>
                        <p class="react text-[#64748B] mt-2">${inter.react}</p>
                    </div>
                    <div>
                        <p class="remote  text-[#64748B]">${inter.remote}</p>
                        <p class="tk  text-[#64748B]">${inter.tk}</p>
                    </div>

                    <div class="not-applied">

                        <p class="applied bg-gray-200 w-[120px] px-4 py-2">INTERVIEW</p>

                        <p class="build text-[#64748B] mt-2">${inter.build}</p>
                    </div>

                    <div class="flex gap-5">
                        <button class="thriving-btn border border-green-500 text-green-400 font-bold  px-4 py-2">INTERVIEW</button>
                        <button class="struggling-btn border border-red-500 font-bold px-4 py-2">REJECTED</button>
                    </div>
                </div>
                <div>
                    <button class="deleteBtn text-2xl text-gray-500 p-2 bg-green-100 rounded-full border"><i
                            class="fa-solid fa-trash-can"></i></button>
                </div>
        `
        SectionAdd.appendChild(div)
    }
}


function rejectedAddText() {

    SectionAdd.innerHTML = '';

    if (rejectedList.length === 0) {
        SectionAdd.innerHTML = `
            <div class="text-center bg-white p-30 rounded-2xl mt-10 mb-10">
                <i class="fa-solid fa-rectangle-xmark text-8xl text-[#7DA8FF]"></i>
                <p class="mt-4 text-gray-500 font-semibold text-2xl">No jobs Rejected</p>
                <p class="mt-4 text-gray-500 font-semibold">Check back soon for new job opportunities</p>
            </div>
        `;
        return;
    }

    for (let reject of rejectedList) {

        let div = document.createElement('div');
        console.log(div);
        div.className = 'card flex justify-between bg-white rounded-2xl p-8  mb-10'
        div.innerHTML = `
                <div class="space-y-6">
                    <div>
                        <p class="mobile  text-2xl font-bold">${reject.mobile}</p>
                        <p class="react text-[#64748B] mt-2">${reject.react}</p>
                    </div>
                    <div>
                        <p class="remote  text-[#64748B]">${reject.remote}</p>
                        <p class="tk text-[#64748B]">${reject.tk}</p>
                    </div>

                    <div class="not-applied">

                        <p class="applied bg-gray-200 w-[120px] px-4 py-2">REJECTED</p>

                        <p class="build text-[#64748B] mt-2">${reject.build}</p>
                    </div>

                    <div class="flex gap-5">
                        <button class="thriving-btn border border-green-500 text-green-400 font-bold px-4 py-2">INTERVIEW</button>
                        <button class="struggling-btn border border-red-500 font-bold px-4 py-2">REJECTED</button>
                    </div>
                </div>
                <div>
                    <button class="deleteBtn text-2xl text-gray-500 p-2 bg-green-100 rounded-full border"><i
                            class="fa-solid fa-trash-can"></i></button>
                </div>
        `
        SectionAdd.appendChild(div)
    }
}