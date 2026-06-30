/* =======================================================
   LOVE WEBSITE
   MAIN SCRIPT
======================================================= */

/* =======================================================
   LOADING SCREEN
======================================================= */

window.addEventListener("load", () => {

    const loading = document.getElementById("loading-screen");

    setTimeout(() => {

        loading.style.opacity = "0";

        loading.style.pointerEvents = "none";

        setTimeout(() => {

            loading.remove();

        }, 900);

    }, 1800);

});

/* =======================================================
   COUNTDOWN
======================================================= */

const targetDate = new Date("July 5, 2026 20:00:00").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown() {

    const now = Date.now();

    const distance = targetDate - now;

    const days = Math.max(
        0,
        Math.floor(distance / 86400000)
    );

    const hours = Math.max(
        0,
        Math.floor((distance % 86400000) / 3600000)
    );

    const minutes = Math.max(
        0,
        Math.floor((distance % 3600000) / 60000)
    );

    const seconds = Math.max(
        0,
        Math.floor((distance % 60000) / 1000)
    );

    daysEl.textContent = String(days).padStart(2, "0");

    hoursEl.textContent = String(hours).padStart(2, "0");

    minutesEl.textContent = String(minutes).padStart(2, "0");

    secondsEl.textContent = String(seconds).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);

/* =======================================================
   MUSIC PLAYER
======================================================= */

const music = document.getElementById("bgMusic");

const musicButton = document.getElementById("musicButton");

music.volume = 0.45;

musicButton.addEventListener("click", async () => {

    try {

        if (music.paused) {

            await music.play();

            musicButton.innerHTML = "⏸";

            musicButton.classList.add("playing");

        }

        else {

            music.pause();

            musicButton.innerHTML = "🎵";

            musicButton.classList.remove("playing");

        }

    }

    catch (err) {

        console.log(err);

    }

});

/* =======================================================
   CURSOR GLOW
======================================================= */

const cursorGlow = document.getElementById("cursorGlow");

document.addEventListener("mousemove", e => {

    cursorGlow.style.left = e.clientX + "px";

    cursorGlow.style.top = e.clientY + "px";

});

/* =======================================================
   SCROLL PROGRESS
======================================================= */

const progressBar = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {

    const totalHeight =
        document.body.scrollHeight -
        window.innerHeight;

    const progress =
        (window.scrollY / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});

/* =======================================================
   FLOWERS ON EVERY CLICK
======================================================= */

const flowerContainer = document.getElementById("flowerContainer");

const flowers = ["🌸","🌹","🌺","💮","🌼"];

document.addEventListener("click",(e)=>{

    for(let i=0;i<18;i++){

        const flower=document.createElement("div");

        flower.className="clickFlower";

        flower.innerHTML=
            flowers[
                Math.floor(Math.random()*flowers.length)
            ];

        flower.style.left=e.clientX+"px";

        flower.style.top=e.clientY+"px";

        flower.style.position="fixed";

        flower.style.fontSize=
            (18+Math.random()*18)+"px";

        flower.style.pointerEvents="none";

        flower.style.zIndex="999999";

        flower.style.transition="all 2.2s ease-out";

        const angle=Math.random()*Math.PI*2;

        const distance=80+Math.random()*180;

        const x=Math.cos(angle)*distance;

        const y=Math.sin(angle)*distance;

        flowerContainer.appendChild(flower);

        requestAnimationFrame(()=>{

            flower.style.transform=
            `translate(${x}px,${y}px)
             rotate(${Math.random()*720}deg)
             scale(${0.5+Math.random()})`;

            flower.style.opacity="0";

        });

        setTimeout(()=>{

            flower.remove();

        },2200);

    }

});

/* =======================================================
   CURSOR SPARKLES
======================================================= */

document.addEventListener("mousemove",(e)=>{

    if(Math.random()>0.45)return;

    const sparkle=document.createElement("div");

    sparkle.innerHTML="✨";

    sparkle.style.position="fixed";

    sparkle.style.left=e.clientX+"px";

    sparkle.style.top=e.clientY+"px";

    sparkle.style.pointerEvents="none";

    sparkle.style.fontSize="12px";

    sparkle.style.zIndex="99999";

    sparkle.style.transition="1s linear";

    document.body.appendChild(sparkle);

    requestAnimationFrame(()=>{

        sparkle.style.transform=
        "translateY(-35px) scale(0)";

        sparkle.style.opacity="0";

    });

    setTimeout(()=>{

        sparkle.remove();

    },1000);

});

/* =======================================================
   FLOATING HEARTS
======================================================= */

