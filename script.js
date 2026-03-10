
           function loading() {
            var tl = gsap.timeline();
            gsap.timeline('#loader')


            tl.to("#yellow", {
                top: "-100%",
                delay: 0.1,
                duration: 0.5,
                ease: "expo.out"

            },)


            tl.to("#loader img", {
                top: "-120%",
                delay: 1,
                duration: 3,
                ease: "expo.out"
            }, "anime")


            tl.to("#loader h1", {
                delay: 0.9,
                color: "black"

            }, "anime")

            tl.to("#loader",{
              opacity:0
            })
            tl.to("#loader",{
                display:"none"
            })

        }

        loading();

        // var scroll = new LocomotiveScroll({
        //     el:document.querySelector('#main')




        // })
        var main = document.querySelector('#main')
        var scroll = new LocomotiveScroll({
                 el:main,
                 smooth:true,
                 lerp:0.1,
             })

         var elems = document.querySelectorAll('.elem');
         var page2 = document.querySelector("#page2")
        console.log(elems);


        elems.forEach((e)=>{

        e.addEventListener("mouseenter",()=>{
            var bgimg = e.getAttribute('data-img');
            console.log(bgimg);
            page2.style.backgroundImage = `url(${bgimg})`


        })
        })













            function setupCanvas(){
            canvas.height = window.innerHeight;
            canvas.width = window.innerWidth;
        }
        setupCanvas();
        window.onresize = setupCanvas;

        const pointer = {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
        }

        function updatePointerPosition(e){
            pointer.x = e.clientX;
            pointer.y = e.clientY;
        }

       window.onclick = updatePointerPosition;;
       window.onmousemove = updatePointerPosition;

         const ctx = canvas.getContext("2d");

         const params ={
            spring: 0.6,
            pointCount:50
         }

         const trail = new Array(params.pointCount)

         for(let i = 0; i < trail.length; i++){
            trail[i] = {
                x: pointer.x,
                y: pointer.y,
                dy: 0,
                dx: 0,
            }
         }
         function draw(){
            ctx.clearRect(0,0,canvas.width,canvas.height);

            trail.forEach((p,idx)=>{
                const prev = idx === 0 ? pointer : trail[idx - 1];
                   const spring = idx === 0 ? 0.4 * params.spring : params.spring;

                    p.dx = (prev.x - p.x) * spring;
                    p.dy = (prev.y - p.y) * spring;

                    p.x += p.dx;
                    p.y += p.dy;

                    ctx.beginPath();
                    // ctx.fillStyle = "rgba(255,255,255,0.5)";
                   // ctx.fillStyle = `hsl(${(idx * 80) / trail.length -30},100%,50%)`;
                    ctx.arc(p.x,p.y,10 - idx / 6,0,Math.PI * 2);
                    ctx.fill();


            })

            requestAnimationFrame(draw);

        }

            draw();
