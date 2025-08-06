const cardData = [
    {
        name: "Luzia",
        img: "https://images.pexels.com/photos/32072041/pexels-photo-32072041.jpeg",
        desc: "I am Frontend Web Developer,Builds responsive, interactive websites"
    },
    {
        name: "Arjun",
        img: "https://images.pexels.com/photos/7862032/pexels-photo-7862032.jpeg",
        desc: "Creative UI/UX Designer, passionate about clean, user-first design."
    },
    {
        name: "Alina",
        img: "https://images.pexels.com/photos/26268161/pexels-photo-26268161.jpeg",
        desc: "JavaScript wizard focused on building high-performance interfaces."
    },
    {
        name: "Ravi",
        img: "https://images.pexels.com/photos/2866081/pexels-photo-2866081.jpeg",
        desc: "Full Stack Engineer experienced in building scalable web apps."
    },
    {
        name: "Maya",
        img: "https://images.pexels.com/photos/6009519/pexels-photo-6009519.jpeg",
        desc: "Frontend Developer with strong skills in React and animation."
    },
    {
        name: "Karan",
        img: "https://images.pexels.com/photos/10939146/pexels-photo-10939146.jpeg",
        desc: "Backend Developer skilled in Node.js, APIs, and databases."
    },
    {
        name: "Ishita",
        img: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
        desc: "Passionate React developer building smooth, animated user experiences."
    },
    {
        name: "Dev",
        img: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
        desc: "Backend engineer focused on microservices and database optimization."
    },
    {
        name: "Sneha",
        img: "https://images.pexels.com/photos/3771833/pexels-photo-3771833.jpeg",
        desc: "Creative frontend developer with a love for modern CSS animations."
    },
    {
        name: "Minakshi",
        img: "https://images.pexels.com/photos/3760859/pexels-photo-3760859.jpeg",
        desc: "DevOps enthusiast ensuring reliable and fast deployment pipelines."
    },
    {
        name: "Priya",
        img: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg",
        desc: "MERN stack developer building scalable, full-featured web apps."
    },
    {
        name: "Neha",
        img: "https://images.pexels.com/photos/3184403/pexels-photo-3184403.jpeg",
        desc: "Frontend developer who crafts pixel-perfect responsive layouts."
    },
    {
        name: "Ayaan",
        img: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
        desc: "Node.js backend developer passionate about API design and security."
    },
    {
        name: "Ritika",
        img: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg",
        desc: "UI/UX designer creating beautiful, accessible interfaces with Figma."
    },
    {
        name: "Kabir",
        img: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg",
        desc: "Cloud-native engineer skilled in AWS, Docker, and CI/CD pipelines."
    },
    {
        name: "Sanya",
        img: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
        desc: "JavaScript developer with love for interactive UI and animations."
    },
    {
        name: "Tushar",
        img: "https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg",
        desc: "Software engineer writing scalable and testable backend systems."
    },
    {
        name: "Meera",
        img: "https://images.pexels.com/photos/2748218/pexels-photo-2748218.jpeg",
        desc: "React developer focused on performance, accessibility, and UX."
    }
];

// Create container structure
const detailsContainer = document.createElement("div");
detailsContainer.className = "details-container d-flex";

const dataWrapper = document.createElement("div");
dataWrapper.className = "data-wrapper d-flex";

detailsContainer.appendChild(dataWrapper);
document.querySelector("#page1").appendChild(detailsContainer);

// Render cards function
function showData(data) {
    dataWrapper.innerHTML = ""; // clear previous
    data.forEach(person => {
        const cardCont = document.createElement("div");
        cardCont.className = "card-cont";

        const img = document.createElement("img");
        img.className = "img-cont";
        img.loading = "lazy";
        img.src = person.img;
        img.alt = person.name;

        const backBlr = document.createElement("div");
        backBlr.className = "back-blr";

        const nameEmp = document.createElement("div");
        nameEmp.className = "name-emp";
        const nameP = document.createElement("p");
        nameP.textContent = person.name;
        nameEmp.appendChild(nameP);

        const descEmp = document.createElement("div");
        descEmp.className = "description-emp";
        const descP = document.createElement("p");
        descP.textContent = person.desc;
        descEmp.appendChild(descP);

        backBlr.appendChild(nameEmp);
        backBlr.appendChild(descEmp);

        cardCont.appendChild(img);
        cardCont.appendChild(backBlr);

        dataWrapper.appendChild(cardCont);
    });
}

// Initial render
showData(cardData);

// Debounce function
function debounce(callback, delay = 300) {
    let timerId;
    return function (...args) {
        clearTimeout(timerId);
        timerId = setTimeout(() => {
            callback.apply(this, args);
        }, delay);
    };
}

// Input and filtered search
const input = document.querySelector("#input");

const handleSearch = () => {
    const searchVal = input.value.trim().toLowerCase();
    const filtered = cardData.filter(user =>
        user.name.toLowerCase().startsWith(searchVal)
    );
    showData(filtered);
};

input.addEventListener("input", debounce(handleSearch, 300));
