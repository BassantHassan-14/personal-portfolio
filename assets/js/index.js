// dark mode
var darkMode = document.querySelector(".theme-toggle-circle");
var html = document.querySelector("html");

var savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  html.classList.add("dark");
} else if (savedTheme === "light") {
  html.classList.remove("dark");
}

darkMode.addEventListener("click", function () {
  var isDark = html.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

/*show project(معرض المشاريع) */
var grid=document.getElementById("portfolio-grid")
var all=document.getElementById("all")
var web=document.getElementById("websites")
var app=document.getElementById("apps")
var design=document.getElementById("design")
var ecommerce=document.getElementById("ecommerce")

function reset(){
    grid.classList.remove(
    "show-web",
    "show-app",
    "show-design",
    "show-ecommerce",);
    all.classList.remove("selected");
    websites.classList.remove("selected");
    apps.classList.remove("selected");
    design.classList.remove("selected");
    ecommerce.classList.remove("selected");
}

function showFilter(button,filterClass){
    grid.classList.add("zoom-out")
     setTimeout(function () {
    reset(); 
    if (filterClass) {
      grid.classList.add(filterClass);
    }
    button.classList.add("selected");
    grid.classList.remove("zoom-out"); 
  }, 300);
}

all.addEventListener("click", function () {
  showFilter(all, "");
});
websites.addEventListener("click", function () {
  showFilter(websites, "show-web");
});
apps.addEventListener("click", function () {
  showFilter(apps, "show-app");
});
design.addEventListener("click", function () {
  showFilter(design, "show-design");
});
ecommerce.addEventListener("click", function () {
  showFilter(ecommerce, "show-ecommerce");
});

/*scroll to top button*/
var scrollTop = document.getElementById("scroll-to-top");
window.addEventListener("scroll", function () {
    if (window.scrollY >300) {
        scrollTop.classList.remove("opacity-0", "invisible");
    } else {
        scrollTop.classList.add("opacity-0", "invisible");
    }
});

scrollTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/*setting*/
var openSetting = document.getElementById("settings-toggle")
openSetting.addEventListener("click", function () {
  document.getElementById("settings-sidebar").classList.remove("translate-x-full")
  openSetting.classList.add("open")
})

var closeSetting = document.getElementById("close-settings")
closeSetting.addEventListener("click", function () {
  document.getElementById("settings-sidebar").classList.add("translate-x-full")
  openSetting.classList.remove("open")
})


var body=document.body
var fontAlex=document.getElementById("fontAlex")
var fontTajawal=document.getElementById("fontTajawal")
var fontCairo=document.getElementById("fontCairo")
function resetfont(){
  body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
    fontAlex.classList.remove("active");
    fontTajawal.classList.remove("active");
    fontCairo.classList.remove("active");
}
fontAlex.addEventListener("click", function(){
 resetfont()
 body.classList.add("font-alexandria")
 fontAlex.classList.add("active")
 localStorage.setItem("fontId", "fontAlex");
    localStorage.setItem("fontClass", "font-alexandria");
})

fontTajawal.addEventListener("click", function () {
    resetfont();
    body.classList.add("font-tajawal");
    fontTajawal.classList.add("active");
    localStorage.setItem("fontId", "fontTajawal");
    localStorage.setItem("fontClass", "font-tajawal");
});

fontCairo.addEventListener("click", function () {
    resetfont();
    body.classList.add("font-cairo");
    fontCairo.classList.add("active");
    localStorage.setItem("fontId", "fontCairo");
    localStorage.setItem("fontClass", "font-cairo");
});


var root = document.documentElement;
var colorPurple = document.getElementById("color-purple");
var colorPink = document.getElementById("color-pink");
var colorGreen = document.getElementById("color-green");
var colorBlue = document.getElementById("color-blue");
var colorOrange = document.getElementById("color-orange");
var colorRed = document.getElementById("color-red");

function resetColor() {
    colorPurple.classList.remove("selected-color");
    colorPink.classList.remove("selected-color");
    colorGreen.classList.remove("selected-color");
    colorBlue.classList.remove("selected-color");
    colorOrange.classList.remove("selected-color");
    colorRed.classList.remove("selected-color");
}

function setTheme(button, primary, secondary, accent) {
    resetColor();
    button.classList.add("selected-color");
    root.style.setProperty("--color-primary", primary);
    root.style.setProperty("--color-secondary", secondary);
    root.style.setProperty("--color-accent", accent);

     localStorage.setItem("colorId", button.id);
    localStorage.setItem("primary", primary);
    localStorage.setItem("secondary", secondary);
    localStorage.setItem("accent", accent);
}

colorPurple.addEventListener("click", function () {
    setTheme(colorPurple, "#6366f1", "#8b5cf6", "#a855f7");
});
colorPink.addEventListener("click", function () { setTheme(colorPink, "#f43f5e", "#ec4899", "#f97316"); });
colorGreen.addEventListener("click", function () { setTheme(colorGreen, "#10b981", "#059669", "#34d399"); });
colorBlue.addEventListener("click", function () { setTheme(colorBlue, "#3b82f6", "#0ea5e9", "#06b6d4"); });
colorOrange.addEventListener("click", function () { setTheme(colorOrange, "#f97316", "#f59e0b", "#eab308"); });
colorRed.addEventListener("click", function () { setTheme(colorRed, "#ef4444", "#dc2626", "#f97316"); });


/* reset setting*/
var resetSettings = document.getElementById("reset-settings");

resetSettings.addEventListener("click", function () {
    resetfont();
    body.classList.add("font-tajawal");
    fontTajawal.classList.add("active");
    localStorage.setItem("fontId", "fontTajawal");
    localStorage.setItem("fontClass", "font-tajawal");

    setTheme(colorPurple, "#6366f1", "#8b5cf6", "#a855f7");
    document.getElementById("settings-sidebar").classList.add("translate-x-full");
openSetting.classList.remove("open");
});

var savedColorId = localStorage.getItem("colorId");
if (savedColorId) {
    setTheme(
        document.getElementById(savedColorId),
        localStorage.getItem("primary"),
        localStorage.getItem("secondary"),
        localStorage.getItem("accent")
    );
}

var savedFontId = localStorage.getItem("fontId");
if (savedFontId) {
    resetfont();
    body.classList.add(localStorage.getItem("fontClass"));
    document.getElementById(savedFontId).classList.add("active");
}


/*choose project*/
var projectSelect = document.getElementById("project-select");
var projectOptions = document.getElementById("project-options");
projectSelect.addEventListener("click", function () {
    projectOptions.classList.toggle("hidden");
});

var projectText=document.getElementById("project-text")

function chooseProject(value) {
  projectText.textContent=value
  projectOptions.classList.add("hidden")
  
}
document.getElementById("type-web").addEventListener("click", function(){
  chooseProject("موقع ويب")
})
document.getElementById("type-webapp").addEventListener("click", function(){
  chooseProject("تطبيق ويب")
})
document.getElementById("type-mobile").addEventListener("click", function(){
  chooseProject("تطبيق جوال")
})
document.getElementById("type-design").addEventListener("click", function(){
  chooseProject("تصميم UI/UX")
})
document.getElementById("type-consult").addEventListener("click", function(){
  chooseProject("استشارة تقنية")
})

/*choose custom*/
var customSelect=document.getElementById("custom-select")
var customOption=document.getElementById("custom-options")
customSelect.addEventListener("click", function(){
  customOption.classList.toggle("hidden")
})

var customText=document.getElementById("customText")
function chooseCustom(value){
  customText.textContent=value
  customOption.classList.add("hidden")
}

document.getElementById("option1").addEventListener("click", function(){
  chooseCustom("أقل من 20,000 جنيه")
})
document.getElementById("option2").addEventListener("click", function(){
  chooseCustom("20,000 - 50,000 جنيه")
})
document.getElementById("option3").addEventListener("click", function(){
  chooseCustom("50,000 - 100,000 جنيه")
})
document.getElementById("option4").addEventListener("click", function(){
  chooseCustom("أكثر من 100,000 جنيه")
})

/* carousel (آراء العملاء)*/
var carousel = document.getElementById("testimonials-carousel");
var card = carousel.querySelector(".testimonial-card");
var nextTestimonial = document.getElementById("next-testimonial");
var prevTestimonial = document.getElementById("prev-testimonial");

var index = 0; 

function getMax() {
    var visible = Math.round(carousel.offsetWidth / card.offsetWidth);
    return 6 - visible;
}

function showCard() {
    carousel.style.transform = "translateX(" + (card.offsetWidth * index) + "px)";
    updateDots();

}

nextTestimonial.addEventListener("click", function () {
    index = index + 1;
    if (index > getMax()) {
        index = 0;
    }
    showCard();
});

prevTestimonial.addEventListener("click", function () {
    index = index - 1;
    if (index < 0) {
        index = getMax();
    }
    showCard();
});

var dot1 = document.getElementById("dot1");
var dot2 = document.getElementById("dot2");
var dot3 = document.getElementById("dot3");
var dot4 = document.getElementById("dot4");
function updateDots() {
    dot1.classList.remove("active-dot");
    dot2.classList.remove("active-dot");
    dot3.classList.remove("active-dot");
    dot4.classList.remove("active-dot");

    if (index === 0) {
        dot1.classList.add("active-dot");
    } else if (index === 1) {
        dot2.classList.add("active-dot");
    } else if (index === 2) {
        dot3.classList.add("active-dot");
    } else if (index === 3) {
        dot4.classList.add("active-dot");
    }
}
dot1.addEventListener("click", function () {
    index = 0;
    showCard();
});
dot2.addEventListener("click", function () {
    index = 1;
    showCard();
});
dot3.addEventListener("click", function () {
    index = 2;
    showCard();
});
dot4.addEventListener("click", function () {
    index = 3;
    showCard();
});