const captions=[
'eh salah pencet','hehee','kan kalo aku diem bocahnya pasti tengil',
'nyebelin bgt bukan?','kalo aku bales ini ekspresi nya','finally aku marah',
'kan nangiiss','gatau mau masukin aja soalnya lucuu bgtt❤️',
'when her ketika dia nunggu aku pulang',
'udah yaa kocaknyaa, aku mau serius sekarang😜🤏',
'Di balik semua tingkah random itu...',
'Ada seseorang yang selalu berhasil bikin hari-hariku lebih ringan.',
'Seseorang yang tanpa sadar jadi alasan aku tersenyum lebih sering.',
'Aku nggak tahu masa depan seperti apa.',
'Tapi aku tahu satu hal.',
'Aku bersyukur dipertemukan dengan kamu.',
'Jawabanku tetap kamu ❤️',
'Selamat Ulang Tahun Dedee ❤️'
];

const images=[
'images/meme1.jpg','images/meme2.jpg','images/meme3.jpg',
'images/meme4.jpg','images/meme5.jpg','images/meme6.jpg',
'images/meme7.jpg','images/meme8.jpg','images/meme9.jpg',
'images/romantis1.jpg','images/romantis2.jpg','images/romantis3.jpg',
'images/romantis4.jpg','images/romantis5.jpg','images/romantis6.jpg',
'images/romantis7.jpg'
];

let i=0;
document.getElementById('startBtn').onclick=()=>{
document.getElementById('viewer').classList.remove('hidden');
document.getElementById('bgm').play().catch(()=>{});
show();
setInterval(()=>{if(i<captions.length-1){i++;show();}},4000);
};

function show(){
document.getElementById('slideImage').src=images[Math.min(i,images.length-1)];
document.getElementById('caption').innerText=captions[i];
}