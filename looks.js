// Twelve posts, three looks. Same photos and same posts in every look, so only the design differs.
const POSTS = [
  { id: "entry",   a: ["भाई की", "एंट्री"],        c: "ना मंच, ना माइक" },
  { id: "kahan",   a: ["भाई, आज", "किसके साथ?"],   c: "भाई, आज किसके साथ?", cut: "c_pair", h: 62, fs: [24, 18.5] },
  { id: "sawari",  a: ["अब जहाँ", "मन करे"],       c: "आज, अपनी सवारी" },
  { id: "suno",    a: ["पहले सुनो,", "फिर बोलो"],   c: "पहले सुनो, फिर बोलो", cut: "c_sit", h: 60, fs: [23, 23] },
  { id: "khana",   a: ["ज़मीन पर", "खाना"],         c: "खाना यहीं, सबके साथ", top: 1 },
  { id: "shyam",   a: ["बाबा श्याम", "का दरबार"],    c: "बाबा का दरबार", z: 20.5 },
  { id: "daftar",  a: ["दफ़्तर", "खुला है"],        c: "बोलिए, क्या काम है?" },
  { id: "tiranga", a: ["तिरंगा", "मेरी जान"],      c: "तिरंगा सबसे ऊपर" },
  { id: "saal",    a: ["पटपड़गंज का", "2026"],      c: "2026, जाते-जाते", cut: "c_me", h: 59, fs: [18, 33] },
  { id: "log",     a: ["अपने", "लोग"],             c: "ये सब अपने लोग हैं" },
  { id: "patte",   a: ["पत्तल पर", "सब बराबर"],    c: "आज का खाना पत्तल पर" },
  { id: "pranam",  a: ["हारे का", "सहारा"],        c: "कीर्तन में बैठे-बैठे" },
];
const pic = (p) => `<i class="ph" style="background-image:url(img/${p.id}.jpg)"></i>`;
const cover = {
  A: (p) => p.cut
    ? `<div class="cv A cut"><b class="big"><u style="font-size:${p.fs[0]}cqw">${p.a[0]}</u><u style="font-size:${p.fs[1]}cqw">${p.a[1]}</u></b><img src="img/${p.cut}.webp" style="height:${p.h}%" alt=""></div>`
    : `<div class="cv A${p.top ? " top" : ""}">${pic(p)}<b class="big"${p.z ? ` style="font-size:${p.z}cqw"` : ""}>${p.a[0]}<br><em>${p.a[1]}</em></b></div>`,
  B: (p, i) => `<div class="cv B b${[0, 1, 2, 1, 2, 0, 2, 0, 1, 0, 1, 2][i]}"><span class="arch">${pic(p)}</span><b class="big">${p.a[0]}<br>${p.a[1]}</b></div>`,
  C: (p, i) => `<div class="cv C${p.top ? " top" : ""}">${pic(p)}<b class="big" style="transform:rotate(${[-3, 2, -2, 2, -2, 3, 2, -3, 2, -2, 2, -3][i]}deg)"><span>${p.c}</span></b></div>`,
};
const HL = [["daftar", "दफ़्तर"], ["sawari", "सेवा"], ["shyam", "श्याम बाबा"], ["log", "अपने लोग"], ["tiranga", "तिरंगा"]];
const NEWBIO = `मोदी जी का परिवार, समाजसेवी<br>मंत्री, जिला मयूर विहार, दिल्ली भाजपा<br>लोकसभा प्रभारी, दक्षिणी दिल्ली (OBC मोर्चा)<br>पटपड़गंज-91, हेल्पलाइन 70423 64545`;
const page = (look) => {
  const now = look === "now";
  const grid = now ? Array.from({ length: 9 }, (_, i) => `<div class="cv"><i class="ph" style="background-image:url(img/now${i}.jpg)"></i></div>`).join("")
    : POSTS.map((p, i) => cover[look](p, i)).join("");
  const hl = now ? ["Bhartiya", "Janta", "Party"].map((w, i) => `<figure><span class="ring"><i class="let">${"BJP"[i]}</i></span><figcaption>${w}</figcaption></figure>`).join("")
    : HL.map(([k, w]) => `<figure><span class="ring"><i style="background-image:url(img/${k}.jpg)"></i></span><figcaption>${w}</figcaption></figure>`).join("");
  return `<article class="ig ${look}">
    <header><span class="ava"><i></i></span><div><h4>jeetenderbjp <svg viewBox="0 0 24 24" width="22"><path fill="#0095F6" d="M12 1l2.6 2.2 3.4-.4 1 3.3 3 1.7-1 3.2 1 3.2-3 1.7-1 3.3-3.4-.4L12 21l-2.6-2.2-3.4.4-1-3.3-3-1.7 1-3.2-1-3.2 3-1.7 1-3.3 3.4.4z"/><path d="M8 11.2l2.8 2.8L16 8.6" fill="none" stroke="#fff" stroke-width="2.2"/></svg></h4>
    <p class="st"><b>1,248</b> posts <b>4,383</b> followers <b>102</b> following</p></div></header>
    <p class="bio"><b>${now ? "Jeetender" : "जितेंद्र चौधरी | Jeetender"}</b><br>${now ? "( मोदी जी का परिवार )<br>मंत्री जिला मयूर विहार<br>दिल्ली प्रदेश भाजपा एवं समाजसेवी<br>पटपड़गंज-91 , नई दिल्ली<br>Helpline No: +91 70423 64545" : NEWBIO}</p>
    <div class="hl">${hl}</div><div class="grid">${grid}</div></article>`;
};
document.querySelectorAll("[data-look]").forEach((e) => (e.innerHTML = page(e.dataset.look)));
