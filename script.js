document.getElementById("langToggle").addEventListener("change", function(){
  if(this.checked){
    // English mode
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
    document.getElementById("title").innerText = "🎮 Welcome to Obito Store";
    document.getElementById("desc").innerText = "Here you will find all PUBG UC and bundle services easily and quickly 🔥";
    document.getElementById("choose").innerText = "Choose a Package";
    document.getElementById("flag").innerText = "EN";
  } else {
    // Arabic mode
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
    document.getElementById("title").innerText = "🎮 مرحبًا بك في Obito Store";
    document.getElementById("desc").innerText = "هنا هتلاقي كل خدمات شحن PUBG UC و البوندلز بكل سهولة وسرعة 🔥";
    document.getElementById("choose").innerText = "اختر الباقة";
    document.getElementById("flag").innerText = "AR";
  }
});
