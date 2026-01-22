//Toggle Night & Dark Mode

const toggle=document.getElementById("themeToggle");

toggle.onclick = () => {

    document.body.classList.toggle("light");


    if (document.body.classList.contains("light"))
    {
        toggle.classList.add("fa-moon");
        toggle.classList.remove("fa-sun");


    }
    else {

        toggle.classList.add("fa-sun");
        toggle.classList.remove("fa-moon");
    }
}







//Animation: scroll-animate

const animateOnScroll = (selector, threshold=0.3) => {
    const observer=new IntersectionObserver(entries=>{
        entries.forEach(entry =>{
            if(entry.isIntersecting){
                entry.target.classList.add("active");
            }
        });
    }, {threshold}

    );
    document.querySelectorAll(selector).forEach(el => observer.observe(el));
};

animateOnScroll(".scroll-animate");
animateOnScroll(".timeline-item");

//Menu Button mobile

const menuBtn =document.getElementById("menuBtn");
const nav=document.getElementById("navbar");
menuBtn.onclick=()=> nav.classList.toggle("active");


//GitHub Projects
const projectsContainer=document.getElementById("projects");
const apiUrl="https://api.github.com/users/codegainers/repos";

async function loadGithubProjects(){
    try{

        const response=await fetch(apiUrl);

        if (!response.ok){
            throw new Error("GitHub API not reachable");
        }

        const repos=await response.json();

        repos.sort((a,b)=>
        new Date(b.pushed_at) - new Date(a.pushed_at));

        repos.forEach(repo =>{
            const card=document.createElement("div");
            card.className="project-card";

            card.innerHTML=`
            <div class="repo-name">${repo.name}</div>
            <div class="repo-language" > ${repo.language ?? ""}</div>
            <div class="repo-description" > ${repo.description ?? ""}</div>
            <div class="repo-stats">
             ⭐ ${repo.stargazers_count} · 🍴 ${repo.forks_count} · ⏱ ${new Date(repo.pushed_at).toLocaleDateString()
             }
            </div>
            <div class="repo-links">
              <a class="github-link" href="${repo.html_url}" target="_blank">GitHub</a>
          ${repo.homepage ? `<a class="demo-link" href="${repo.homepage}" target="_blank">Live</a>` : ""}
            </div>
            `;

            projectsContainer.appendChild(card);
        })

    } catch(error){
        console.error(error);
        projectsContainer.textContent="Error loading projects";
    }

}

loadGithubProjects();


//Hero Scroller

//Configuration
const frameCount=95; //0-119 //0-94
const images=[];
const canvas = document.getElementById("hero-canvas");
const ctx = canvas.getContext("2d");

//Elements
const scroller=document.getElementById("hero-scroller");
const loader=document.getElementById("loader");
const textRight=document.getElementById("text-right");
const textLeft=document.getElementById("text-left");


//Preload Images
const preloadImages = () =>{
    let loadedCount=0;
    //loop
    for (let i=0;i<frameCount;i++){
        const img=new Image();
        //new Image format: frame_000.webp

        const numStr=i.toString().padStart(3,"0");
        img.src=`images/frame_${numStr}.webp`;

        img.onload=()=>{
            loadedCount++;
            if(loadedCount===frameCount){
                startApp();
            }
        };
        images.push(img);
    }
};

//Canvas Sizing

const resizeCanvas=()=>{

    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;
    updateImage(getCurrentFrameIndex());
};

window.addEventListener("resize", resizeCanvas);

const getScrollProgress = ()  =>{
    const rect=scroller.getBoundingClientRect();
    const start=rect.top;
    const totalHeight=rect.height-window.innerHeight;

    let progress=-start / totalHeight;
    return Math.max(0, Math.min(1,progress));
};

const getCurrentFrameIndex=()=>{
    const progress=getScrollProgress();
    return Math.floor(progress*(frameCount-1));
};

const updateImage =(index)=>{
    if (!images[index]) return;

    const img=images[index];

    const cropTop = 0;           
    const cropBottom = 40;     
    const cropLeft = 0;
    const cropRight = 0;

    const srcWidth = img.width - cropLeft - cropRight;
    const srcHeight = img.height - cropTop - cropBottom;

    const hRatio = canvas.width / srcWidth;
    const vRatio = canvas.height / srcHeight;
    const ratio = Math.max(hRatio, vRatio);

    const drawWidth = srcWidth * ratio;
    const drawHeight = srcHeight * ratio;

    const offsetX = (canvas.width - drawWidth) / 2;
    const offsetY = (canvas.height - drawHeight) / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
        img,
        cropLeft,
        cropTop,
        srcWidth,
        srcHeight,
        offsetX,
        offsetY,
        drawWidth,
        drawHeight
    );
    
};


const updateText=(progress)=>{
    if(progress>0.1 && progress <0.45){
        textRight.classList.add("visible");
    } else{
        textRight.classList.remove("visible");
    }

     if(progress>0.55 && progress <0.9){
        textLeft.classList.add("visible");
    } else{
        textLeft.classList.remove("visible");
    }

    const parallaxY=progress*100;

    if(textRight.classList.contains("visible")){
        textRight.style.transform=`translateY(${-20 +(progress -0.1)*50}px)`;
    }

     if(textLeft.classList.contains("visible")){
        textLeft.style.transform=`translateY(${-20 +(progress -0.55)*50}px)`;
    }
}

const onScroll= ()=>{
    const progress=getScrollProgress();
    const frameIndex=Math.floor(progress*(frameCount-1));

    requestAnimationFrame(()=>{
        updateImage(frameIndex);
        updateText(progress);

    });
};

const startApp=()=>{
    loader.style.opacity="0";
    setTimeout(()=>loader.remnove(),500);
    resizeCanvas();
    window.addEventListener("scroll", onScroll);
    onScroll();
};

preloadImages();





