/* =====================================
        STUDIO17 BRAIDS
        MAIN JAVASCRIPT
===================================== */


/* ===============================
        MOBILE NAVIGATION
================================= */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");


if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        navLinks.classList.toggle("active");


        const icon = menuBtn.querySelector("i");


        if(navLinks.classList.contains("active")){

            icon.classList.remove("fa-bars");

            icon.classList.add("fa-xmark");

        }

        else{

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }

    });

}



/* Close menu when link clicked */

document.querySelectorAll(".nav-links a")
.forEach(link=>{


    link.addEventListener("click",()=>{


        navLinks.classList.remove("active");


        if(menuBtn){

            const icon =
            menuBtn.querySelector("i");


            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }


    });


});



/* ===============================
        STICKY NAVBAR
================================= */


const header = document.querySelector("header");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 80){

        header.style.background="#ffffff";

        header.style.boxShadow=
        "0 5px 20px rgba(0,0,0,.12)";

    }

    else{

        header.style.boxShadow=
        "0 2px 10px rgba(0,0,0,.05)";

    }


});



/* ===============================
        SCROLL REVEAL ANIMATION
================================= */


const revealElements =
document.querySelectorAll(
".feature-card, .service-card, .product-card, .about-content, .about-image, .testimonial"
);



const revealOnScroll = ()=>{


    revealElements.forEach(element=>{


        const position =
        element.getBoundingClientRect().top;


        const screen =
        window.innerHeight - 100;



        if(position < screen){

            element.style.opacity="1";

            element.style.transform=
            "translateY(0)";

        }


    });


};



revealElements.forEach(element=>{


    element.style.opacity="0";

    element.style.transform=
    "translateY(40px)";

    element.style.transition=
    "all .7s ease";


});



window.addEventListener(
"scroll",
revealOnScroll
);



revealOnScroll();





/* ===============================
        SMOOTH BUTTON SCROLL
================================= */


document.querySelectorAll(
'a[href^="#"]'
)
.forEach(anchor=>{


    anchor.addEventListener(
    "click",
    function(e){


        const target =
        document.querySelector(
        this.getAttribute("href")
        );


        if(target){


            e.preventDefault();


            target.scrollIntoView({

                behavior:"smooth"

            });


        }


    });


});





/* ===============================
        PRODUCT BUTTONS
================================= */


const cartButtons =
document.querySelectorAll(
".product-card button"
);



cartButtons.forEach(button=>{


    button.addEventListener(
    "click",
    ()=>{


        button.innerHTML =
        "Added ✓";


        button.style.background=
        "#111";


        setTimeout(()=>{


            button.innerHTML=
            "Add to Cart";


            button.style.background=
            "#C8A165";


        },1500);



        /*
            FUTURE CONNECTION:

            This button will later connect
            to the shopping cart database.

            Example:

            addProduct(productID)

        */


    });


});





/* ===============================
        TESTIMONIAL SLIDER
================================= */


const testimonials=[


{

text:
"The best braiding experience I've ever had.",

name:
"Sarah A."

},


{

text:
"Beautiful salon, amazing customer service.",

name:
"Grace K."

},


{

text:
"My wig installation was perfect.",

name:
"Ama B."

}


];



let testimonialIndex=0;


const testimonialText =
document.querySelector(
".testimonial p"
);


const testimonialName =
document.querySelector(
".testimonial h4"
);



function changeTestimonial(){


    if(testimonialText){


        testimonialText.style.opacity=0;


        setTimeout(()=>{


            testimonialText.innerHTML =
            testimonials[testimonialIndex].text;


            testimonialName.innerHTML =
            "— " +
            testimonials[testimonialIndex].name;



            testimonialText.style.opacity=1;


            testimonialIndex++;


            if(testimonialIndex >= testimonials.length){

                testimonialIndex=0;

            }


        },300);



    }


}



setInterval(
changeTestimonial,
5000
);






/* ===============================
        CURRENT YEAR FOOTER
================================= */


const year =
document.querySelector(
".copyright"
);



if(year){


year.innerHTML =
`
©️ ${new Date().getFullYear()}
Studio17 Braids.
All Rights Reserved.
`;


}






/* ===============================
        PAGE LOADING EFFECT
================================= */


window.addEventListener(
"load",
()=>{


    document.body.style.opacity="1";


});


/* =================================
        WHATSAPP BOOKING SYSTEM
================================= */


const bookingForm =
document.getElementById("bookingForm");


if(bookingForm){


bookingForm.addEventListener(
"submit",
function(e){


e.preventDefault();



const name =
document.getElementById("name").value;


const phone =
document.getElementById("phone").value;


const service =
document.getElementById("service").value;


const date =
document.getElementById("date").value;


const time =
document.getElementById("time").value;



/*
    Studio17 WhatsApp Number

    Replace this with the salon's
    actual WhatsApp number.

    Format:
    Country code + number

    Example Ghana:
    233XXXXXXXXX

*/

const salonWhatsApp =
"233245138854";



const message =

`
Hello Studio17 Braids 👋

I would like to book an appointment.

Customer Name:
${name}

Phone:
${phone}

Service:
${service}

Date:
${date}

Time:
${time}


Please confirm my appointment.

Thank you.
`;



const whatsappURL =

"https://wa.me/"
+
salonWhatsApp
+
"?text="
+
encodeURIComponent(message);



/*
Open WhatsApp
*/

window.open(
whatsappURL,
"_blank"
);




/*
Display confirmation
*/


document.getElementById(
"bookingMessage"
).innerHTML =


`
<h3>
Booking Sent Successfully
</h3>

<p>
Your booking request has been sent to Studio17 WhatsApp.
</p>

<p>
They will confirm your appointment shortly.
</p>

`;



bookingForm.reset();



});

}



/* ===============================
        FUTURE FEATURES
=================================

COMING NEXT:

1. Booking system

Functions:

checkAvailability()
createAppointment()
cancelBooking()


2. Shopping system

Functions:

addToCart()
removeCartItem()
checkout()


3. Authentication

Functions:

loginUser()
registerUser()


================================= */