function createHeart(){

    const heart=document.createElement("div");

    heart.innerHTML="❤️";

    heart.style.position="fixed";

    heart.style.left=
        Math.random()*window.innerWidth+"px";

    heart.style.top=
        window.innerHeight+50+"px";

    heart.style.fontSize=
        (16+Math.random()*20)+"px";

    heart.style.pointerEvents="none";

    heart.style.opacity=.85;

    heart.style.transition=
        (8+Math.random()*6)+"s linear";

    heart.style.zIndex="10";

    document.body.appendChild(heart);

    requestAnimationFrame(()=>{

        heart.style.transform=
        `translateY(-${window.innerHeight+250}px)
         translateX(${(Math.random()-0.5)*250}px)
         rotate(${Math.random()*720}deg)`;

        heart.style.opacity="0";

    });

    setTimeout(()=>{

        heart.remove();

    },14000);

}

setInterval(createHeart,2500);

/* =======================================================
   SHOOTING STAR
======================================================= */

function shootingStar(){

    const star=document.createElement("div");

    star.style.position="fixed";

    star.style.width="140px";

    star.style.height="2px";

    star.style.background=
        "linear-gradient(90deg,white,transparent)";

    star.style.left=
        Math.random()*window.innerWidth+"px";

    star.style.top=
        Math.random()*200+"px";

    star.style.transform="rotate(-35deg)";

    star.style.pointerEvents="none";

    star.style.zIndex="5";

    star.style.transition="1.2s linear";

    document.body.appendChild(star);

    requestAnimationFrame(()=>{

        star.style.left=
        parseFloat(star.style.left)+450+"px";

        star.style.top=
        parseFloat(star.style.top)+220+"px";

        star.style.opacity="0";

    });

    setTimeout(()=>{

        star.remove();

    },1200);

}

setInterval(shootingStar,9000);

/* =======================================================
   SECTION FADE-IN
======================================================= */

const observer=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
threshold:.15
});

document.querySelectorAll(

"section,.memory-card,.story-card,.quote-card,.letter-box"

).forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});

/* =======================================================
   PREMIUM LIGHTBOX
======================================================= */

const lightbox=document.getElementById("lightbox");
const lightboxImg=document.getElementById("lightboxImage");
const closeBtn=document.getElementById("closeLightbox");

document.querySelectorAll(".memory-card img").forEach(image=>{

    image.addEventListener("click",()=>{

        lightboxImg.src=image.src;

        lightbox.classList.add("active");

        document.body.style.overflow="hidden";

    });

});

closeBtn.onclick=()=>{

    lightbox.classList.remove("active");

    document.body.style.overflow="auto";

};

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.classList.remove("active");

        document.body.style.overflow="auto";

    }

});

/* =======================================================
   PROPOSAL POPUP
======================================================= */

const proposalButton=document.getElementById("proposalButton");

const proposalOverlay=document.getElementById("proposalOverlay");

const yesButton=document.getElementById("yesButton");

const hugButton=document.getElementById("hugButton");

proposalButton.addEventListener("click",()=>{

    proposalOverlay.classList.add("active");

    launchFireworks();

});

proposalOverlay.addEventListener("click",(e)=>{

    if(e.target===proposalOverlay){

        proposalOverlay.classList.remove("active");

    }

});

/* =======================================================
   YES BUTTON CELEBRATION
======================================================= */

yesButton.addEventListener("click",()=>{

    launchFireworks();

    for(let i=0;i<80;i++){

        floatingHeart();

    }

    alert("❤️ You just made this website's creator incredibly happy.");

});

/* =======================================================
   HUG BUTTON
======================================================= */

hugButton.addEventListener("click",()=>{

    for(let i=0;i<30;i++){

        floatingHeart();

    }

    alert("🤍 Virtual hug sent.");

});

/* =======================================================
   FLOATING HEART
======================================================= */

function floatingHeart(){

    const heart=document.createElement("div");

    heart.innerHTML="💖";

    heart.style.position="fixed";

    heart.style.left=Math.random()*window.innerWidth+"px";

    heart.style.top=window.innerHeight+"px";

    heart.style.fontSize=(18+Math.random()*20)+"px";

    heart.style.pointerEvents="none";

    heart.style.zIndex="999999";

    heart.style.transition=(5+Math.random()*4)+"s linear";

    document.body.appendChild(heart);

    requestAnimationFrame(()=>{

        heart.style.transform=

        `translateY(-${window.innerHeight+200}px)

        translateX(${(Math.random()-.5)*250}px)

        rotate(${Math.random()*720}deg)`;

        heart.style.opacity="0";

    });

    setTimeout(()=>{

        heart.remove();

    },9000);

}

/* =======================================================
   FIREWORKS
======================================================= */

const fireCanvas=document.getElementById("fireworks");

const fireCtx=fireCanvas.getContext("2d");

fireCanvas.width=window.innerWidth;

fireCanvas.height=window.innerHeight;

window.addEventListener("resize",()=>{

    fireCanvas.width=window.innerWidth;

    fireCanvas.height=window.innerHeight;

});

let fireworks=[];

function launchFireworks(){

    for(let i=0;i<8;i++){

        fireworks.push({

            x:Math.random()*fireCanvas.width,

            y:Math.random()*fireCanvas.height/2+80,

            particles:Array.from({length:80},()=>({

                angle:Math.random()*Math.PI*2,

                speed:2+Math.random()*6,

                radius:2+Math.random()*3,

                life:100

            }))

        });

    }

}

