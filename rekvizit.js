/* ===== REKVIZITLAR — oferta, qaytarish va kontaktlar sahifalari shu yerdan oladi =====
   Bo'sh maydonlar sahifada "________" bo'lib ko'rinadi. Payme/Click'ga ariza berishdan oldin to'ldiring. */
window.REK={
 fio:"",            // YTT egasining F.I.Sh., masalan "Иванов Иван Иванович"
 inn:"",            // STIR (ИНН), 9 raqam
 reg:"",            // YTT guvohnomasi raqami va sanasi (ixtiyoriy), masalan "№ 1234567 от 01.01.2025"
 address:"",        // ro'yxatdan o'tgan manzil, masalan "г. Ташкент, Юнусабадский р-н, ул. ..., д. ..."
 account:"",        // hisob raqam (20 raqam), Kapitalbank
 bank:"АКБ «Капиталбанк»",
 mfo:"",            // bank MFO kodi (5 raqam), filialingiznikini yozing
 phone:"+998 90 329 72 29",
 telegram:"+998903297229",
 email:"",          // ixtiyoriy
 hours:"Ежедневно 09:00 – 21:00",
 site:"bunnygo.uz",
 date:"15.12.2026"  // oferta tahriri sanasi
};
(function(){
 var R=window.REK,blank="________";
 function fill(){
  document.querySelectorAll("[data-r]").forEach(function(el){
   var v=R[el.dataset.r];el.textContent=v||blank;if(!v)el.classList.add("rx");
  });
  document.querySelectorAll("[data-rtel]").forEach(function(el){el.href="tel:"+R.phone.replace(/\s/g,"")});
  document.querySelectorAll("[data-rtg]").forEach(function(el){el.href="https://t.me/"+R.telegram});
  document.querySelectorAll("[data-rmail]").forEach(function(el){if(R.email){el.href="mailto:"+R.email}else{el.closest("[data-rmailrow]")&&(el.closest("[data-rmailrow]").hidden=true)}});
  var y=document.getElementById("yr");if(y)y.textContent=new Date().getFullYear();
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fill);else fill();
})();
