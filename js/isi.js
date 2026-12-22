// Isi pelajaran. Rumi: ḥ ṣ ḍ ṭ ẓ bertitik = huruf yang tiada dalam Bahasa Melayu.
export const HURUF=[
['ا','Alif','','ألف','Tiada bunyi sendiri. Alif menjadi tempat duduk hamzah, atau memanjangkan bunyi “a”.'],
['ب','Ba','b','باء','Rapatkan kedua-dua bibir, kemudian lepaskan. Seperti “b” dalam “batu”.'],
['ت','Ta','t','تاء','Hujung lidah menyentuh pangkal gigi depan atas. Bunyi “t” yang nipis.'],
['ث','Tsa','ts','ثاء','Hujung lidah menyentuh hujung gigi depan atas, angin keluar perlahan. Seperti “th” dalam “think”.'],
['ج','Jim','j','جيم','Tengah lidah diangkat ke lelangit. Seperti “j” dalam “jalan”.'],
['ح','Ḥa','ḥ','حاء','Dari tengah kerongkong. Nafas bersih dan jelas, tanpa bunyi berkeruh.'],
['خ','Kho','kh','خاء','Dari bahagian atas kerongkong. Berkeruh dan tebal, seperti “kh” dalam “khabar”.'],
['د','Dal','d','دال','Tempatnya sama dengan Ta, tetapi bersuara. Seperti “d” dalam “dalam”.'],
['ذ','Dzal','dz','ذال','Tempatnya sama dengan Tsa, tetapi bersuara. Seperti “th” dalam “this”.'],
['ر','Ro','r','راء','Hujung lidah menyentuh gusi atas dengan getaran ringan. Boleh tebal atau nipis mengikut baris.'],
['ز','Zai','z','زاي','Hujung lidah hampir dengan gigi depan. Berdesing dan bersuara, seperti “z” dalam “zaman”.'],
['س','Sin','s','سين','Tempatnya sama dengan Zai, tanpa suara. Bunyi “s” yang nipis.'],
['ش','Syin','sy','شين','Tengah lidah menghampiri lelangit dan angin merebak dalam mulut. Seperti “sy” dalam “syarat”.'],
['ص','Ṣod','ṣ','صاد','Seperti Sin, tetapi pangkal lidah diangkat. Bunyinya tebal.'],
['ض','Ḍod','ḍ','ضاد','Sisi lidah ditekan pada geraham atas. Bunyinya tebal. Huruf ini perlukan latihan dengan guru.'],
['ط','Ṭo','ṭ','طاء','Seperti Ta, tetapi pangkal lidah diangkat. Bunyinya paling tebal dan kuat.'],
['ظ','Ẓo','ẓ','ظاء','Seperti Dzal, tetapi pangkal lidah diangkat. Bunyinya tebal.'],
['ع','ʿAin','ʿ','عين','Dari tengah kerongkong, sama tempat dengan Ḥa tetapi bersuara.'],
['غ','Ghain','gh','غين','Dari bahagian atas kerongkong, sama tempat dengan Kho tetapi bersuara. Bunyinya tebal.'],
['ف','Fa','f','فاء','Hujung gigi depan atas menyentuh bahagian dalam bibir bawah.'],
['ق','Qof','q','قاف','Pangkal lidah menyentuh lelangit lembut. Bunyi “k” yang dalam dan tebal.'],
['ك','Kaf','k','كاف','Pangkal lidah juga, ke depan sedikit daripada Qof. Bunyi “k” yang nipis.'],
['ل','Lam','l','لام','Tepi hujung lidah menyentuh gusi atas. Seperti “l” dalam “lima”.'],
['م','Mim','m','ميم','Rapatkan kedua-dua bibir. Ada dengung dari hidung.'],
['ن','Nun','n','نون','Hujung lidah menyentuh gusi atas. Ada dengung dari hidung.'],
['و','Wau','w','واو','Muncungkan kedua-dua bibir tanpa merapatkannya.'],
['ه','Ha','h','هاء','Dari pangkal kerongkong. Nafas lembut, seperti “h” dalam “hari”.'],
['ء','Hamzah','ʾ','همزة','Dari pangkal kerongkong. Bunyi terhenti seketika, seperti sebutan awal “apa”.'],
['ي','Ya','y','ياء','Tengah lidah menghampiri lelangit. Seperti “y” dalam “yakin”. Dalam mushaf ini, ya yang berdiri sendiri atau di hujung perkataan ditulis tanpa titik.']
].map(([h,nama,r,tts,cara])=>({h,nama,r,tts,cara}));
export const PUTUS='ادذروزء';
export const TEBAL='خصضغطقظ';
export const MIRIP=['بتثني','جحخ','دذرز','سشصض','طظصض','عغحخ','فقو','كلق','هءحع','من','اءل','ويه'];
const semua=HURUF.map(x=>x.h).filter(h=>h!=='ا');
export const TAHAP=[
{t:'Tahap 1: Kenal huruf',p:[
 {id:'h1',n:'Alif hingga Kho',jenis:'huruf',isi:'ابتثجحخ',ar:'ا ب',k:'Tulisan Arab dibaca dari kanan ke kiri. Kenal bentuk dan jumlah titiknya dahulu. Tekan setiap huruf untuk belajar cara menyebutnya.'},
 {id:'h2',n:'Dal hingga Syin',jenis:'huruf',isi:'دذرزسش',ar:'د ذ',k:'Tiga pasangan huruf di sini sama bentuknya. Titik sahaja yang membezakan bunyinya.'},
 {id:'h3',n:'Ṣod hingga Ghain',jenis:'huruf',isi:'صضطظعغ',ar:'ص ض',k:'Bunyi huruf ini tiada dalam Bahasa Melayu. Dengar contoh qari beberapa kali sebelum menirunya.'},
 {id:'h4',n:'Fa hingga Nun',jenis:'huruf',isi:'فقكلمن',ar:'ف ق',k:'Bezakan Qof yang tebal dengan Kaf yang nipis. Tertukar huruf boleh mengubah makna.'},
 {id:'h5',n:'Wau hingga Ya',jenis:'huruf',isi:'وهءي',ar:'و ي',k:'Empat huruf terakhir. Selepas ini anda sudah kenal kesemua huruf hijaiyah.'},
 {id:'h6',n:'Bentuk huruf bersambung',jenis:'bentuk',isi:semua.join(''),ar:'ـبـ',k:'Bentuk huruf berubah mengikut kedudukannya dalam perkataan. Titiknya tetap sama. Enam huruf tidak bersambung dengan huruf selepasnya: ا د ذ ر ز و.'}]},
{t:'Tahap 2: Baris',p:[
 {id:'b1',n:'Baris atas (fathah)',jenis:'suku',isi:'َ',v:'a',ar:'بَ',k:'Garis kecil di atas huruf memberi bunyi “a” pendek. Pada huruf tebal خ ص ض غ ط ق ظ, bunyinya lebih dalam dan hampir kepada “o”.'},
 {id:'b2',n:'Baris bawah (kasrah)',jenis:'suku',isi:'ِ',v:'i',ar:'بِ',k:'Garis kecil di bawah huruf memberi bunyi “i” pendek.'},
 {id:'b3',n:'Baris depan (dammah)',jenis:'suku',isi:'ُ',v:'u',ar:'بُ',k:'Tanda seperti wau kecil di atas huruf memberi bunyi “u” pendek.'},
 {id:'b4',n:'Baca tiga huruf',jenis:'kata',isi:'baris',ar:'خَلَقَ',k:'Baca satu huruf demi satu huruf, kemudian sambungkan. Semua perkataan ini diambil daripada Al-Quran.'}]},
{t:'Tahap 3: Membaca perkataan',p:[
 {id:'t1',n:'Tanwin',jenis:'kata',isi:'tanwin',ar:'أَحَدٌ',k:'Baris berganda di hujung perkataan memberi bunyi “an”, “in” atau “un”. Dalam mushaf, dua garisnya boleh tersusun atau bertindih serong mengikut hukum tajwid, tetapi asas bunyinya sama.'},
 {id:'s1',n:'Tanda mati (sukun)',jenis:'kata',isi:'sukun',ar:'قُلۡ',k:'Huruf bertanda sukun, seperti بۡ, tidak mempunyai bunyi vokal. Sambungkan bunyi huruf sebelumnya terus kepada huruf ini.'},
 {id:'d1',n:'Sabdu',jenis:'kata',isi:'sabdu',ar:'رَبِّ',k:'Tanda sabdu, seperti pada بّ, bermaksud huruf itu dibaca dua kali: yang pertama mati, yang kedua berbaris.'},
 {id:'m1',n:'Bacaan panjang (mad asli)',jenis:'kata',isi:'mad',ar:'قَالَ',k:'Alif selepas baris atas, ya selepas baris bawah dan wau selepas baris depan memanjangkan bunyi dua harakat. Alif kecil di atas huruf juga dibaca panjang.'}]}];
