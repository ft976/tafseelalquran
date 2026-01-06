
export type Dua = {
    slug: string;
    title: string;
    description: string;
    arabic: string;
    transliteration: string;
    translation: string;
    explanation: string;
};

export const duas: Dua[] = [
    {
        slug: 'kalma-tayyibah',
        title: 'First Kalma (Tayyibah)',
        description: 'The declaration of purity and the foundation of faith.',
        arabic: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ مُحَمَّدٌ رَسُولُ ٱللَّٰهِ',
        transliteration: 'La ilaha illallah Muhammadur rasulullah.',
        translation: 'There is no deity but Allah, Muhammad is the Messenger of Allah.',
        explanation: 'Yeh pehla Kalma, jise Kalma Tayyibah (paaki ka kalma) kehte hain, Islam ki buniyad hai. Iska pehla hissa "La ilaha illallah" Tawheed ka iqraar hai—yeh ke ibadat ke layaq sirf ek Allah hai. Dusra hissa "Muhammadur rasulullah" Risalat ka iqraar hai—yeh ke Muhammad (ﷺ) Allah ke aakhri Rasool hain. Is Kalme ko dil se qubool karna hi Musalman hone ki pehli shart hai.'
    },
    {
        slug: 'kalma-shahadat',
        title: 'Second Kalma (Shahadat)',
        description: 'The declaration of bearing witness to faith.',
        arabic: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ وأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        transliteration: 'Ashhadu an la ilaha illallah, wahdahu la sharika lah, wa ashhadu anna Muhammadan \'abduhu wa rasuluh.',
        translation: 'I bear witness that there is no deity but Allah, the One, who has no partner, and I bear witness that Muhammad is His servant and His Messenger.',
        explanation: 'Doosra Kalma, yaani Shahadat (gawahi), pehle Kalme ki hi ek zyada wazahat wali shakl hai. Ismein ek shakhs apni zaban se is baat ki gawahi deta hai ke woh Allah ki wahdaniyat aur Muhammad (ﷺ) ki risalat ko tasleem karta hai. Lafz "ashhadu" (main gawahi deta hoon) ek pukhta ahad aur zimmedari ka ehsaas dilata hai.'
    },
    {
        slug: 'kalma-tamjeed',
        title: 'Third Kalma (Tamjeed)',
        description: 'The declaration of glorifying Allah.',
        arabic: 'سُبْحَانَ ٱللَّٰهِ وَٱلْحَمْدُ لِلَّٰهِ وَلَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَٱللَّٰهُ أَكْبَرُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ ٱلْعَلِيِّ ٱلْعَظِيمِ',
        transliteration: 'Subhanallah walhamdulillah wa la ilaha illallah wallahu akbar, wa la hawla wa la quwwata illa billahil \'aliyyil \'azim.',
        translation: 'Glory be to Allah, and all praise is for Allah, and there is no deity but Allah, and Allah is the Greatest. And there is no might nor power except with Allah, the Most High, the Most Great.',
        explanation: 'Teesra Kalma, Tamjeed (badai bayan karna), Allah ki azmat ka iqraar hai. Ismein char ahem jumle hain: "Subhanallah" (Allah paak hai), "Alhamdulillah" (sab tareef Allah ke liye hai), "La ilaha illallah" (Allah ke siwa koi ma\'bood nahi), aur "Allahu Akbar" (Allah sabse bada hai). Aakhri hissa, "La hawla wa la quwwata illa billah," Allah ki qudrat ke saamne apni kamzori ka eteraaf hai.'
    },
    {
        slug: 'kalma-tawheed',
        title: 'Fourth Kalma (Tawheed)',
        description: 'The declaration of the Oneness of Allah.',
        arabic: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ ٱلْمُلْكُ وَلَهُ ٱلْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ حَيٌّ لَا يَمُوتُ أَبَدًا أَبَدًا، ذُو ٱلْجَلَالِ وَٱلْإِكْرَامِ، بِيَدِهِ ٱلْخَيْرُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
        transliteration: 'La ilaha illallah wahdahu la sharika lah, lahul mulku wa lahul hamd, yuhyi wa yumitu wa huwa hayyun la yamutu abadan abada, Dhul-Jalali wal-Ikram, biyadihil khayr, wa huwa \'ala kulli shay\'in qadeer.',
        translation: 'There is no deity but Allah, the One, who has no partner. For Him is the sovereignty and for Him is all praise. He gives life and causes death, and He is the Ever-Living who never dies, ever. Possessor of Majesty and Honor. In His hand is all good, and He has power over all things.',
        explanation: 'Chautha Kalma, Tawheed, Allah ki wahdaniyat ka sabse tafseeli iqraar hai. Ismein saaf taur par kaha gaya hai ke badshahat, tareef, zindagi, aur maut, sab Usi ke ikhtiyar mein hai. Yeh is baat par zor deta hai ke Allah hamesha zinda rehne wala hai aur har qism ki bhalai Usi ke haath mein hai.'
    },
    {
        slug: 'kalma-istighfar',
        title: 'Fifth Kalma (Istighfar)',
        description: 'The declaration of seeking forgiveness.',
        arabic: 'أَسْتَغْفِرُ ٱللَّٰهَ رَبِّي مِنْ كُلِّ ذَنْبٍ أَذْنَبْتُهُ عَمَدًا أَوْ خَطَأً سِرًّا أَوْ عَلَانِيَةً وَأَتُوبُ إِلَيْهِ مِنَ ٱلذَّنْبِ ٱلَّذِي أَعْلَمُ وَمِنَ ٱلذَّنْبِ ٱلَّذِي لَا أَعْلَمُ، إِنَّكَ أَنْتَ عَلَّامُ ٱلْغُيُوبِ وَسَتَّارُ ٱلْعُيُوبِ وَغَفَّارُ ٱلذُّنُوبِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ ٱلْعَلِيِّ ٱلْعَظِيمِ',
        transliteration: 'Astaghfirullah Rabbi min kulli dhanbin adnabtuhu \'amadan aw khata\'an, sirran aw \'alaniyatan, wa atubu ilayhi min adh-dhanbil-ladhi a\'lamu wa min adh-dhanbil-ladhi la a\'lam. Innaka Anta \'Allamul-Ghuyub wa Sattarul-\'Uyub wa Ghaffarudh-Dhunub, wa la hawla wa la quwwata illa billahil \'aliyyil \'azim.',
        translation: 'I seek forgiveness from Allah, my Lord, from every sin I committed knowingly or unknowingly, secretly or openly, and I turn towards Him from the sin that I know and from the sin that I do not know. Indeed You are the Knower of the unseen and the Concealer of faults and the Forgiver of sins. And there is no might nor power except with Allah, the Most High, the Most Great.',
        explanation: 'Paanchwan Kalma, Istighfar, gunahon se maafi maangne ki dua hai. Yeh ek Musalman ki aajzi aur Allah ki rehmat par bharose ko zahir karta hai. Ismein banda apne har qism ke gunah, chahe woh jaan-boojh kar kiye hon ya ghalati se, chupe hon ya zahir, sabse maafi talab karta hai.'
    },
    {
        slug: 'kalma-radd-e-kufr',
        title: 'Sixth Kalma (Radd-e-Kufr)',
        description: 'The declaration of rejecting disbelief.',
        arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ أَنْ أُشْرِكَ بِكَ شَيْئًا وَأَنَا أَعْلَمُ بِهِ وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ بِهِ، تُبْتُ عَنْهُ وَتَبَرَّأْتُ مِنَ الْكُفْرِ وَالشِّرْكِ وَالْكَذِبِ وَالْغِيبَةِ وَالْبِدْعَةِ وَالنَّمِيمَةِ وَالْفَوَاحِشِ وَالْبُهْتَانِ وَالْمَعَاصِي كُلِّهَا وَأَسْلَمْتُ وَأَقُولُ لَا إِلَٰهَ إِلَّا ٱللَّٰهُ مُحَمَّدٌ رَسُولُ ٱللَّٰهِ',
        transliteration: 'Allahumma inni a\'udhu bika min an ushrika bika shay\'an wa ana a\'lamu bih, wa astaghfiruka lima la a\'lamu bih. Tubtu \'anhu wa tabarra\'tu minal-kufri wash-shirki wal-kidhbi wal-gheebati wal-bid\'ati wan-nameemati wal-fawahishi wal-buhtani wal-ma\'asi kulliha, wa aslamtu wa aqulu la ilaha illallah Muhammadur rasulullah.',
        translation: 'O Allah, I seek refuge in You from knowingly associating anything with You, and I seek Your forgiveness for what I do not know. I repent from it and I disavow disbelief, polytheism, falsehood, backbiting, innovation, slander, immoralities, false accusations, and all acts of disobedience. I submit, and I say: There is no deity but Allah, Muhammad is the Messenger of Allah.',
        explanation: 'Chhata Kalma, Radd-e-Kufr (Kufr ko radd karna), har qism ke shirk aur kufr se mukammal bezari ka ailaan hai. Is dua mein ek Musalman Allah ki panah maangta hai ke woh jaan-boojh kar ya anjaane mein shirk kare. Phir woh tamam bade gunahon jaise jhoot, gheebat, bid\'at, aur behayai se tauba karta hai aur apne imaan ki tajdeed (renewal) karta hai.'
    },
    {
        slug: 'before-eating',
        title: 'Dua before Eating',
        description: 'Supplication to be recited before starting a meal.',
        arabic: 'بِسْمِ اللَّهِ',
        transliteration: 'Bismillah.',
        translation: 'In the name of Allah.',
        explanation: 'Khane se pehle "Bismillah" kehna Islam mein ek ahem sunnat hai. Yeh hamein yaad dilata hai ke yeh rizq aur khana Allah ki taraf se ek azeem ne\'mat hai. Uska naam lekar hum is ne\'mat par Uska shukr ada karte hain aur apne khane mein barkat talab karte hain. Agar koi shakhs shuru mein kehna bhool jaaye, toh jab bhi yaad aaye, use kehna chahiye: "Bismillahi awwalahu wa akhirahu" (Allah ke naam se, iske shuru mein aur aakhir mein).'
    },
    {
        slug: 'after-eating',
        title: 'Dua after Eating',
        description: 'Supplication to be recited after finishing a meal.',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
        transliteration: 'Alhamdu lillahil-ladhi at\'amana wasaqana waja\'alana muslimin.',
        translation: 'All praise is for Allah who fed us and gave us drink, and made us Muslims.',
        explanation: 'Khana khane ke baad Allah ka shukr ada karna ek ahem sunnat hai jo hamari aajzi aur ehsan-mandi ko zahir karti hai. Is dua mein hum teen badi nematon ka shukr ada karte hain: khana, paani, aur sabse badhkar, Islam ki ne\'mat. Yeh hamein ehsaas dilata hai ke jismaani ghiza ke saath-saath roohani hidayat bhi Allah ki taraf se sabse bada tohfa hai.'
    },
    {
        slug: 'before-sleeping',
        title: 'Dua before Sleeping',
        description: 'Supplication to be recited before going to sleep.',
        arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
        transliteration: 'Bismika Allahumma amutu wa ahya.',
        translation: 'In Your name O Allah, I die and I live.',
        explanation: 'Sone se pehle yeh dua padhna sunnat hai. Ismein hum apne aap ko poori tarah se Allah ke supurd karte hain. Neend ko ek qism ki \'choti maut\' kaha gaya hai. Is dua ke zariye hum yeh iqraar karte hain ke hamari zindagi aur maut, yahan tak ke hamari neend aur bedari bhi, sirf Allah ke naam aur Uske hukm se hi hai. Yeh hamein sone se pehle Allah ki yaad dilata hai.'
    },
    {
        slug: 'waking-up',
        title: 'Dua for Waking Up',
        description: 'Supplication to be recited upon waking up from sleep.',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
        transliteration: 'Alhamdu lillahil-ladhi ahyana ba\'da ma amatana wa ilayhin-nushur.',
        translation: 'All praise is for Allah who gave us life after having taken it from us and unto Him is the resurrection.',
        explanation: 'Yeh dua hum so kar uthne ke foran baad padhte hain. Ismein hum Allah ka shukr ada karte hain ke Usne hamein neend, jo ek qism ki maut hai, ke baad dobara zindagi aur ek naye din ki mohlat di. Is dua ka aakhri hissa, "wa ilayhin-nushur" (aur Usi ki taraf lautna hai), hamein har subah Qayamat ke din dobara uthaye jaane ki yaad dilata hai.'
    },
    {
        slug: 'entering-home',
        title: 'Dua for Entering the Home',
        description: 'Supplication to be recited upon entering the house.',
        arabic: 'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا',
        transliteration: 'Bismillahi walajna, wa bismillahi kharajna, wa \'ala-Llahi rabbina tawakkalna.',
        translation: 'In the name of Allah we enter, and in the name of Allah we leave, and upon Allah our Lord we depend.',
        explanation: 'Ghar mein dakhil hote waqt yeh dua padhne se ghar mein barkat aati hai. Prophet Muhammad (ﷺ) ne farmaya ke jab koi shakhs Allah ka naam le kar ghar mein dakhil hota hai, toh Shaitan kehta hai, "Is ghar mein tumhare liye na raat guzarne ki jagah hai aur na khana." Yeh dua Allah par hamare mukammal bharose ka izhar hai.'
    },
    {
        slug: 'leaving-home',
        title: 'Dua for Leaving the Home',
        description: 'Supplication to be recited when leaving the house.',
        arabic: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
        transliteration: 'Bismillahi, tawakkaltu \'ala-Llahi, wa la hawla wa la quwwata illa billah.',
        translation: 'In the name of Allah, I trust in Allah; there is no might and no power but in Allah.',
        explanation: 'Ghar se nikalte waqt yeh dua padhne ki badi fazeelat hai. Hadith mein aata hai ke jo shakhs yeh dua padhe, usse kaha jaata hai: "Tumhein hidayat di gayi, tumhari kifayat ki gayi, aur tumhein bachaya gaya." Shaitan usse door ho jaata hai. Yeh is baat ka iqraar hai ke hum har kaam mein Allah ki madad ke mohtaj hain.'
    },
    {
        slug: 'entering-mosque',
        title: 'Dua for Entering the Mosque',
        description: 'Supplication for when entering the house of Allah.',
        arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
        transliteration: 'Allahumma-ftah li abwaba rahmatik.',
        translation: 'O Allah, open for me the doors of Your mercy.',
        explanation: 'Masjid mein hamesha dahine (right) pair se dakhil hona aur yeh dua padhna sunnat hai. Masjid Allah ki rehmat aur barkat ke nazool ki jagah hai. Is dua ke zariye hum Allah se darkhwast karte hain ke woh hamare liye apni khaas rehmat ke darwaze khol de, jisse hamein ibadat mein khushu aur sukoon naseeb ho.'
    },
    {
        slug: 'leaving-mosque',
        title: 'Dua for Leaving the Mosque',
        description: 'Supplication for when leaving the house of Allah.',
        arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
        transliteration: 'Allahumma inni as\'aluka min fadlik.',
        translation: 'O Allah, I ask You from Your bounty.',
        explanation: 'Masjid se nikalte waqt baayein (left) pair se nikalna aur yeh dua padhna sunnat hai. Ab jab hum ibadat se farigh hokar duniyawi zaruriyaat aur halal rizq ki talash mein ja rahe hain, hum Allah se Uska fazl aur Uski ata talab karte hain. Yeh is baat ka ehsaas hai ke deen aur duniya, dono ki bhalai Allah hi ke ikhtiyar mein hai.'
    },
    {
        slug: 'after-wudu',
        title: 'Dua after Wudu',
        description: 'Supplication to be recited after performing ablution.',
        arabic: 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ. اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ',
        transliteration: 'Ash-hadu an la ilaha illal-lahu wahdahu la sharika lah, wa ash-hadu anna Muhammadan \'abduhu wa Rasuluh. Allahummaj-\'alni minat-tawwabina waj-\'alni minal-mutatahhirin.',
        translation: 'I bear witness that there is no god but Allah alone, with no partner, and I bear witness that Muhammad is His servant and His Messenger. O Allah, make me among those who constantly repent and make me among those who purify themselves.',
        explanation: 'Wudu jismaani paaki hai. Uske baad yeh dua padhna roohani paaki ka zariya hai. Iski fazeelat Hadith mein aayi hai ke jo shakhs yeh dua padhe, uske liye Jannat ke aathon darwaze khol diye jaate hain. Ismein Tawheed aur Risalat ki gawahi ke baad Allah se "Tawwabeen" (bahut tauba karne wale) aur "Mutatahhireen" (bahut paak rehne wale) mein shamil hone ki dua hai, jinki tareef Allah ne Quran mein ki hai.'
    },
    {
        slug: 'for-knowledge',
        title: 'Dua for Knowledge',
        description: 'A Quranic prayer for an increase in knowledge.',
        arabic: 'رَّبِّ زِدْنِي عِلْمًا',
        transliteration: 'Rabbi zidni \'ilma.',
        translation: 'My Lord, increase me in knowledge.',
        explanation: 'Yeh ek mukhtasar lekin behad jaame Quranic dua hai (Surah Taha: 114). Ismein Prophet Muhammad (ﷺ) ko hukm diya gaya ke woh yeh dua karein. Yeh hamein sikhati hai ke ilm ek aisi cheez hai jiski talab hamesha rehni chahiye. Isse murad sirf duniyawi ilm nahi, balki har woh ilm hai jo insaan ko Allah ke qareeb kare aur use duniya aur aakhirat mein faida de, khaas taur par deen ka ilm.'
    },
    {
        slug: 'protection-from-dajjal',
        title: 'Dua for Protection from Dajjal',
        description: 'Recited in prayer for refuge from the great trial.',
        arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ',
        transliteration: 'Allahumma inni a\'udhu bika min \'adhabi jahannam, wa min \'adhabil-qabr, wa min fitnatil-mahya wal-mamat, wa min sharri fitnatil-masihid-dajjal.',
        translation: 'O Allah, I seek refuge in You from the punishment of Hell, from the punishment of the grave, from the trials of life and death, and from the evil of the trial of the Antichrist (Dajjal).',
        explanation: 'Yeh ek bahut ahem dua hai jo Prophet (ﷺ) aksar apni namaz mein aakhri Tashahhud ke baad, salam pherne se pehle padhte the. Ismein chaar sabse badi aur khatarnaak cheezon se panah maangi gayi hai: Jahannam ka azaab, qabr ka azaab, zindagi aur maut ke fitne, aur Maseeh-e-Dajjal ke fitne ka shar. Dajjal ka fitna qayamat ki sabse badi nishaniyon mein se ek hoga, isliye usse khaas taur par panah maangi gayi hai.'
    },
    {
        slug: 'anxiety-sorrow',
        title: 'Dua for Anxiety and Sorrow',
        description: 'A powerful supplication for relief from worries and grief.',
        arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ',
        transliteration: 'Allahumma inni a\'udhu bika minal-hammi wal-hazan, wal-\'ajzi wal-kasal, wal-bukhli wal-jubn, wa dala\'id-dayni wa ghalabatir-rijal.',
        translation: 'O Allah, I seek refuge in You from anxiety and sorrow, weakness and laziness, miserliness and cowardice, the burden of debt and being overpowered by men.',
        explanation: 'Yeh ek jaame dua hai jo Prophet (ﷺ) ne pareshani, gham, aur deegar nafsiyati aur maali mushkilat se hifazat ke liye sikhayi. Ismein aath (8) cheezon se panah maangi gayi hai: "Hamm" (mustaqbil ka khauf), "Hazan" (maazi ka gham), "Ajz" (kamzori), "Kasal" (susti), "Bukhl" (kanjoosi), "Jubn" (buz-dili), "Dala-id-dayn" (qarz ka bojh), aur "Ghalabatir-rijal" (logon ka ghalba).'
    },
    {
        slug: 'for-parents',
        title: 'Dua for Parents',
        description: 'The Quranic prayer for seeking mercy for one\'s parents.',
        arabic: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
        transliteration: 'Rabbirhamhuma kama rabbayani sagheera.',
        translation: 'My Lord, have mercy upon them as they brought me up [when I was] small.',
        explanation: 'Yeh Quranic dua (Surah Al-Isra: 24) hamein apne walidain ke liye rehmat ki dua karna sikhati hai. Yeh is baat ka ehsaas dilati hai ke jis tarah unhone hamare bachpan mein hamari parwarish mein be-panah mushaqqat aur shafqat ka muzahira kiya, ab hamara farz hai ke hum unke liye Allah se waisi hi reham-dili aur maghfirat ki darkhwast karein, khaas taur par jab woh budhape ko pahunche.'
    },
    {
        slug: 'sayyid-ul-istighfar',
        title: 'Sayyid-ul-Istighfar',
        description: 'The master supplication for forgiveness.',
        arabic: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
        transliteration: 'Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana \'abduka, wa ana \'ala \'ahdika wa wa\'dika mastata\'tu, a\'udhu bika min sharri ma sana\'tu, abu\'u laka bini\'matika \'alayya, wa abu\'u bidhanbi faghfirli fa\'innahu la yaghfirudh-dhunuba illa Anta.',
        translation: 'O Allah, You are my Lord, there is no god but You. You created me and I am Your servant, and I am abiding by Your covenant and promise as much as I can. I seek refuge in You from the evil of what I have committed. I acknowledge Your favor upon me and I acknowledge my sin, so forgive me, for verily none can forgive sins except You.',
        explanation: 'Is dua ko Prophet (ﷺ) ne "Istighfar ka Sardar" (The Master of Supplications for Forgiveness) qarar diya hai. Unhone farmaya ke jo shakhs is par mukammal yaqeen ke saath subah mein ise padhe aur shaam se pehle mar jaaye, woh Jannati hai. Aur jo shaam mein padhe aur subah se pehle mar jaaye, woh bhi Jannati hai. Ismein Allah ki wahdaniyat, apni bandagi ka iqraar, Uski nematon ka eteraaf, aur apne gunahon ka iqraar karke mukammal aajzi ke saath maafi maangi gayi hai.'
    },
    {
        slug: 'when-raining',
        title: 'Dua When it Rains',
        description: 'A supplication to ask for beneficial rain.',
        arabic: 'اللَّهُمَّ صَيِّباً نَافِعاً',
        transliteration: 'Allahumma sayyiban nafi\'a.',
        translation: 'O Allah, may it be a beneficial rain.',
        explanation: 'Barish Allah ki ek azeem ne\'mat hai, lekin kabhi-kabhi yeh nuqsan-deh bhi ho sakti hai. Yeh dua hamein sikhati hai ke hum Allah se aisi barish ki darkhwast karein jo faida-mand ho, na ke tabahi aur nuqsan ka sabab bane (jaise sailaab). Dua ka waqt qubooliyat ka waqt hota hai, isliye barish ke dauran dua karna mustahab hai.'
    },
    {
        slug: 'visiting-sick',
        title: 'Dua When Visiting the Sick',
        description: 'A prayer for the healing of someone who is ill.',
        arabic: 'لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ',
        transliteration: 'La ba\'sa, tahoorun in sha\' Allah.',
        translation: 'Do not worry, it is a purification, if Allah wills.',
        explanation: 'Kisi beemar ki ayadat karte waqt yeh dua kehna sunnat hai. Ismein beemar ko tasalli di jaati hai ke "koi harj nahi" aur yeh ummeed dilayi jaati hai ke yeh beemari uske liye gunahon se paaki (tahoor) ka zariya ban sakti hai. Yeh beemar ko sabr aur Allah ki taraf se ajar ki ummeed dilati hai.'
    },
    {
        slug: 'breaking-fast',
        title: 'Dua for Breaking the Fast',
        description: 'The supplication recited at the time of Iftar.',
        arabic: 'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',
        transliteration: 'Dhahabaz-zama\'u wabtallatil-\'urooqu, wa thabatal-ajru in sha\' Allah.',
        translation: 'The thirst is gone, the veins are moistened, and the reward is confirmed, if Allah wills.',
        explanation: 'Yeh dua roza kholne ke baad padhi jaati hai. Yeh ek khoobsurat dua hai jismein rozedaar din bhar ki mehnat ke baad jismani rahat (pyaas ka khatam hona, ragon ka tar hona) ka zikr karta hai aur phir Allah se is ibadat ke qubool hone aur iska ajar sabit hone ki ummeed karta hai. Iftar ka waqt dua ki qubooliyat ka khaas waqt hai.'
    },
    {
        slug: 'sneezing',
        title: 'Dua for Sneezing',
        description: 'What to say after sneezing and how to respond.',
        arabic: 'الحمد لله (Alhamdulillah) / يرحمك الله (Yarhamuk-Allah)',
        transliteration: 'After sneezing: "Alhamdulillah". The one who hears it responds: "Yarhamuk-Allah". The sneezer then says: "Yahdikumullahu wa yuslihu balakum".',
        translation: 'After sneezing: "All praise is for Allah". The one who hears it responds: "May Allah have mercy on you". The sneezer then says: "May Allah guide you and rectify your condition".',
        explanation: 'Chheenk aane par "Alhamdulillah" kehna Allah ka shukr hai, kyunki chheenk aana sehat ki alamat hai aur jism se takleef-deh cheez ko bahar nikalti hai. Sunne wale ka "Yarhamuk-Allah" (Allah tum par reham kare) kehna uske liye rehmat ki dua hai. Phir chheenkne wale ka jawab mein "Yahdikumullah..." (Allah tumhein hidayat de) kehna uske liye hidayat aur uske halaat ki behtari ki dua hai. Yeh Islami muaashrat aur bhai-chare ka ek khoobsurat hissa hai.'
    },
    {
        slug: 'entering-toilet',
        title: 'Dua for Entering the Toilet',
        description: 'Supplication to be recited before entering the toilet.',
        arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',
        transliteration: 'Allahumma inni a\'udhu bika minal-khubuthi wal-khaba\'ith.',
        translation: 'O Allah, I seek refuge in You from the male and female evil spirits.',
        explanation: 'Baitul khala (toilet) gandi aur na-paak jagah hoti hai aur aisi jagahon par shayateen aur jinnat ka basera ho sakta hai. Isliye, dakhil hone se pehle is dua ke zariye hum Allah ki panah talab karte hain mard (khubuth) aur aurat (khaba\'ith), dono qism ke shayateen ke shar se, taake hum unke waswason aur nuqsan se mehfooz rahein.'
    },
    {
        slug: 'leaving-toilet',
        title: 'Dua for Leaving the Toilet',
        description: 'Supplication to be recited after leaving the toilet.',
        arabic: 'غُفْرَانَكَ',
        transliteration: 'Ghufranaka.',
        translation: 'I seek Your forgiveness.',
        explanation: 'Baitul khala se nikalne ke baad yeh choti si dua padhna Allah ki maghfirat talab karne ka ek zariya hai. Iski ek hikmat yeh bhi bayan ki jaati hai ke hum Allah ka shukr ada karte hain ke usne hamare jism se takleef-deh cheezon ko nikaal diya aur aafiyat ata farmayi, aur us dauran jo hum Allah ke zikr se ghafil rahe, us par maghfirat talab karte hain.'
    },
    {
        slug: 'wearing-garment',
        title: 'Dua for Wearing a Garment',
        description: 'Supplication for wearing a new piece of clothing.',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا (الثَّوْبَ) وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
        transliteration: 'Alhamdu lillahil-ladhi kasani hadha (ath-thawb) wa razaqanihi min ghayri hawlin minni wa la quwwah.',
        translation: 'Praise is to Allah who has clothed me with this (garment) and provided it for me, without any power or might on my part.',
        explanation: 'Naya kapda pehente waqt yeh dua padhna Allah ka shukr ada karne ka ek tareeqa hai. Hum is baat ka iqraar karte hain ke yeh libaas, jo hamare jism ko dhanpta aur hamein zeenat bakhshta hai, yeh Allah ne hamein ata kiya hai, hamari apni taaqat ya koshish se nahi. Hadith mein is dua ko padhne wale ke pichle gunahon ki maafi ki khushkhabri hai.'
    },
    {
        slug: 'looking-in-mirror',
        title: 'Dua for Looking in the Mirror',
        description: 'Supplication to recite when looking at one\'s reflection.',
        arabic: 'اللَّهُمَّ كَمَا حَسَّنْتَ خَلْقِي فَحَسِّنْ خُلُقِي',
        transliteration: 'Allahumma kama hassanta khalqi fahassin khuluqi.',
        translation: 'O Allah, just as You have made my external form beautiful, make my character beautiful as well.',
        explanation: 'Aaina dekhte waqt yeh dua humein sirf zahiri khubsurti par ghaur karne se rok kar baatini (internal) khubsurti, yaani achhe akhlaq ki taraf tawajjoh dilati hai. Hum Allah se dua karte hain ke jaise Usne hamari surat ko behtareen banaya hai, waise hi hamari seerat aur hamare akhlaq ko bhi umda aur khoobsurat bana de.'
    },
    {
        slug: 'traveling',
        title: 'Dua for Traveling',
        description: 'Supplication for starting a journey.',
        arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
        transliteration: 'Subhanal-ladhi sakhkhara lana hadha, wa ma kunna lahu muqrinin, wa inna ila Rabbina lamunqalibun.',
        translation: 'Glory to Him who has subjected this to us, and we could never have it by our own efforts. And unto our Lord, we are indeed returning.',
        explanation: 'Safar shuru karte waqt yeh dua padhna Quran se saabit hai (Surah Az-Zukhruf: 13-14). Hum is dua mein Allah ki paaki bayan karte hain jisne hamare liye sawari (jaise gaadi, jahaz) ko qaabu mein kar diya, jo hum apni taaqat se nahi kar sakte the. Yeh dua hamein safar ke dauran Allah ki ne\'mat ka ehsaas dilati hai aur yeh bhi yaad dilati hai ke hamara aakhri aur haqeeqi safar hamare Rab ki taraf hi hai.'
    }
];

    