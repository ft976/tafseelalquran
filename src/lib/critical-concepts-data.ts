
export type Concept = {
    slug: string;
    title: string;
    description: string;
    points: {
        title: string;
        content: string;
    }[];
};

export const concepts: Concept[] = [
    {
        slug: 'tawheed',
        title: 'Tawheed (توحيد)',
        description: 'The Oneness of God: The foundation of Islam.',
        points: [
            {
                title: 'What is Tawheed?',
                content: "Tawheed Islam ka sabse buniyadi aur ahem aqeeda hai. Iska lafzi matlab hai 'ek karna'. Islami istilah mein, iska matlab hai is baat par mukammal yaqeen rakhna ke Allah Ta'ala apni zaat, sifaat (attributes), aur tamam ibadaton ke huqooq mein ek, akela, aur be-misaal hai. Uska koi shareek nahi."
            },
            {
                title: 'The Three Categories of Tawheed',
                content: "Ulama ne Quran aur Sunnat ki roshni mein Tawheed ko samajhne ke liye teen qismon mein taqseem kiya hai:\n1. **Tawheed-ar-Rububiyyah (Lordship):** Yeh aqeeda ke Allah hi is kainat ka akela banane wala, paalne wala, aur chalane wala hai.\n2. **Tawheed-al-Uluhiyyah (Worship):** Yeh aqeeda ke har qism ki ibadat (jaise dua, namaz, qurbani) sirf aur sirf Allah ke liye hi honi chahiye. Yahi Islam ka asal paigham hai.\n3. **Tawheed-al-Asma-was-Sifaat (Names and Attributes):** Yeh aqeeda ke Allah ke jo naam aur sifaat Quran aur Hadees mein aaye hain, un par baghair kisi tahrif (distortion), ta'teel (denial), takyeef (questioning 'how'), ya tamtheel (resembling creation) ke imaan laya jaaye."
            },
            {
                title: 'The Opposite of Tawheed',
                content: "Tawheed ki zidd (opposite) Shirk hai. Shirk ka matlab hai Allah ke saath kisi ko bhi shareek karna, chahe uski zaat mein, sifaat mein, ya ibadat mein. Islam mein Shirk sabse bada gunah hai jise Allah kabhi maaf nahi karega agar insaan us par tauba kiye baghair mar jaaye."
            }
        ]
    },
    {
        slug: 'shirk',
        title: 'Shirk (شرک)',
        description: 'The Gravest Sin: Associating partners with Allah.',
        points: [
            {
                title: 'What is Shirk?',
                content: "Shirk, Islam mein sabse bada gunah hai. Iska matlab hai Allah Ta'ala ki zaat (being), sifaat (attributes), ya huqooq (rights) mein kisi aur ko shareek karna. Yeh Tawheed (Allah ke ek hone) ki bilkul zidd hai."
            },
            {
                title: 'Types of Shirk',
                content: "1. **Shirk-al-Akbar (Bada Shirk):** Yeh insaan ko Islam ke daire se nikaal deta hai. Jaise, Allah ke siwa kisi aur ki ibadat karna (buth, insaan, ya kisi aur cheez ki), ya yeh maanna ke koi aur bhi kainat chala sakta hai.\n2. **Shirk-al-Asghar (Chota Shirk):** Yeh insaan ko Islam se nahi nikaalta, lekin uske imaan ko kamzor karta hai. Jaise, dikhawe (riya) ke liye ibadat karna, ya Allah ke siwa kisi aur ki qasam khana."
            },
            {
                title: 'Punishment and Repentance',
                content: "Allah ne Quran mein wazeh kiya hai ke woh har gunah maaf kar sakta hai, lekin Shirk ko kabhi maaf nahi karega, agar insaan us par tauba kiye baghair mar jaye (Surah An-Nisa: 48). Iski saza hamesha ki Jahannam hai.\n\n**Tauba (Repentance):** Allah ki rehmat se mayoos nahi hona chahiye. Agar kisi se shirk ho jaaye, aur woh zindagi mein hi sacche dil se tauba kar le, toh Allah maaf karne wala hai. Tauba ke liye zaroori hai:\n1. Is gunah ko foran chhod de.\n2. Apne kiye par sharminda ho.\n3. Aainda kabhi na karne ka pukhta ahad kare.\n4. Sirf ek Allah ki taraf rujoo kare."
            }
        ]
    },
    {
        slug: 'sunnah',
        title: 'Sunnah (سنة)',
        description: 'The Way of the Prophet Muhammad (ﷺ).',
        points: [
            {
                title: 'What is Sunnah?',
                content: "Sunnah ka lafzi matlab 'raasta' ya 'tareeqa' hai. Islami istilah mein, Sunnah se murad Prophet Muhammad (ﷺ) ka tareeqa hai, jismein unke aqwaal (jo unhone kaha), af'aal (jo unhone kiya), aur taqreer (jo unhone doosron ko karte dekha aur khamosh reh kar ijazat di) shamil hain. Quran ke baad, Sunnah Islam ka doosra sabse ahem maakhaz (source) hai."
            },
            {
                title: 'The Importance of Sunnah',
                content: "Quran hamein buniyadi ehkaam deta hai, aur Sunnah un ehkaam par amal karne ka amali tareeqa batati hai. Maslan, Quran mein namaz ka hukm hai, lekin namaz kaise padhni hai, yeh hamein Sunnah se pata chalta hai. Allah ne Quran mein farmaya: **'Aur jo kuch Rasool tumhein de, use le lo, aur jis cheez se mana kare, usse ruk jao.'** (Surah Al-Hashr: 7). Isliye, Prophet ki ita'at (obedience) darasal Allah ki hi ita'at hai."
            },
            {
                title: 'How is the Sunnah preserved?',
                content: "Sunnah ko Hadees ke zariye mehfooz kiya gaya hai. Hadees woh riwayat (narrations) hain jinmein Prophet (ﷺ) ke aqwaal, af'aal, aur taqreer ka zikr hai. Muhaddiseen (Hadees ke scholars) ne riwayat karne walon ki silsila (chain of narrators) ko parakhne ka ek sakht science (Ilm al-Jarh wa-Ta'deel) banaya taake sahih (authentic) aur za'eef (weak) Hadees mein farq kiya ja sake."
            }
        ]
    },
    {
        slug: 'jihad',
        title: 'Jihad (جہاد)',
        description: 'The True Meaning of "Struggle" in Islam.',
        points: [
            {
                title: 'What is Jihad?',
                content: "Jihad ka lafzi matlab 'jaddo-jehad' ya 'koshish' karna hai. Islam mein iska matlab sirf jung ya qital nahi hai, balki yeh ek bahut wasee (broad) concept hai. Iska buniyadi maqsad Allah ki raza ke liye aur deen ko sar-buland karne ke liye har qism ki koshish karna hai."
            },
            {
                title: 'Types of Jihad',
                content: "1. **Jihad bin-Nafs (Struggle against the self):** Yeh sabse bada Jihad hai. Iska matlab hai apne nafs (desires), buri khwahishat, aur Shaitan ke waswason ke khilaf jaddo-jehad karna.\n2. **Jihad bil-Lisan (Struggle by the tongue):** Haq baat kehna, logon ko neki ki dawat dena aur burai se rokna.\n3. **Jihad bil-Yad (Struggle by the hand):** Apne hath se burai ko rokna, jaise maashre mein insaaf qayam karna.\n4. **Jihad bis-Saif (Struggle by the sword):** Yeh qital ya jung ki ijazat sirf aur sirf difa'a (defense) mein hai, jab Musalmanon par zulm ho raha ho aur deen khatre mein ho. Iske liye bhi sakht Islami qawaneen hain, jaise auraton, bachchon, aur begunahon ko nuqsan na pahunchana."
            },
            {
                title: 'Misconceptions',
                content: "Aaj kal Jihad ko galat taur par 'terrorism' se jod diya jaata hai. Jabki Islam kisi bhi qism ki dehshatgardi aur begunahon ke qatl ki sakhti se mukhalifat karta hai. Sahi Jihad hamesha Allah ke qawaneen ke andar rehte hue hi kiya ja sakta hai."
            }
        ]
    },
    {
        slug: 'riba',
        title: 'Riba (ربا)',
        description: 'The prohibition of Usury/Interest.',
        points: [
            {
                title: 'What is Riba?',
                content: "Riba ka lafzi matlab 'zyadati' ya 'badhotri' hai. Islami istilah mein, isse murad qarz (loan) par liya jaane wala sood (interest) hai. Maslan, kisi ko 100 rupaye qarz dekar wapsi mein 110 rupaye talab karna, yeh 10 rupaye Riba hain."
            },
            {
                title: 'Why is it Haram?',
                content: "Islam Riba ko sakhti se haram qarar deta hai kyunki yeh ek ghair-insafi (unjust) nizam hai. Ismein ameer shakhs ghareeb ki majboori se faida uthata hai aur baghair mehnat ke apni daulat badhata hai. Yeh maashre mein daulat ki gardish ko rok kar use chand haathon mein jama kar deta hai. Quran ne Riba ko 'Allah aur Uske Rasool se jung' qarar diya hai (Surah Al-Baqarah: 279)."
            },
            {
                title: 'The Alternative',
                content: "Islam Riba ke muqable mein tijarat (trade) aur partnership (shirakat) ki hosla-afzai karta hai, jismein nafa aur nuqsan dono mein shirakat hoti hai. Islam ek aisa maashi nizam chahta hai jo adl, hamdardi, aur bhai-chare par mabni ho, na ke istahsaal (exploitation) par."
            }
        ]
    },
    {
        slug: 'bidah',
        title: 'Bid\'ah (بدعة)',
        description: 'Understanding Religious Innovation.',
        points: [
            {
                title: 'What is Bid\'ah?',
                content: "Bid'ah ka lafzi matlab hai 'nai cheez ijaad karna'. Deen ke maamle mein, Bid'ah se murad har woh naya aqeeda ya amal hai jise sawab ya deen ka hissa samajh kar kiya jaaye, jabki uska koi saboot na Quran se milta ho aur na hi Prophet Muhammad (ﷺ) ki Sunnat se."
            },
            {
                title: 'Types of Innovation',
                content: "1. **Dunyawi Cheezein (Worldly Matters):** Technology, science, aur rozmarra zindagi ki nayi ijaadat Bid'ah nahi hain. Jaise car, computer, ya microphone ka istemal jaiz hai.\n2. **Deeni Cheezein (Religious Matters):** Bid'ah sirf deen mein hoti hai. Prophet Muhammad (ﷺ) ne farmaya: 'Jisne hamare is deen mein koi aisi cheez ijaad ki jo ismein se nahi hai, toh woh radd (rejected) hai.' (Bukhari, Muslim)"
            },
            {
                title: 'Why is it dangerous?',
                content: "Deen mein nayi cheezein ijaad karna is baat ka daawa karne ke barabar hai ke deen mukammal nahi tha aur hum use mukammal kar rahe hain. Jabki Allah ne farmaya hai: 'Aaj maine tumhare liye tumhara deen mukammal kar diya.' (Surah Al-Ma'idah: 5). Bid'ah Sunnat ko mitati hai aur deen ki asal shakl ko badal deti hai."
            }
        ]
    },
    {
        slug: 'qadr',
        title: 'Qadr (قدر)',
        description: 'Understanding Divine Decree and free will.',
        points: [
            {
                title: 'What is Qadr?',
                content: "Qadr, ya Taqdeer, Islam ke 6 buniyadi imaanon mein se ek hai. Iska matlab hai is baat par yaqeen rakhna ke duniya mein jo kuch bhi hota hai, accha ya bura, woh Allah ke ilm, marzi, aur faisle ke tehat hota hai. Allah ne har cheez ko paida karne se pehle hi 'Loh-e-Mehfooz' (The Preserved Tablet) mein likh diya tha."
            },
            {
                title: 'Free Will vs. Predestination',
                content: "Yeh ek bahut nazuk masla hai. Islam sikhata hai ke insaan majboor-e-mehfil (robot) nahi hai. Allah ne hamein irada aur ikhtiyar (free will) diya hai ke hum neki ya badi ka raasta chunein. Hum apne amaal ke liye khud zimmedaar hain. Allah ka ilm har cheez par haawi hai, isliye woh pehle se jaanta hai ke hum apne ikhtiyar se kya karenge, lekin Uska ilm hamein majboor nahi karta."
            },
            {
                title: 'How to understand it?',
                content: "Imaan bil-Qadr ka faida yeh hai ke museebat mein insaan sabr karta hai aur Allah par bharosa rakhta hai, yeh sochte hue ke ismein koi hikmat hogi. Aur kamyabi milne par takabbur nahi karta, balki Allah ka shukr ada karta hai. Hamein apni poori koshish karni chahiye aur nateeja Allah par chhod dena chahiye."
            }
        ]
    },
    {
        slug: 'isra-and-miraj',
        title: 'Isra and Mi\'raj (الإسراء والمعراج)',
        description: 'The miraculous Night Journey and Ascension.',
        points: [
            {
                title: 'What is Isra and Mi\'raj?',
                content: "Isra aur Mi'raj Islam ki tareekh ka ek azeem mo'jiza (miracle) hai. Yeh do hisson par mushtamil hai:\n1. **Isra (Raat ka Safar):** Ismein Prophet Muhammad (ﷺ) raat ke ek chote se hisse mein Jibra'eel (AS) ke saath Makkah (Masjid al-Haram) se Jerusalem (Masjid al-Aqsa) tak safar kiya.\n2. **Mi'raj (Aasman ka Safar):** Masjid al-Aqsa se, Aap (ﷺ) aasmano ki taraf buland hue, jahan unhone mukhtalif aasmano par pichle Ambiya (Prophets) se mulaqat ki aur aakhir mein Allah Ta'ala ke huzoor pesh hue."
            },
            {
                title: 'Significance and Key Events',
                content: "**Masjid al-Aqsa mein Imamat:** Jerusalem mein, Prophet Muhammad (ﷺ) ne tamam pichle Ambiya ki namaz mein imamat ki. Yeh is baat ka ailaan tha ke unki Nabuwwat pichle tamam deenon ko mukammal karne wali hai.\n**Panch Namazon ka Tohfa:** Mi'raj ke dauran hi Musalmanon par paanch waqt ki namaz farz ki gayi. Shuru mein yeh 50 theen, lekin Prophet Musa (AS) ke mashware par, Prophet Muhammad (ﷺ) ne Allah se baar baar kami ki darkhwast ki, yahan tak ke woh paanch reh gayin, lekin sawab mein 50 ke barabar.\n**Jannat aur Jahannam ka Mushahida:** Is safar ke dauran, Aap (ﷺ) ko Jannat ki nematon aur Jahannam ke azaab ke kuch manazir bhi dikhaye gaye."
            },
            {
                title: 'The Test of Faith',
                content: "Jab Aap (ﷺ) ne subah is waqiye ke baare mein logon ko bataya, toh Makkah ke mushrikon ne iska mazaq udaya. Lekin Hazrat Abu Bakr (RA) ne foran iski tasdeeq ki, jiske baad unhein 'As-Siddiq' (Sabse Saccha Tasdeeq Karne Wala) ka laqab mila. Yeh waqia imaan walon ke liye ek imtehan tha ke woh baghair dekhe apne Nabi ki baat par kitna yaqeen rakhte hain."
            }
        ]
    },
    {
        slug: 'al-ghaib',
        title: 'Al-Ghaib (الغيب)',
        description: 'The Unseen and its role in faith.',
        points: [
            {
                title: 'What is Al-Ghaib?',
                content: "Al-Ghaib, ya 'The Unseen', Islam mein un tamam haqeeqaton ko kehte hain jo hamari paanch hisson (five senses) ki pahunch se bahar hain. Iska ilm sirf Allah ke paas hai. Quran ki shuruaat mein hi muttaqeen (parhezgar logon) ki sifat yeh batayi gayi hai ke woh 'ghaib par imaan laate hain' (Surah Al-Baqarah: 3)."
            },
            {
                title: 'Categories of the Unseen',
                content: "1. **Al-Ghaib al-Mutlaq (The Absolute Unseen):** Yeh woh Ghaib hai jiska ilm sirf aur sirf Allah ko hai. Jaise, Qayamat kab aayegi, ya maa ke pet mein kya hai (uski mukammal tafseelat). Koi insaan, farishta, ya nabi iska ilm nahi rakhta.\n2. **Al-Ghaib an-Nisbi (The Relative Unseen):** Yeh woh cheezein hain jo ek shakhs se posheeda hain lekin doosre ko maloom ho sakti hain. Maslan, ek kamre mein kya ho raha hai, yeh bahar wale ke liye ghaib hai, lekin andar wale ke liye nahi. Allah apne nabiyon ko is qism ke ghaib mein se kuch baatein wahi (revelation) ke zariye bata deta tha, jaise pichli qaumon ke waqiat ya aane wale waqiat ki peshangoi."
            },
            {
                title: 'Why is Belief in the Unseen Important?',
                content: "Ghaib par imaan lana hi imaan ki asal buniyad hai. Yeh Allah ki qudrat aur uske be-panah ilm par hamare bharose ko zahir karta hai. Agar hum sirf unhi cheezon par yaqeen karein jinhein hum dekh sakte hain, toh phir imaan ka imtehan hi kya hua? Jannat, Jahannam, farishte, jinnat, aur taqdeer, yeh sab ghaib ki baatein hain jin par imaan lana ek Musalman ke liye laazim hai."
            }
        ]
    },
    {
        slug: 'ar-ruh',
        title: 'Ar-Ruh (الروح)',
        description: 'The Soul and its mystery.',
        points: [
            {
                title: 'What is the Ruh?',
                content: "Ar-Ruh, yaani 'The Soul', woh cheez hai jo jism ko zindagi deti hai. Yeh Allah ka ek hukm hai aur iski haqeeqat insani samajh se bahar hai. Jab Ruh jism mein hoti hai, toh insaan zinda hota hai. Jab woh nikal jaati hai, toh insaan mar jaata hai."
            },
            {
                title: 'The Quran on the Soul',
                content: "Quran mein iski haqeeqat ke baare mein bahut kam bataya gaya hai, kyunki yeh insani aqal se pare hai. Jab logon ne Prophet Muhammad (ﷺ) se Ruh ke baare mein pucha, toh Allah ne yeh ayat nazil farmayi: **'Aur woh aapse Ruh ke baare mein puchte hain. Keh dijiye, 'Ruh mere Rab ke hukm se hai, aur tumhein ilm mein se bahut thoda hi diya gaya hai.'** (Surah Al-Isra: 85). Isse maloom hua ke hamein iski tafseel mein nahi padna chahiye."
            },
            {
                title: 'The Journey of the Soul',
                content: "Islam ke mutabiq, Ruh jism se alag ek haqeeqat hai. Maut ke waqt, farishte ise jism se nikaal lete hain. Nek roohein 'Illiyyun' (buland maqam) mein jaati hain aur buri roohein 'Sijjin' (qaid khana) mein. Qabr mein, Ruh ka jism se ek khaas ta'alluq dobara qayam hota hai taake sawal-jawab ho sake. Qayamat ke din, tamam roohein apne naye jismon mein lautayi jayengi taake hisab-kitab ho."
            }
        ]
    },
    {
        slug: 'malaikah',
        title: 'Mala\'ikah (ملائكة)',
        description: 'The nature and role of Angels.',
        points: [
            {
                title: 'Who are the Mala\'ikah?',
                content: "Mala'ikah, yaani farishte, Allah ki noorani (made of light) makhlooq hain. Woh na mard hain na aurat. Unke paas apni koi marzi nahi hoti; woh sirf aur sirf Allah ke hukm ki ita'at karte hain. Un par imaan lana Islam ke buniyadi aqeedon (Pillars of Iman) mein se ek hai."
            },
            {
                title: 'Their Roles and Responsibilities',
                content: "Farishton ke alag-alag kaam hain:\n1. **Jibra'eel (Gabriel):** Nabiyon tak Allah ka paigham (wahi) pahunchana.\n2. **Mika'eel (Michael):** Barish aur rizq ke intezamat par muqarrar hain.\n3. **Israfeel:** Qayamat ke din soor (trumpet) phoonkenge.\n4. **'Azra'eel (Malak-ul-Maut):** Rooh qabz karne wale farishte.\n5. **Kiraman Katibin:** Har insaan ke saath do farishte jo uske nek aur bure amaal likhte hain.\n6. **Munkar & Nakeer:** Qabr mein sawal-jawab karne wale farishte.\nIske alawa, kuch farishte Jannat aur Jahannam par, kuch Allah ke Arsh ko uthaye hue, aur kuch hamesha Allah ki ibadat mein masroof rehte hain."
            },
            {
                title: 'Can we see them?',
                content: "Aam haalat mein insaan farishton ko nahi dekh sakte. Lekin, Allah ke hukm se, woh insani shakl ikhtiyar kar sakte hain. Jaise Jibra'eel (AS) aksar Prophet Muhammad (ﷺ) ke paas insani shakl mein aate the, ya jab woh Hazrat Maryam (AS) ke paas Hazrat Isa (AS) ki khushkhabri lekar aaye."
            }
        ]
    },
    {
        slug: 'jinn',
        title: 'Jinn (جن)',
        description: 'The unseen beings made of fire.',
        points: [
            {
                title: 'Who are the Jinn?',
                content: "Jinn Allah ki ek aisi makhlooq hain jinhein aag se paida kiya gaya hai. Woh insano ki tarah aqal aur marzi (free will) rakhte hain. Isliye, unhein bhi Allah ki ibadat ka hukm diya gaya hai. Woh hamari duniya mein hi rehte hain, lekin aam taur par hamein nazar nahi aate. Un par imaan lana zaroori hai kyunki unka zikr Quran aur Hadees mein wazahat se aaya hai."
            },
            {
                title: 'Types of Jinn',
                content: "Insaano ki tarah, Jinnat mein bhi nek (Musalman) aur bure (Kafir) hote hain. Kafir jinnat ko hi aam taur par 'Shaitan' kaha jaata hai. Inka sardar Iblees hai, jisne Adam (AS) ko sajda karne se inkar kiya tha.\nJinnat ki bhi naslein aur qabile hote hain, aur woh khate-peete aur shaadi-byah bhi karte hain."
            },
            {
                title: 'Their Abilities and Limitations',
                content: "**Abilities:** Woh bahut tezi se safar kar sakte hain aur insano ke muqable mein zyada taqat rakhte hain. Kuch jinnat insano par asar-andaaz ho kar unhein pareshan bhi kar sakte hain (jaise jadu ya waswason ke zariye).\n**Limitations:** Woh ghaib ka ilm nahi jaante. Aasman ki khabrein churane ki koshish karte hain toh un par shihab-e-saqib (toot te taare) phenke jaate hain. Woh Allah ke hukm ke bahar kuch nahi kar sakte. Quran ki tilawat aur Allah ka zikr unhein door bhagata hai."
            }
        ]
    },
    {
        slug: 'yawm-al-qiyamah',
        title: 'Yawm al-Qiyamah (يوم القيامة)',
        description: 'The Day of Resurrection and Judgment.',
        points: [
            {
                title: 'What is Yawm al-Qiyamah?',
                content: "Yawm al-Qiyamah, yaani Qayamat ka din, Islam ke buniyadi aqeedon mein se ek hai. Yeh woh din hai jab Allah Ta'ala tamam insano ko, shuru se lekar aakhir tak, unki qabron se dobara zinda karega. Is din har shakhs ke amaal ka hisab-kitab hoga."
            },
            {
                title: 'Key Events of the Day',
                content: "1. **As-Soor (The Trumpet):** Hazrat Israfeel (AS) do baar soor phoonkenge. Pehli baar mein sab kuch tabah ho jayega, aur doosri baar mein sab dobara zinda ho jayenge.\n2. **Al-Hashr (The Gathering):** Tamam insaan ek maidan-e-hashr mein jama kiye jayenge.\n3. **Al-Hisab (The Reckoning):** Har shakhs ka aamaal-nama (book of deeds) uske haath mein diya jayega. Nek logon ko dahine haath mein, aur buron ko baayein haath mein.\n4. **Al-Mizan (The Scale):** Amaal ko tola jayega. Jiski nekiyan bhaari hongi, woh kamyab hoga.\n5. **As-Sirat (The Bridge):** Ek pul jo Jahannam ke upar se guzrega. Har kisi ko ise paar karna hoga. Momin log tezi se guzar jayenge jabki gunahgar ismein gir jayenge."
            },
            {
                title: 'Its Purpose',
                content: "Is din ka maqsad mukammal insaaf qayam karna hai. Is duniya mein jin logon par zulm hua, unhein unka haq dilaya jayega. Har nek kaam ka ajar aur har bure kaam ki saza di jayegi. Yeh din Allah ki mutlaq badshahat aur uske adl ka zahoor hoga."
            }
        ]
    },
    {
        slug: 'jannah-jahannam',
        title: 'Jannah & Jahannam (جنة و جهنم)',
        description: 'The final abode: Paradise and Hell.',
        points: [
            {
                title: 'Jannah (Paradise)',
                content: "Jannah, yaani Jannat, imaan walon aur nek kaam karne walon ka hamesha ka thikana hai. Yeh ek aisi jagah hai jahan har qism ki ne'matein hongi. Quran ke mutabiq, wahan doodh aur shehad ki nehrein, khoobsurat mehalat, lazeez phal, aur har woh cheez hogi jiski insaan khwahish karega. Wahan na koi gham hoga, na beemari, na budhapa, aur na maut. Sabse badi ne'mat Allah Ta'ala ka deedar hoga."
            },
            {
                title: 'Jahannam (Hell)',
                content: "Jahannam, yaani Dozakh, kafiron, mushrikon, aur bade gunahgaron ki saza ki jagah hai. Quran isko ek aisi jagah batata hai jahan aag ka shadeed azaab hoga. Wahan unhein khane ke liye Zaqqum (ek kantedar, kadwa darakht) aur peene ke liye khaulta hua paani diya jayega. Wahan ki aag duniya ki aag se 70 guna zyada tez hogi. Kafir usmein hamesha rahenge."
            },
            {
                title: 'Are they eternal?',
                content: "Islam ke aqeede ke mutabiq, Jannah aur Jahannam, dono hamesha ke liye hain. Kafir log hamesha Jahannam mein rahenge. Haan, woh Musalman jo apne gunahon ki wajah se Jahannam mein jayenge, woh apni saza poori karne ke baad aakhirkaar Allah ki rehmat se nikaal kar Jannat mein dakhil kar diye jayenge."
            }
        ]
    }
];
