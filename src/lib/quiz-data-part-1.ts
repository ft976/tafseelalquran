
import { type GenerateQuizOutput } from './offline-quiz-data';

type QuizData = {
  [topic: string]: {
    level: number;
    quiz: GenerateQuizOutput;
  }[];
};

export const quizDataPart1: QuizData = {
  quran: [
    {
      level: 10, // Easy
      quiz: {
        questions: [
          { question: "What is the first chapter of the Quran called?", options: ["Al-Baqarah", "Al-Fatihah", "Al-Ikhlas", "Ya-Sin"], correctAnswer: "Al-Fatihah", explanation: "Surah Al-Fatihah is 'The Opening' and the first chapter of the Holy Quran." },
          { question: "How many chapters (Surahs) are there in the Quran?", options: ["100", "114", "124", "99"], correctAnswer: "114", explanation: "The Quran is composed of 114 chapters, or Surahs." },
          { question: "Which Surah is known as the 'Heart of the Quran'?", options: ["Ar-Rahman", "Al-Mulk", "Ya-Sin", "Al-Kahf"], correctAnswer: "Ya-Sin", explanation: "Surah Ya-Sin is famously referred to as the Heart of the Quran due to its powerful themes." },
          { question: "In which city was the majority of the Quran revealed?", options: ["Medina", "Jerusalem", "Ta'if", "Mecca"], correctAnswer: "Mecca", explanation: "The majority of the Quranic Surahs were revealed in Mecca before the Hijrah." },
          { question: "What is the longest Surah in the Quran?", options: ["Aal-e-Imran", "Al-Baqarah", "An-Nisa", "Al-Ma'idah"], correctAnswer: "Al-Baqarah", explanation: "Surah Al-Baqarah (The Cow) is the longest chapter in the Quran, with 286 verses." },
          { question: "What does the word 'Quran' literally mean?", options: ["The Guidance", "The Recitation", "The Reminder", "The Criterion"], correctAnswer: "The Recitation", explanation: "The word 'Quran' comes from the Arabic root 'qara'a', which means 'to read' or 'to recite'." },
          { question: "Who was the angel who delivered the revelation of the Quran to Prophet Muhammad (ﷺ)?", options: ["Mika'il (Michael)", "Israfil", "Jibra'il (Gabriel)", "Azra'il"], correctAnswer: "Jibra'il (Gabriel)", explanation: "Angel Jibra'il (Gabriel) was the intermediary who brought the divine revelation to the Prophet (ﷺ)." },
          { question: "What is the name of the night in Ramadan when the Quran was first revealed?", options: ["Laylat al-Miraj", "Laylat al-Bara'at", "Laylat al-Qadr", "Laylat al-Jumu'ah"], correctAnswer: "Laylat al-Qadr", explanation: "Laylat al-Qadr, or the Night of Power, is the night when the first verses of the Quran were sent down." },
          { question: "How many verses (Ayahs) are in Surah Al-Fatihah?", options: ["5", "6", "7", "8"], correctAnswer: "7", explanation: "Surah Al-Fatihah consists of seven verses." },
          { question: "Which Surah does not start with 'Bismillah-ir-Rahman-ir-Raheem'?", options: ["Al-Anfal", "At-Tawbah", "Yunus", "Hud"], correctAnswer: "At-Tawbah", explanation: "Surah At-Tawbah is the only chapter in the Quran that does not begin with the Bismillah." },
          { question: "What is the 'Verse of the Throne' called in Arabic?", options: ["Ayat al-Kursi", "Ayat ash-Shifa", "Ayat al-Mulk", "Ayat an-Nur"], correctAnswer: "Ayat al-Kursi", explanation: "Ayat al-Kursi, found in Surah Al-Baqarah (2:255), is a powerful verse describing Allah's absolute power." },
          { question: "How many parts (Juz) is the Quran divided into for easy recitation?", options: ["20", "25", "30", "40"], correctAnswer: "30", explanation: "The Quran is divided into 30 parts (Juz or Para) to make it easier to read over a month." },
          { question: "What is the shortest Surah in the Quran?", options: ["Al-Ikhlas", "Al-Asr", "Al-Kawthar", "An-Nasr"], correctAnswer: "Al-Kawthar", explanation: "Surah Al-Kawthar is the shortest Surah in the Quran, with only three verses." },
          { question: "Which companion of the Prophet was primarily responsible for the compilation of the Quran into a single book?", options: ["Umar ibn al-Khattab", "Ali ibn Abi Talib", "Uthman ibn Affan", "Zayd ibn Thabit"], correctAnswer: "Zayd ibn Thabit", explanation: "Under the instruction of Caliphs Abu Bakr and Umar, Zayd ibn Thabit was the primary scribe who compiled the Quran." },
          { question: "The story of which prophet is mentioned most frequently in the Quran?", options: ["Ibrahim (Abraham)", "Isa (Jesus)", "Musa (Moses)", "Nuh (Noah)"], correctAnswer: "Musa (Moses)", explanation: "The story of Prophet Musa (Moses) and his struggle with Pharaoh is the most frequently recounted story in the Quran." }
        ]
      }
    },
    {
      level: 50, // Medium
      quiz: {
        questions: [
          { question: "Which chapter of the Quran describes the 'People of the Cave' (Ashab al-Kahf)?", options: ["Ya-Sin", "Al-Kahf", "Maryam", "Taha"], correctAnswer: "Al-Kahf", explanation: "Surah Al-Kahf narrates the story of the young men who took refuge in a cave to protect their faith." },
          { question: "The Quran mentions Maryam (Mary) by name. Which Surah is named after her?", options: ["Aal-e-Imran", "An-Nisa", "Maryam", "Al-Ma'idah"], correctAnswer: "Maryam", explanation: "Surah Maryam is named in honor of Mary, the mother of Jesus (Isa)." },
          { question: "In the story of Prophet Yusuf (Joseph), what did his brothers throw him into?", options: ["A fire", "A river", "A well", "A pit of lions"], correctAnswer: "A well", explanation: "Out of jealousy, Prophet Yusuf's brothers threw him into a well." },
          { question: "What is the 'Furqan', as mentioned in the Quran?", options: ["The Torah", "The Gospel", "The Psalms", "The Criterion (the Quran itself)"], correctAnswer: "The Criterion (the Quran itself)", explanation: "Al-Furqan, meaning The Criterion, is another name for the Quran because it distinguishes between right and wrong." },
          { question: "What is the punishment for false accusation of adultery (Qadhf) mentioned in Surah An-Nur?", options: ["40 lashes", "80 lashes", "100 lashes", "Stoning"], correctAnswer: "80 lashes", explanation: "Surah An-Nur prescribes a punishment of 80 lashes for those who falsely accuse chaste women of adultery." },
          { question: "Which two prophets built the Kaaba in Mecca?", options: ["Adam and Nuh", "Ibrahim and Isma'il", "Musa and Harun", "Dawud and Sulayman"], correctAnswer: "Ibrahim and Isma'il", explanation: "The Quran states that Prophet Ibrahim (Abraham) and his son Isma'il (Ishmael) raised the foundations of the Kaaba." },
          { question: "What do the mysterious letters 'Alif, Laam, Meem' at the beginning of some Surahs represent?", options: ["Abbreviations for divine names", "A challenge to the Arabs", "Only Allah knows their true meaning", "A table of contents"], correctAnswer: "Only Allah knows their true meaning", explanation: "These letters are known as 'Huroof-e-Muqatta'at' (disjointed letters), and their exact meaning is known only to Allah." },
          { question: "Which Surah discusses the laws of inheritance in detail?", options: ["Al-Baqarah", "An-Nisa", "Al-Ma'idah", "Al-An'am"], correctAnswer: "An-Nisa", explanation: "Surah An-Nisa (The Women) contains detailed legislation regarding the shares of inheritance." },
          { question: "The story of the creation of Adam and the command to the angels to prostrate is mentioned in which Surah?", options: ["Al-Fatihah", "Al-Baqarah", "Aal-e-Imran", "At-Tin"], correctAnswer: "Al-Baqarah", explanation: "The story of Adam's creation and Iblis's refusal to prostrate is prominently featured in Surah Al-Baqarah." },
          { question: "What does 'Taqwa' mean?", options: ["Patience", "Gratitude", "God-consciousness / Fear of God", "Charity"], correctAnswer: "God-consciousness / Fear of God", explanation: "Taqwa is a central concept in the Quran, referring to being conscious and mindful of Allah in all of one's actions." },
          { question: "Which Surah gives a detailed account of the Battle of Badr?", options: ["Al-Baqarah", "Aal-e-Imran", "Al-Anfal", "At-Tawbah"], correctAnswer: "Al-Anfal", explanation: "Surah Al-Anfal was revealed after the Battle of Badr and provides commentary and rulings related to it." },
          { question: "The Quran describes one night as being 'better than a thousand months'. What is this night called?", options: ["Night of Miraj", "Night of Qadr", "Night of Bara'at", "Friday Night"], correctAnswer: "Night of Qadr", explanation: "Laylat al-Qadr (The Night of Power) is described in Surah Al-Qadr as being better than a thousand months." },
          { question: "Who are the 'Ibad-ur-Rahman' described in Surah Al-Furqan?", options: ["The Angels", "The Prophets", "The Servants of the Most Merciful", "The People of Paradise"], correctAnswer: "The Servants of the Most Merciful", explanation: "Surah Al-Furqan outlines the humble and righteous qualities of the 'Ibad-ur-Rahman' (Servants of the Most Merciful)." },
          { question: "What is the 'Guarded Tablet' in which the Quran is preserved?", options: ["Al-Lawh al-Mahfuz", "As-Sijjin", "Al-Illiyyun", "Al-Bayt al-Ma'mur"], correctAnswer: "Al-Lawh al-Mahfuz", explanation: "The Quran states that the original scripture is preserved in 'Al-Lawh al-Mahfuz' (The Guarded Tablet)." },
          { question: "Which sin does the Quran equate to 'eating the flesh of one's dead brother'?", options: ["Lying", "Stealing", "Backbiting (Gheebah)", "Arrogance"], correctAnswer: "Backbiting (Gheebah)", explanation: "In Surah Al-Hujurat, the act of backbiting is compared to the disgusting act of eating the flesh of one's dead brother." }
        ]
      }
    },
    {
      level: 90, // Hard
      quiz: {
        questions: [
          { question: "What is 'Tawhid' in the context of the Quran?", options: ["The belief in prophets", "The belief in the absolute oneness of God", "The belief in the Day of Judgment", "The belief in angels"], correctAnswer: "The belief in the absolute oneness of God", explanation: "Tawhid is the central and most important concept in Islam, affirming that there is only one, indivisible God." },
          { question: "What is 'Shirk' and why is it considered the greatest sin?", options: ["Denying a prophet", "Associating partners with God", "Committing a major sin", "Disrespecting parents"], correctAnswer: "Associating partners with God", explanation: "Shirk is the opposite of Tawhid and is unforgivable if one dies upon it without repentance, as it corrupts the very foundation of faith." },
          { question: "According to Surah Al-Mulk, why did Allah create life and death?", options: ["To see who is best in deeds", "To establish a hierarchy", "As a form of punishment", "There is no reason given"], correctAnswer: "To see who is best in deeds", explanation: "Surah Al-Mulk (67:2) states that life and death were created as a test to see who is best in conduct." },
          { question: "What does the Quran say about the state of the mountains on the Day of Judgment?", options: ["They will stand firm", "They will be like tufts of carded wool", "They will turn to water", "They will be covered in greenery"], correctAnswer: "They will be like tufts of carded wool", explanation: "Several surahs, including Al-Qari'ah, describe the mountains becoming like scattered, carded wool on the Day of Judgment." },
          { question: "Which creation of Allah is mentioned in the Quran as being created from a 'smokeless fire'?", options: ["Angels", "Humans", "Jinn", "Animals"], correctAnswer: "Jinn", explanation: "Surah Ar-Rahman (55:15) mentions that the Jinn were created from a smokeless flame of fire." },
          { question: "What is 'Riba' and what is the Quran's stance on it?", options: ["Permissible trade", "Forbidden interest or usury", "A type of charity", "A form of contract"], correctAnswer: "Forbidden interest or usury", explanation: "The Quran strongly prohibits Riba, equating it to a declaration of war against Allah and His Messenger." },
          { question: "Who was Dhul-Qarnayn, mentioned in Surah Al-Kahf?", options: ["A prophet", "A wicked king", "A righteous and powerful ruler", "An angel"], correctAnswer: "A righteous and powerful ruler", explanation: "Dhul-Qarnayn was a powerful, righteous ruler who built a barrier to protect a nation from Gog and Magog." },
          { question: "What is the main theme of Surah Al-Ikhlas?", options: ["The story of creation", "The laws of fasting", "The absolute oneness of Allah", "The description of Paradise"], correctAnswer: "The absolute oneness of Allah", explanation: "Surah Al-Ikhlas is a profound and concise declaration of Allah's unique and absolute oneness (Tawhid)." },
          { question: "What does the Quran teach about the nature of the human soul (nafs)?", options: ["It is inherently evil", "It is inherently good", "It is prone to evil but can be purified", "It ceases to exist after death"], correctAnswer: "It is prone to evil but can be purified", explanation: "The Quran describes the 'nafs al-ammarah' (the soul prone to evil) but emphasizes that success lies in its purification ('tazkiyah')." },
          { question: "What is the 'Mi'raj' mentioned in Surah Al-Isra?", options: ["The migration to Medina", "The Prophet's night journey and ascension to the heavens", "The splitting of the sea for Moses", "The conquest of Mecca"], correctAnswer: "The Prophet's night journey and ascension to the heavens", explanation: "Surah Al-Isra refers to the miraculous Night Journey of the Prophet Muhammad (ﷺ) from Mecca to Jerusalem and his ascension." },
          { question: "According to the Quran, what is the purpose of the diversity of languages and colors among mankind?", options: ["To create competition", "A result of human sin", "A sign of God's power so that we may know one another", "There is no purpose"], correctAnswer: "A sign of God's power so that we may know one another", explanation: "Surah Al-Hujurat (49:13) and Ar-Rum (30:22) describe human diversity as a sign from Allah for people of knowledge." },
          { question: "Who are 'Ahl al-Bayt'?", options: ["The People of the Cave", "The People of the Book (Jews and Christians)", "The Household of the Prophet Muhammad (ﷺ)", "The residents of Medina"], correctAnswer: "The Household of the Prophet Muhammad (ﷺ)", explanation: "Ahl al-Bayt refers to the family or household of the Prophet Muhammad (ﷺ)." },
          { question: "What is the term for 'interpretation' or 'exegesis' of the Quran?", options: ["Tafsir", "Tajweed", "Fiqh", "Hadith"], correctAnswer: "Tafsir", explanation: "Tafsir is the science of explaining the meaning of the Quranic verses." },
          { question: "In the Quran, what is 'Jahannam'?", options: ["The highest level of Paradise", "The Islamic name for Hell", "A river in Paradise", "The name of an angel"], correctAnswer: "The Islamic name for Hell", explanation: "Jahannam is the most common name used in the Quran for Hell or the Hellfire." },
          { question: "What does the Quran state about the compilation and protection of its text?", options: ["It was compiled by scholars centuries later", "It contains errors from transcription", "Allah Himself has promised to protect it from corruption", "It was only preserved orally"], correctAnswer: "Allah Himself has promised to protect it from corruption", explanation: "In Surah Al-Hijr (15:9), Allah states, 'Indeed, it is We who sent down the Qur'an and indeed, We will be its guardian.'" }
        ]
      }
    }
  ],
};
