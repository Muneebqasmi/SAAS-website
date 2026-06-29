const canvas =
document.getElementById("particle_canvas");

const ctx =
canvas.getContext("2d");


canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;



let particles = [];


class Particle{

    constructor(){

        this.x =
        Math.random() * canvas.width;

        this.y =
        Math.random() * canvas.height;

        this.size =
        Math.random() * 2 + 1;

        this.speedX =
        Math.random() * 0.4 - 0.2;

        this.speedY =
        Math.random() * 0.4 - 0.2;
    }


    update(){

        this.x += this.speedX;
        this.y += this.speedY;

        if(this.x < 0)
        this.x = canvas.width;

        if(this.x > canvas.width)
        this.x = 0;

        if(this.y < 0)
        this.y = canvas.height;

        if(this.y > canvas.height)
        this.y = 0;
    }


    draw(){

        ctx.fillStyle =
        "rgba(255,255,255,0.25)";

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fill();
    }

}



function createParticles(){

    particles = [];

    for(let i=0; i<90; i++){

        particles.push(
            new Particle()
        );
    }

}


function animateParticles(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    particles.forEach((particle)=>{

        particle.update();

        particle.draw();

    });

    requestAnimationFrame(
        animateParticles
    );

}


createParticles();
animateParticles();



window.addEventListener("resize",()=>{

    canvas.width =
    window.innerWidth;

    canvas.height =
    window.innerHeight;

    createParticles();

});