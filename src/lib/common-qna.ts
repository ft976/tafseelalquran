
type CommonQuestion = {
    keywords: string[];
    answer: string;
};

// This file stores predefined answers to common questions to provide instant responses
// and reduce calls to the AI model.
export const commonQuestions: CommonQuestion[] = [
    {
        keywords: ["what is islam", "define islam", "meaning of islam"],
        answer: `Islam is a monotheistic religion based on the teachings of the Prophet Muhammad (ﷺ). Its core belief is **Tawhid**, the absolute oneness of God (Allah).

The word 'Islam' means 'submission'—specifically, submission to the will of Allah. A person who follows Islam is called a Muslim.

The religion is guided by two primary sources:
1.  **The Quran:** Believed to be the literal word of Allah revealed to Prophet Muhammad.
2.  **The Sunnah:** The exemplary life, teachings, and practices of the Prophet Muhammad.

Islam is built upon Five Pillars: the declaration of faith (Shahada), prayer (Salah), charity (Zakat), fasting (Sawm), and pilgrimage (Hajj).`
    },
    {
        keywords: ["pillars of islam", "five pillars", "what are the pillars"],
        answer: `The Five Pillars of Islam are the fundamental practices that are obligatory for every Muslim. They are:

1.  **Shahada (The Declaration of Faith):** Testifying that "There is no god but Allah, and Muhammad is the Messenger of Allah." This is the foundation of one's faith.
2.  **Salah (Prayer):** Performing the five daily prayers at their prescribed times, facing the Kaaba in Mecca.
3.  **Zakat (Charity):** Paying an obligatory charity (typically 2.5% of one's surplus wealth) to help the poor and needy.
4.  **Sawm (Fasting):** Abstaining from food, drink, and other worldly desires from dawn until dusk during the month of Ramadan.
5.  **Hajj (Pilgrimage):** Making the pilgrimage to the holy city of Mecca once in a lifetime, if one is physically and financially able.`
    },
    {
        keywords: ["pillars of iman", "articles of faith", "what is iman", "six pillars"],
        answer: `The Six Pillars of Iman (Faith) are the core beliefs that a Muslim must hold in their heart. They are:

1.  **Belief in Allah:** Believing in the one and only God, His existence, His oneness (Tawhid), and His unique attributes.
2.  **Belief in His Angels (Mala'ikah):** Believing in the unseen beings created from light who carry out Allah's commands, such as Jibra'il (Gabriel).
3.  **Belief in His Books (Kutub):** Believing in all the divine scriptures revealed by Allah, including the Quran, the Gospel (Injeel), the Torah (Tawrat), and the Psalms (Zabur).
4.  **Belief in His Messengers (Rusul):** Believing in all the prophets and messengers sent by Allah, from Adam to Muhammad (peace be upon them all).
5.  **Belief in the Last Day (Yawm al-Qiyamah):** Believing in the Day of Judgment, when all humanity will be resurrected to be held accountable for their deeds.
6.  **Belief in Divine Decree (Qadr):** Believing that everything that happens, good or bad, is by the knowledge and will of Allah.`
    },
    {
        keywords: ["who is allah", "who is god"],
        answer: `In Islam, Allah is the one and only God—the Creator, Sustainer, and Lord of the entire universe.

- He is **One and Unique (Al-Ahad)**: He has no partners, no children, and no parents.
- He is **Eternal (Al-Hayy, Al-Qayyum)**: He has no beginning and no end.
- He is **All-Powerful (Al-Qadir)** and **All-Knowing (Al-'Alim)**: His power and knowledge encompass everything.
- He is **Most Merciful (Ar-Rahman)** and **Most Compassionate (Ar-Rahim)**.

The entire message of the Quran revolves around **Tawhid**, the principle of His absolute oneness.`
    },
    {
        keywords: ["who is muhammad", "prophet muhammad"],
        answer: `Muhammad ibn Abdullah (peace be upon him) is the final prophet and messenger of Allah in Islam.

- He was born in Mecca in the year 570 CE.
- He was known for his impeccable character, earning him the titles 'As-Sadiq' (The Truthful) and 'Al-Amin' (The Trustworthy) even before prophethood.
- At the age of 40, he received the first divine revelation from Allah through the Angel Gabriel.
- For 23 years, he conveyed the message of the Quran, calling people back to the worship of the One God.
- He is considered the 'Seal of the Prophets' (Khatam an-Nabiyyin), meaning no prophet will come after him.
- His life and teachings, known as the Sunnah, are the second source of Islamic guidance after the Quran.`
    }
];
