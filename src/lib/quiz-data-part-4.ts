
import { type GenerateQuizOutput } from './offline-quiz-data';

type QuizData = {
  [topic: string]: {
    level: number;
    quiz: GenerateQuizOutput;
  }[];
};

export const quizDataPart4: QuizData = {
  prophets: [
    {
      level: 10, // Easy
      quiz: {
        questions: [
          { question: "Who is considered the first prophet in Islam?", options: ["Nuh (Noah)", "Ibrahim (Abraham)", "Adam", "Musa (Moses)"], correctAnswer: "Adam", explanation: "Adam (AS) is considered the first man and the first prophet in Islam." },
          { question: "Which prophet built an ark to save the believers from a great flood?", options: ["Yunus (Jonah)", "Nuh (Noah)", "Hud", "Lut (Lot)"], correctAnswer: "Nuh (Noah)", explanation: "Allah commanded Prophet Nuh (Noah) to build an ark to save the believers and pairs of all animals." },
          { question: "Which prophet is known as 'Khalil-ullah' (The Friend of Allah)?", options: ["Isma'il (Ishmael)", "Isa (Jesus)", "Muhammad", "Ibrahim (Abraham)"], correctAnswer: "Ibrahim (Abraham)", explanation: "Prophet Ibrahim (Abraham) was given this special title due to his immense love for and trust in Allah." },
          { question: "Which prophet was given the ability to speak to animals and control the jinn?", options: ["Dawud (David)", "Sulayman (Solomon)", "Yusuf (Joseph)", "Zakariyya (Zechariah)"], correctAnswer: "Sulayman (Solomon)", explanation: "Allah granted Prophet Sulayman (Solomon) miraculous abilities, including understanding the speech of animals." },
          { question: "Which prophet was swallowed by a large fish?", options: ["Yusuf (Joseph)", "Ayyub (Job)", "Yunus (Jonah)", "Ilyas (Elijah)"], correctAnswer: "Yunus (Jonah)", explanation: "Prophet Yunus (Jonah) was swallowed by a great fish as a trial from Allah after leaving his people." },
          { question: "To whom was the scripture 'Tawrat' (Torah) revealed?", options: ["Isa (Jesus)", "Musa (Moses)", "Dawud (David)", "Ibrahim (Abraham)"], correctAnswer: "Musa (Moses)", explanation: "The Torah was the holy book revealed by Allah to Prophet Musa (Moses)." },
          { question: "Which prophet's mother was Maryam (Mary)?", options: ["Yahya (John)", "Isa (Jesus)", "Isma'il (Ishmael)", "Ishaq (Isaac)"], correctAnswer: "Isa (Jesus)", explanation: "The Quran mentions that Maryam (Mary) was the mother of Isa (Jesus)." },
          { question: "Who is the final prophet in Islam?", options: ["Isa (Jesus)", "Musa (Moses)", "Ibrahim (Abraham)", "Muhammad"], correctAnswer: "Muhammad", explanation: "Prophet Muhammad (ﷺ) is the seal of the prophets (Khatam-an-Nabiyyin), the last prophet sent to mankind." },
          { question: "Which prophet was born without a father?", options: ["Adam", "Yahya (John)", "Isa (Jesus)", "Idris (Enoch)"], correctAnswer: "Isa (Jesus)", explanation: "The miraculous birth of Prophet Isa (Jesus) to the Virgin Maryam (Mary) is a sign of Allah's power." },
          { question: "Which prophet is known for his great patience during severe illness and loss?", options: ["Ayyub (Job)", "Yaqoob (Jacob)", "Yusuf (Joseph)", "Shu'ayb"], correctAnswer: "Ayyub (Job)", explanation: "Prophet Ayyub (Job) is the epitome of patience in the face of extreme and prolonged suffering." },
          { question: "Which two prophets were father and son, and both were kings?", options: ["Ibrahim and Isma'il", "Musa and Harun", "Dawud and Sulayman", "Yaqoob and Yusuf"], correctAnswer: "Dawud and Sulayman", explanation: "Prophet Dawud (David) was a prophet and king, and his son, Sulayman (Solomon), inherited both prophethood and kingship." },
          { question: "Which prophet's staff turned into a snake?", options: ["Isa (Jesus)", "Salih", "Musa (Moses)", "Ibrahim (Abraham)"], correctAnswer: "Musa (Moses)", explanation: "As a miracle to show Pharaoh, Prophet Musa's (Moses) staff turned into a real serpent." },
          { question: "To whom was the scripture 'Injeel' (Gospel) revealed?", options: ["Musa (Moses)", "Dawud (David)", "Isa (Jesus)", "Muhammad"], correctAnswer: "Isa (Jesus)", explanation: "The Injeel, or the Gospel, was the scripture revealed to Prophet Isa (Jesus)." },
          { question: "Which prophet was raised to the heavens and is expected to return before the Day of Judgment?", options: ["Idris (Enoch)", "Ilyas (Elijah)", "Isa (Jesus)", "Yunus (Jonah)"], correctAnswer: "Isa (Jesus)", explanation: "Muslims believe that Prophet Isa (Jesus) was not crucified but was raised alive to the heavens and will return." },
          { question: "To whom was the scripture 'Zabur' (Psalms) revealed?", options: ["Dawud (David)", "Sulayman (Solomon)", "Musa (Moses)", "Ishaq (Isaac)"], correctAnswer: "Dawud (David)", explanation: "The Zabur, or the Psalms, were the sacred scriptures given to Prophet Dawud (David)." }
        ]
      }
    },
    {
      level: 50, // Medium
      quiz: {
        questions: [
          { question: "Which prophet's people were destroyed by a loud cry (As-Sayhah) for mistreating a she-camel?", options: ["Hud", "Lut (Lot)", "Salih", "Shu'ayb"], correctAnswer: "Salih", explanation: "The people of Thamud, to whom Prophet Salih was sent, were destroyed after they hamstrung the miraculous she-camel." },
          { question: "Prophet Yaqoob (Jacob) is also known by another name, which is mentioned in the Quran. What is it?", options: ["Dhul-Kifl", "Isra'il", "Al-Yasa", "Idris"], correctAnswer: "Isra'il", explanation: "Prophet Yaqoob (Jacob) is also called Isra'il, and his descendants are known as 'Bani Isra'il' (The Children of Israel)." },
          { question: "Which prophet was given the miracle of a cool fire when his people threw him into it?", options: ["Musa (Moses)", "Yunus (Jonah)", "Ibrahim (Abraham)", "Nuh (Noah)"], correctAnswer: "Ibrahim (Abraham)", explanation: "When Prophet Ibrahim (Abraham) was thrown into the fire by Nimrod, Allah commanded it to be 'cool and peaceful' for him." },
          { question: "Who was the prophet sent to the people of 'Ad?", options: ["Salih", "Hud", "Lut (Lot)", "Shu'ayb"], correctAnswer: "Hud", explanation: "Prophet Hud was sent to the people of 'Ad, who were known for their great stature and arrogance, and were destroyed by a furious wind." },
          { question: "Which prophet's wife was a disbeliever and was destroyed along with her people?", options: ["Nuh (Noah)", "Ibrahim (Abraham)", "Musa (Moses)", "Ayyub (Job)"], correctAnswer: "Nuh (Noah)", explanation: "The wives of Prophet Nuh (Noah) and Prophet Lut (Lot) are mentioned in the Quran as examples of disbelieving women who betrayed their righteous husbands." },
          { question: "The people of which prophet were destroyed by being overturned and showered with stones of baked clay for their immorality?", options: ["Shu'ayb", "Hud", "Salih", "Lut (Lot)"], correctAnswer: "Lut (Lot)", explanation: "The cities of Sodom and Gomorrah, to whom Prophet Lut (Lot) was sent, were destroyed for their transgression and homosexuality." },
          { question: "Which prophet was known for his ability to interpret dreams?", options: ["Idris (Enoch)", "Ishaq (Isaac)", "Yusuf (Joseph)", "Dawud (David)"], correctAnswer: "Yusuf (Joseph)", explanation: "Allah granted Prophet Yusuf (Joseph) the special knowledge of interpreting dreams, which played a key role in his life." },
          { question: "What are the 'Ulu al-'Azm' (Prophets of Firm Resolve)?", options: ["The first five prophets", "The prophets who were kings", "The five prophets known for their great perseverance and patience", "The prophets mentioned in Surah Al-An'am"], correctAnswer: "The five prophets known for their great perseverance and patience", explanation: "The Ulu al-'Azm are Nuh, Ibrahim, Musa, Isa, and Muhammad (peace be upon them all)." },
          { question: "Which prophet's two sons are mentioned in the Quran in the story of the first murder?", options: ["Adam", "Ibrahim (Abraham)", "Yaqoob (Jacob)", "Dawud (David)"], correctAnswer: "Adam", explanation: "Surah Al-Ma'idah mentions the story of the two sons of Adam, Habil (Abel) and Qabil (Cain)." },
          { question: "Which prophet was the grandfather of both Isma'il and Ishaq?", options: ["Nuh (Noah)", "Adam", "Ibrahim (Abraham)", "Yaqoob (Jacob)"], correctAnswer: "Ibrahim (Abraham)", explanation: "Prophet Ibrahim (Abraham) is the father of Isma'il (from Hajar) and Ishaq (from Sarah)." },
          { question: "Which prophet asked Allah to show him how He gives life to the dead?", options: ["Musa (Moses)", "Ibrahim (Abraham)", "Isa (Jesus)", "Zakariyya (Zechariah)"], correctAnswer: "Ibrahim (Abraham)", explanation: "In Surah Al-Baqarah (2:260), Prophet Ibrahim (Abraham) asks this to strengthen his heart, and Allah instructs him to take four birds." },
          { question: "Who was the prophet sent to the people of Madyan (Midian), who were known for cheating in trade?", options: ["Lut (Lot)", "Hud", "Salih", "Shu'ayb"], correctAnswer: "Shu'ayb", explanation: "Prophet Shu'ayb was sent to the people of Madyan to call them to worship Allah and to be fair in their weights and measures." },
          { question: "What relationship was Harun (Aaron) to Musa (Moses)?", options: ["Cousin", "Uncle", "Brother", "Nephew"], correctAnswer: "Brother", explanation: "Harun (Aaron) was the elder brother of Prophet Musa (Moses) and was appointed as a prophet to assist him." },
          { question: "In the Quran, who is referred to as 'Rooh-ullah' (The Spirit of God)?", options: ["Adam", "Muhammad", "Musa (Moses)", "Isa (Jesus)"], correctAnswer: "Isa (Jesus)", explanation: "Prophet Isa (Jesus) is given this title as he was created by a special command and spirit from Allah." },
          { question: "Which prophet was a carpenter by profession?", options: ["Nuh (Noah)", "Idris (Enoch)", "Zakariyya (Zechariah)", "Hud"], correctAnswer: "Zakariyya (Zechariah)", explanation: "According to Hadith, Prophet Zakariyya (Zechariah), the guardian of Maryam, was a carpenter." }
        ]
      }
    },
    {
      level: 90, // Hard
      quiz: {
        questions: [
          { question: "Which prophet is mentioned in the Quran as having been taught 'the names of all things'?", options: ["Idris (Enoch)", "Adam", "Nuh (Noah)", "Ibrahim (Abraham)"], correctAnswer: "Adam", explanation: "Surah Al-Baqarah (2:31) states that Allah taught Adam the names of all things, demonstrating his superiority to the angels." },
          { question: "The story of Talut (Saul) and Jalut (Goliath) is narrated in the context of which prophet's life?", options: ["Musa (Moses)", "Dawud (David)", "Sulayman (Solomon)", "Samuel (mentioned implicitly)"], correctAnswer: "Samuel (mentioned implicitly)", explanation: "The story is in Surah Al-Baqarah. The prophet of the time, widely believed to be Samuel, appointed Talut as king, and Dawud killed Jalut." },
          { question: "In Surah Al-Kahf, who was the righteous teacher who taught Prophet Musa (Moses) lessons about divine wisdom?", options: ["Al-Yasa (Elisha)", "Dhul-Kifl", "Luqman", "Khidr"], correctAnswer: "Khidr", explanation: "The story narrates Musa's journey with a righteous servant of Allah, known as Khidr, who possessed special knowledge from God." },
          { question: "Which two prophets are mentioned as having been given 'the kingdom' and 'wisdom'?", options: ["Yusuf and Yaqoob", "Dawud and Sulayman", "Musa and Harun", "Ibrahim and Isma'il"], correctAnswer: "Dawud and Sulayman", explanation: "Both Prophet Dawud (David) and his son Sulayman (Solomon) were granted both prophethood and kingship." },
          { question: "The Quran mentions a prophet asking for a sign for his old-age fatherhood, which was to not speak for three nights. Who was he?", options: ["Ibrahim (Abraham)", "Ayyub (Job)", "Zakariyya (Zechariah)", "Imran"], correctAnswer: "Zakariyya (Zechariah)", explanation: "When the angels gave Zakariyya (Zechariah) the news of his son Yahya (John), he asked for a sign, which was his inability to speak for three nights." },
          { question: "Which prophet is associated with the title 'Dhun-Nun' (The Companion of the Fish)?", options: ["Nuh (Noah)", "Yusuf (Joseph)", "Yunus (Jonah)", "Musa (Moses)"], correctAnswer: "Yunus (Jonah)", explanation: "Prophet Yunus (Jonah) is called Dhun-Nun in Surah Al-Anbiya in reference to his time inside the great fish." },
          { question: "What was the specific sin for which Iblis (Satan) was cast out of Paradise?", options: ["Lying", "Jealousy", "Arrogance and disobedience", "Murder"], correctAnswer: "Arrogance and disobedience", explanation: "Iblis's downfall was his arrogant refusal to obey Allah's command to prostrate to Adam, claiming he was superior." },
          { question: "Which prophet's miracle was the bringing of a she-camel from a rock, as a sign for his people?", options: ["Hud", "Lut (Lot)", "Shu'ayb", "Salih"], correctAnswer: "Salih", explanation: "Prophet Salih brought forth a she-camel from a rock as a clear sign for the people of Thamud, but they killed it." },
          { question: "The Quran mentions that 'every soul shall taste death.' This applies to all creation except Allah. However, which prophet's death is not explicitly described in the Quran?", options: ["Musa (Moses)", "Ibrahim (Abraham)", "Isa (Jesus)", "Nuh (Noah)"], correctAnswer: "Isa (Jesus)", explanation: "The Quran states that Isa (Jesus) was raised to Allah, and Islamic tradition holds that he will return and die a natural death on earth." },
          { question: "Who are the two prophets mentioned in Surah Maryam who were praised for being 'dutiful to his parents, and he was not a disobedient tyrant'?", options: ["Isma'il and Ishaq", "Musa and Harun", "Yahya and Isa", "Yusuf and Binyamin"], correctAnswer: "Yahya and Isa", explanation: "The Quran praises both Yahya (John) and Isa (Jesus) for their kindness and duty to their parents (or mother, in Isa's case)." },
          { question: "Which prophet's story involves a dispute over a field which was damaged by sheep, showcasing his wisdom in judgment?", options: ["Sulayman (Solomon)", "Yusuf (Joseph)", "Dawud (David)", "Musa (Moses)"], correctAnswer: "Dawud (David)", explanation: "Surah Al-Anbiya mentions a case brought to Dawud (David) about sheep damaging a field, and how Sulayman proposed an even wiser judgment." },
          { question: "The 'suhuf' or 'scrolls' are mentioned as scriptures given to which two prophets?", options: ["Adam and Nuh", "Ibrahim and Musa", "Dawud and Sulayman", "Idris and Ilyas"], correctAnswer: "Ibrahim and Musa", explanation: "Surah Al-A'la mentions 'The scriptures of Ibrahim and Musa,' indicating they both received written revelations." },
          { question: "Which prophet is associated with the building of the city of Jerusalem?", options: ["Ibrahim (Abraham)", "Yaqoob (Jacob)", "Musa (Moses)", "Dawud (David)"], correctAnswer: "Dawud (David)", explanation: "While the location was sanctified earlier, historical and religious traditions associate the establishment of Jerusalem as a capital city with Prophet Dawud (David)." },
          { question: "The Quran narrates that a prophet made iron pliable in his hands. Who was this prophet?", options: ["Sulayman (Solomon)", "Nuh (Noah)", "Dawud (David)", "Dhul-Qarnayn"], correctAnswer: "Dawud (David)", explanation: "In Surah Saba (34:10), Allah states, 'And We made iron pliable for him [Dawud],' which he used to make coats of mail." },
          { question: "Which prophet is said to have been the first to write with a pen?", options: ["Adam", "Nuh (Noah)", "Ibrahim (Abraham)", "Idris (Enoch)"], correctAnswer: "Idris (Enoch)", explanation: "A hadith narrated by Abu Dharr mentions that Idris was the first to write with a pen, and he is also associated with knowledge of astronomy and tailoring." }
        ]
      }
    }
  ]
};
