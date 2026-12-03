/* ===== PENGATURAN: ubah di sini saja ===== */
var CONFIG = {
  wa: "6285283212487",   // nomor WhatsApp, format 62xxxxxxxxxx
  email: "",             // isi jika email domain sudah aktif, contoh: "halo@widyara.my.id"
  chatUrl: "",           // link chatbot demo yang bisa dicoba langsung
  videoId: ""            // ID video YouTube (Unlisted) untuk demo chatbot
};
/* ===== DEMO LAIN: tambah satu objek untuk demo baru =====
   status "segera" = slot "Segera hadir"; "tersedia" + url = tombol "Coba demo" */
var DEMOS = [
  { judul: "Aplikasi kasir", ket: "Pencatatan penjualan harian untuk toko kecil.", status: "segera" },
  { judul: "POS toko dan kafe", ket: "Kasir dengan stok barang dan struk.", status: "segera" }
];
function wa(t){return "https://wa.me/"+CONFIG.wa+"?text="+encodeURIComponent(t)}
function el(h){var d=document.createElement("div");d.innerHTML=h;return d.firstChild}
function $(i){return document.getElementById(i)}
document.querySelectorAll("[data-wa]").forEach(function(a){
  a.addEventListener("click",function(e){e.preventDefault();window.open(wa(a.getAttribute("data-wa")),"_blank","noopener")});
});
var vb=$("video");
if(vb){
  if(CONFIG.videoId){
    vb.innerHTML='<button class="btn" type="button">Putar video demo</button>';
    vb.firstChild.addEventListener("click",function(){
      vb.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(CONFIG.videoId)+'?autoplay=1" title="Video demo chatbot" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    });
  }else{vb.textContent="Video demo segera tersedia."}
}
var cc=$("chatcta");
if(cc){
  cc.appendChild(el(CONFIG.chatUrl
    ?'<a class="btn" target="_blank" rel="noopener" href="'+CONFIG.chatUrl+'">Coba chatbot langsung</a>'
    :'<a class="btn" aria-disabled="true" href="#">Chatbot langsung segera tersedia</a>'));
  cc.appendChild(el('<a class="btn alt" target="_blank" rel="noopener" href="'+wa("Halo Widyara, saya ingin chatbot seperti demo di website.")+'">Saya mau chatbot ini</a>'));
}
var sl=$("slots");
if(sl){
  DEMOS.forEach(function(d){
    var s=document.createElement("div");s.className="slot";
    var ok=d.status==="tersedia"&&d.url;
    s.innerHTML='<h4></h4><p></p>'+(ok?'<a target="_blank" rel="noopener">Coba demo</a>':'<span class="tag">Segera hadir</span>');
    s.querySelector("h4").textContent=d.judul;s.querySelector("p").textContent=d.ket;
    if(ok)s.querySelector("a").href=d.url;
    sl.appendChild(s);
  });
  sl.appendChild(el('<div class="slot"><h4>Punya kebutuhan lain?</h4><p>Ceritakan alur kerja usaha Anda, kami siapkan demo yang sesuai.</p><a target="_blank" rel="noopener" href="'+wa("Halo Widyara, saya punya kebutuhan aplikasi untuk usaha saya.")+'">Tanya lewat WhatsApp</a></div>'));
}
var kc=$("kontakcta");
if(kc){
  kc.appendChild(el('<a class="btn wa" target="_blank" rel="noopener" href="'+wa("Halo Widyara, saya ingin berkonsultasi.")+'">Chat WhatsApp</a>'));
  if(CONFIG.email)kc.appendChild(el('<a class="btn alt" href="mailto:'+CONFIG.email+'">'+CONFIG.email+'</a>'));
}
$("yr").textContent=new Date().getFullYear();