function animateFireworks(){

    fireCtx.clearRect(

        0,

        0,

        fireCanvas.width,

        fireCanvas.height

    );

    fireworks.forEach(fire=>{

        fire.particles.forEach(p=>{

            const dx=Math.cos(p.angle)*p.speed;

            const dy=Math.sin(p.angle)*p.speed;

            fireCtx.beginPath();

            fireCtx.arc(

                fire.x+=dx*0,

                fire.y+=dy*0,

                p.radius,

                0,

                Math.PI*2

            );

            fireCtx.fillStyle=

            `hsla(${Math.random()*360},

            100%,

            70%,

            ${p.life/100})`;

            fireCtx.fill();

            p.speed*=0.97;

            p.life--;

            fire.x+=dx;

            fire.y+=dy;

        });

    });

    fireworks=fireworks.filter(f=>

        f.particles.some(p=>p.life>0)

    );

    requestAnimationFrame(animateFireworks);

}

animateFireworks();

/* =======================================================
   FALLING ROSE PETALS
======================================================= */

const petals=["🌸","🌺","🌹"];

function fallingPetal(){

    const petal=document.createElement("div");

    petal.innerHTML=petals[Math.floor(Math.random()*petals.length)];

    petal.style.position="fixed";

    petal.style.left=Math.random()*window.innerWidth+"px";

    petal.style.top="-40px";

    petal.style.fontSize=(18+Math.random()*18)+"px";

    petal.style.pointerEvents="none";

    petal.style.opacity=.85;

    petal.style.zIndex="4";

    petal.style.transition=(8+Math.random()*5)+"s linear";

    document.body.appendChild(petal);

    requestAnimationFrame(()=>{

        petal.style.transform=

        `translateY(${window.innerHeight+120}px)

        translateX(${(Math.random()-.5)*220}px)

        rotate(${Math.random()*720}deg)`;

        petal.style.opacity="0";

    });

    setTimeout(()=>{

        petal.remove();

    },13000);

}

setInterval(fallingPetal,1400);

/* =======================================================
   MUSIC BUTTON FLOAT
======================================================= */

const musicIcon=document.getElementById("musicButton");

setInterval(()=>{

    if(music.paused)return;

    musicIcon.animate([

        {

            transform:"translateY(0px) scale(1)"

        },

        {

            transform:"translateY(-4px) scale(1.08)"

        },

        {

            transform:"translateY(0px) scale(1)"

        }

    ],{

        duration:700

    });

},800);

/* =======================================================
   PARALLAX HERO
======================================================= */

const hero=document.querySelector(".hero");

window.addEventListener("mousemove",(e)=>{

    if(!hero)return;

    const x=(e.clientX-window.innerWidth/2)/35;

    const y=(e.clientY-window.innerHeight/2)/35;

    hero.style.backgroundPosition=

    `${50+x}% ${50+y}%`;

});

/* =======================================================
   MEMORY CARD TILT
======================================================= */

document.querySelectorAll(".memory-card").forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        const rotateY=((x/rect.width)-0.5)*14;

        const rotateX=((y/rect.height)-0.5)*-14;

        card.style.transform=

        `perspective(1000px)

        rotateX(${rotateX}deg)

        rotateY(${rotateY}deg)

        scale(1.03)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="";

    });

});

/* =======================================================
   SECRET EASTER EGG
======================================================= */

let secret="";

document.addEventListener("keydown",(e)=>{

    secret+=e.key.toLowerCase();

    secret=secret.slice(-2);

    if(secret==="jd"){

        for(let i=0;i<120;i++){

            floatingHeart();

        }

    }

});

/* =======================================================
   SCROLL TO TOP BUTTON
======================================================= */

const topButton=document.createElement("button");

topButton.innerHTML="⬆";

topButton.id="topButton";

topButton.style.position="fixed";

topButton.style.right="25px";

topButton.style.bottom="25px";

topButton.style.width="55px";

topButton.style.height="55px";

topButton.style.borderRadius="50%";

topButton.style.border="none";

topButton.style.cursor="pointer";

topButton.style.background="rgba(255,255,255,.15)";

topButton.style.backdropFilter="blur(12px)";

topButton.style.color="white";

topButton.style.fontSize="22px";

topButton.style.opacity="0";

topButton.style.transition=".3s";

topButton.style.zIndex="99999";

document.body.appendChild(topButton);

window.addEventListener("scroll",()=>{

    if(window.scrollY>700){

        topButton.style.opacity="1";

    }

    else{

        topButton.style.opacity="0";

    }

});

topButton.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

/* =======================================================
   IMAGE PRELOADER
======================================================= */

window.addEventListener("load",()=>{

    document.querySelectorAll("img").forEach(img=>{

        const preload=new Image();

        preload.src=img.src;

    });

});

/* =======================================================
   FINISHED
======================================================= */

console.log("❤️ Love Website Loaded Successfully ❤️");