export const HUKUM={0:['Hamzah wasal','si'],1:['Lam syamsiyah','si'],2:['Huruf tidak dibaca','si'],4:['Mad ‘arid lissukun / lin','ar'],5:['Mad wajib muttasil','md'],6:['Mad lazim','md'],7:['Qalqalah','qa'],8:['Ghunnah','gh'],9:['Ikhfa’ hakiki','ik'],10:['Ikhfa’ syafawi','ik'],11:['Idgham bighunnah','id'],12:['Idgham bila ghunnah','id'],13:['Idgham mithlain (syafawi)','id'],14:['Iqlab','iq'],15:['Idgham mutajanisain','id'],16:['Idgham mutaqaribain','id'],20:['Mad jaiz munfasil','md'],izhar:['Izhar halqi','iz'],izharsy:['Izhar syafawi','iz'],qamar:['Lam qamariyah','iz']};
export const PETUNJUK=[['gh','Ghunnah'],['ik','Ikhfa’'],['id','Idgham'],['iq','Iqlab'],['qa','Qalqalah'],['md','Mad 4 hingga 6 harakat'],['ar','Mad ketika berhenti'],['si','Tidak dibaca']];
export const TAJWID=[
{id:'nun',n:'Nun mati dan tanwin',ar:'نۡ',s:'Izhar, idgham, iqlab dan ikhfa’',k:'Apabila bertemu nun mati (نۡ) atau tanwin, lihat huruf selepasnya. Huruf itu menentukan hukum bacaannya.',h:[
 ['izhar','ء ه ع ح غ خ','Bunyi “n” dibaca jelas tanpa dengung tambahan.'],
 ['11','ي ن م و','Bunyi “n” dimasukkan ke dalam huruf selepasnya dengan dengung dua harakat. Pengecualian: jika bertemu dalam satu perkataan seperti ٱلدُّنۡيَا, ia dibaca jelas.'],
 ['12','ل ر','Bunyi “n” dimasukkan sepenuhnya ke dalam lam atau ro, tanpa dengung.'],
 ['14','ب','Bunyi “n” bertukar menjadi “m” dengan dengung dua harakat. Mushaf menandakannya dengan mim kecil.'],
 ['9','ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك','Bunyi “n” disamarkan dengan dengung dua harakat, antara jelas dan masuk.']]},
{id:'mim',n:'Mim mati',ar:'مۡ',s:'Izhar, idgham dan ikhfa’ syafawi',k:'Mim mati (مۡ) mempunyai tiga hukum. Semuanya disebut syafawi kerana berpunca dari bibir.',h:[
 ['10','ب','Mim disamarkan di bibir dengan dengung dua harakat.'],
 ['13','م','Dua mim digabungkan menjadi satu dengan dengung dua harakat.'],
 ['izharsy','','Berlaku pada semua huruf selain ب dan م. Mim dibaca jelas dengan bibir rapat, tanpa dengung tambahan.']]},
{id:'ghunnah',n:'Ghunnah',ar:'نَّ',s:'Nun dan mim bersabdu',k:'Setiap nun atau mim yang bersabdu dibaca dengan dengung dari hidung, kira-kira dua harakat.',h:[['8','نّ مّ','Tahan dengung selama dua harakat sebelum menyambung bacaan.']]},
{id:'qalqalah',n:'Qalqalah',ar:'قۡ',s:'Lima huruf yang melantun',k:'Lima huruf ini dilantunkan bunyinya apabila mati. Himpunannya: قُطۡبُ جَدٍ.',h:[['7','ق ط ب ج د','Lantunan ringan (sughra) jika huruf mati di tengah bacaan. Lebih kuat (kubra) jika bacaan berhenti padanya.']]},
{id:'mad',n:'Mad',ar:'آ',s:'Bacaan yang dipanjangkan',k:'Mad asli dibaca dua harakat. Panjangnya bertambah jika selepas huruf mad ada hamzah atau huruf mati. Mushaf menandakan kebanyakannya dengan garis beralun, seperti آ.',h:[
 ['5','','Huruf mad bertemu hamzah dalam perkataan yang sama. Panjangnya 4 atau 5 harakat.'],
 ['20','','Huruf mad di hujung perkataan bertemu hamzah di awal perkataan berikutnya. Lazimnya 4 atau 5 harakat. Gunakan kadar yang sama sepanjang bacaan.'],
 ['6','','Huruf mad bertemu huruf bersabdu atau huruf mati asli. Panjangnya 6 harakat.'],
 ['4','','Huruf mad atau lin sebelum huruf terakhir, apabila bacaan berhenti di situ. Panjangnya 2, 4 atau 6 harakat. Jika bacaan disambung, ia kembali kepada bacaan asal.']]},
{id:'lam',n:'Lam pada “al”',ar:'ٱلۡ',s:'Lam syamsiyah dan qamariyah',k:'Lam pada awalan ٱل kadang-kadang dibaca dan kadang-kadang tidak. Perhatikan tandanya: jika ada sukun, ia dibaca.',h:[
 ['1','ت ث د ذ ر ز س ش ص ض ط ظ ل ن','Lam tidak dibaca. Huruf selepasnya bersabdu.'],
 ['qamar','ء ب غ ح ج ك و خ ف ع ق ي م ه','Lam dibaca jelas dan bertanda sukun.']]},
{id:'waqaf',n:'Tanda waqaf',ar:'ۗ',s:'Tempat berhenti dan menyambung',k:'Tanda kecil di atas perkataan memberitahu sama ada elok berhenti atau meneruskan bacaan.',w:[
 ['مۘ','Mim','Mesti berhenti, kerana menyambung boleh mengelirukan makna.'],
 ['مۗ','Qala','Boleh sambung, tetapi berhenti lebih baik.'],
 ['مۚ','Jim','Harus berhenti atau sambung.'],
 ['مۖ','Sola','Boleh berhenti, tetapi sambung lebih baik.'],
 ['مۛ','Tiga titik','Muncul berpasangan. Berhenti pada satu tempat sahaja.'],
 ['مۜ','Sin kecil','Saktah: berhenti seketika tanpa mengambil nafas. Di beberapa tempat, sin kecil menunjukkan huruf ṣod dibaca sin.']]}];
export const QARI=[['Husary_Muallim_128kbps','Al-Husary (mengajar, perlahan)'],['Husary_64kbps','Al-Husary (murattal)'],['Alafasy_64kbps','Mishary Alafasy'],['Minshawy_Murattal_128kbps','Al-Minshawi (murattal)']];
