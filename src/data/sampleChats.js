export const SAMPLE_ROOM_CONVERSATIONS = {
  'std-101': {
    studentId: 'std-101',
    studentName: 'B Rukshith Naidu',
    rollNo: '92410133027',
    program: 'B.Tech ICT - 4th Year (Semester 8)',
    status: 'Active Room • Tri-Party Connected',
    participants: [
      {
        id: 'tch-201',
        name: 'Dr. Sarah Jenkins',
        role: 'Teacher / Academic Mentor',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        initials: 'SJ',
        primaryLanguage: 'en',
        online: true,
      },
      {
        id: 'std-101',
        name: 'B Rukshith Naidu',
        role: 'Student',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        initials: 'RN',
        primaryLanguage: 'te',
        online: true,
      },
      {
        id: 'prt-301',
        name: 'David Chen',
        role: 'Parent (Father)',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        initials: 'DC',
        primaryLanguage: 'es', // Spanish speaker
        online: false,
      }
    ],
    messages: [
      {
        id: 'msg-01',
        senderId: 'tch-201',
        senderName: 'Dr. Sarah Jenkins',
        senderRole: 'Teacher',
        timestamp: 'Yesterday at 14:15',
        originalLanguage: 'en',
        originalText: 'Hello Mr. Chen and Alex. I wanted to share a quick update regarding Alex’s mid-semester progress in Distributed Systems (CS301). Overall Alex is performing solidly at 88.4% attendance and scored well on the midterm quiz.',
        translations: {
          kn: 'ಹಲೋ ಶ್ರೀ ಚೆನ್ ಮತ್ತು ಅಲೆಕ್ಸ್. ಡಿಸ್ಟ್ರಿಬ್ಯೂಟೆಡ್ ಸಿಸ್ಟಮ್ಸ್ (CS301) ನಲ್ಲಿ ಅಲೆಕ್ಸ್‌ನ ಮಧ್ಯ-ಸೆಮಿಸ್ಟರ್ ಪ್ರಗತಿಯ ಕುರಿತು ತ್ವರಿತ ಅಪ್‌ಡೇಟ್ ಹಂಚಿಕೊಳ್ಳಲು ಬಯಸುತ್ತೇನೆ. ಒಟ್ಟಾರೆಯಾಗಿ ಅಲೆಕ್ಸ್ 88.4% ಹಾಜರಾತಿಯೊಂದಿಗೆ ಉತ್ತಮವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿದ್ದಾರೆ ಮತ್ತು ಮಿಡ್-ಟರ್ಮ್ ರಸಪ್ರಶ್ನೆಯಲ್ಲಿ ಉತ್ತಮ ಅಂಕ ಗಳಿಸಿದ್ದಾರೆ.',
          ta: 'வணக்கம் திரு. சென் மற்றும் அலெக்ஸ். விநியோகிக்கப்பட்ட அமைப்புகளில் (CS301) அலெக்ஸின் இடைக்கால முன்னேற்றம் பற்றிய தகவலைப் பகிர விரும்புகிறேன். ஒட்டுமொத்தமாக அலெக்ஸ் 88.4% வருகையுடன் சிறப்பாகச் செயல்பட்டு இடைக்காலத் தேர்வில் நல்ல மதிப்பெண் பெற்றுள்ளார்.',
          te: 'హలో మిస్టర్ చెన్ మరియు అలెక్స్. డిస్ట్రిబ్యూటెడ్ సిస్టమ్స్ (CS301)లో అలెక్స్ మిడ్-సెమిస్టర్ పురోగతిపై శీఘ్ర అప్‌డేట్ పంచుకోవాలనుకుంటున్నాను. మొత్తంగా అలెక్స్ 88.4% హాజరుతో రాణిస్తున్నారు మరియు మిడ్‌టర్మ్ క్విజ్‌లో మంచి స్కోర్ సాధించారు.',
          gu: 'હેલો શ્રી ચેન અને એલેક્સ. હું ડિસ્ટ્રિબ્યુટેડ સિસ્ટમ્સ (CS301) માં એલેક્સની મધ્ય-સેમેસ્ટર પ્રગતિ અંગે એક ઝડપી અપડેટ આપવા માંગુ છું. એકંદરે એલેક્સ 88.4% હાજરી સાથે નક્કર પ્રદર્શન કરી રહ્યો છે અને મિડટર્મ ક્વિઝમાં સારા ગુણ મેળવ્યા છે.',
          es: 'Hola Sr. Chen y Alex. Quería compartir una breve actualización sobre el progreso de mitad de semestre de Alex en Sistemas Distribuidos (CS301). En general, Alex tiene un desempeño sólido con un 88,4% de asistencia y obtuvo una buena puntuación en el examen parcial.',
          hi: 'नमस्ते श्री चेन और एलेक्स। मैं डिस्ट्रीब्यूटेड सिस्टम्स (CS301) में एलेक्स की मध्यावधि प्रगति के बारे में एक संक्षिप्त जानकारी साझा करना चाहती थी। कुल मिलाकर एलेक्स 88.4% उपस्थिति के साथ अच्छा प्रदर्शन कर रहे हैं।',
          fr: 'Bonjour M. Chen et Alex. Je souhaitais partager une mise à jour rapide sur les progrès de mi-semestre d’Alex en Systèmes Distribués (CS301). Dans l’ensemble, Alex a une présence solide de 88,4% et a bien réussi le contrôle.',
        },
        hasAttachment: false,
      },
      {
        id: 'msg-02',
        senderId: 'prt-301',
        senderName: 'David Chen',
        senderRole: 'Parent',
        timestamp: 'Yesterday at 16:40',
        originalLanguage: 'es',
        originalText: 'Muchas gracias, Dra. Jenkins. Nos alegra mucho saberlo. Teníamos una duda sobre la entrega del proyecto de la próxima semana, ¿Alex necesita material adicional para el laboratorio?',
        translations: {
          kn: 'ತುಂಬಾ ಧನ್ಯವಾದಗಳು, ಡಾ. ಜೆಂಕಿನ್ಸ್. ಅದನ್ನು ಕೇಳಿ ನಮಗೆ ತುಂಬಾ ಸಂತೋಷವಾಗಿದೆ. ಮುಂದಿನ ವಾರದ ಪ್ರಾಜೆಕ್ಟ್ ಸಲ್ಲಿಕೆಯ ಬಗ್ಗೆ ನಮಗೆ ಒಂದು ಸಂದೇಹವಿತ್ತು, ಲ್ಯಾಬ್‌ಗಾಗಿ ಅಲೆಕ್ಸ್‌ಗೆ ಹೆಚ್ಚುವರಿ ಸಾಮಗ್ರಿಗಳು ಬೇಕಾಗುತ್ತವೆಯೇ?',
          ta: 'மிக்க நன்றி, டாக்டர் ஜென்கின்ஸ். அதைக் கேட்டு நாங்கள் மிகவும் மகிழ்ச்சியடைகிறோம். அடுத்த வார திட்டப்பணி சமர்ப்பிப்பு குறித்து எங்களுக்கு ஒரு சந்தேகம் இருந்தது, ஆய்வகத்திற்கு அலெக்ஸுக்கு கூடுதல் பொருட்கள் தேவையா?',
          te: 'చాలా ధన్యవాదాలు, డాక్టర్ జెంకిన్స్. అది విన్నందుకు మాకు చాలా సంతోషంగా ఉంది. వచ్చే వారం ప్రాజెక్ట్ సమర్పణ గురించి మాకు ఒక సందేహం ఉంది, ల్యాబ్ కోసం అలెక్స్‌కు అదనపు మెటీరియల్స్ అవసరమా?',
          gu: 'ખૂબ ખૂબ આભાર, ડો. જેનકિન્સ. તે જાણીને અમને ખૂબ આનંદ થયો. આવતા અઠવાડિયે પ્રોજેક્ટ સબમિશન વિશે અમને એક પ્રશ્ન હતો, શું એલેક્સને લેબ માટે વધારાની સામગ્રીની જરૂર છે?',
          en: 'Thank you very much, Dr. Jenkins. We are very glad to hear that. We had a question about next week project submission, does Alex need additional materials for the lab?',
          hi: 'बहुत बहुत धन्यवाद, डॉ. जेनकिंस। यह सुनकर हमें बहुत खुशी हुई। अगले सप्ताह के प्रोजेक्ट सबमिशन को लेकर हमारा एक सवाल था, क्या एलेक्स को लैब के लिए अतिरिक्त सामग्री की आवश्यकता है?',
          fr: 'Merci beaucoup, Dre Jenkins. Nous sommes ravis de l’apprendre. Nous avions une question concernant la remise du projet de la semaine prochaine, Alex a-t-il besoin de matériel supplémentaire pour le laboratoire?',
        },
        hasAttachment: false,
      },
      {
        id: 'msg-03',
        senderId: 'std-101',
        senderName: 'Alex Chen',
        senderRole: 'Student',
        timestamp: 'Yesterday at 17:05',
        originalLanguage: 'en',
        originalText: 'Hi Professor Jenkins, Dad — I have already run the local test suite on the Raft cluster! I am just finishing up the fault-tolerance test cases for network partitions.',
        translations: {
          kn: 'ಹಾಯ್ ಪ್ರೊಫೆಸರ್ ಜೆಂಕಿನ್ಸ್, ಅಪ್ಪ — ನಾನು ಈಗಾಗಲೇ ರಾಫ್ಟ್ ಕ್ಲಸ್ಟರ್‌ನಲ್ಲಿ ಸ್ಥಳೀಯ ಪರೀಕ್ಷಾ ಸೂಟ್ ರನ್ ಮಾಡಿದ್ದೇನೆ! ನೆಟ್‌ವರ್ಕ್ ವಿಭಾಗಗಳಿಗಾಗಿ ದೋಷ-ಸಹಿಷ್ಣುತೆ ಪರೀಕ್ಷಾ ಪ್ರಕರಣಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸುತ್ತಿದ್ದೇನೆ.',
          ta: 'வணக்கம் பேராசிரியர் ஜென்கின்ஸ், அப்பா — நான் ஏற்கனவே ராஃப்ட் கிளஸ்டரில் உள்ளூர் சோதனைத் தொகுப்பை இயக்கிவிட்டேன்! நெட்வொர்க் பகிர்வுகளுக்கான பிழை சகிப்புத்தன்மை சோதனைகளை முடித்துக் கொண்டிருக்கிறேன்.',
          te: 'హాయ్ ప్రొఫెసర్ జెంకిన్స్, నాన్న — నేను ఇప్పటికే రాఫ్ట్ క్లస్టర్‌లో స్థానిక పరీక్షా సూట్‌ను అమలు చేశాను! నెట్‌వర్క్ విభజనల కోసం తప్పు-సహన పరీక్ష కేసులను పూర్తి చేస్తున్నాను.',
          gu: 'હાય પ્રોફેસર જેનકિન્સ, પપ્પા — મેં પહેલેથી જ રાફ્ટ ક્લસ્ટર પર લોકલ ટેસ્ટ સ્યુટ ચલાવ્યો છે! હું નેટવર્ક પાર્ટીશનો માટે ફોલ્ટ-ટોલરન્સ ટેસ્ટ કેસ પૂર્ણ કરી રહ્યો છું.',
          es: '¡Hola profesora Jenkins, papá! Ya ejecuté la suite de pruebas locales en el clúster Raft. Solo estoy terminando los casos de prueba de tolerancia a fallos para particiones de red.',
          hi: 'नमस्ते प्रोफेसर जेनकिंस, पिताजी — मैंने राफ्ट क्लस्टर पर लोकल टेस्ट सूट पहले ही चला लिया है! मैं नेटवर्क पार्टिशन के लिए फॉल्ट-टॉलेरेंस टेस्ट केस पूरे कर रहा हूँ।',
          fr: 'Bonjour Professeure Jenkins, Papa — J’ai déjà exécuté la suite de tests locaux sur le cluster Raft! Je termine juste les cas de test de tolérance aux pannes pour les partitions réseau.',
        },
        hasAttachment: false,
      },
      {
        id: 'msg-04',
        senderId: 'tch-201',
        senderName: 'Dr. Sarah Jenkins',
        senderRole: 'Teacher',
        timestamp: 'Today at 09:30',
        originalLanguage: 'en',
        originalText: 'That sounds right on track, Alex! I also scheduled our upcoming Tri-Party Academic Review for October 22 at 15:30. Simultaneous translation will be active on the call. Please confirm if that slot works for both of you.',
        translations: {
          kn: 'ಅದು ಸರಿಯಾದ ಹಾದಿಯಲ್ಲಿದೆ, ಅಲೆಕ್ಸ್! ಅಕ್ಟೋಬರ್ 22 ರಂದು 15:30 ಕ್ಕೆ ನಮ್ಮ ಮುಂಬರುವ ತ್ರಿ-ಪಕ್ಷೀಯ ಶೈಕ್ಷಣಿಕ ಪರಿಶೀಲನೆಯನ್ನು ಸಹ ನಿಗದಿಪಡಿಸಿದ್ದೇನೆ. ಕರೆಯಲ್ಲಿ ಏಕಕಾಲಿಕ ಅನುವಾದ ಸಕ್ರಿಯವಾಗಿರುತ್ತದೆ. ಆ ಸಮಯ ನಿಮ್ಮಿಬ್ಬರಿಗೂ ಸರಿಹೊಂದುತ್ತದೆಯೇ ಎಂದು ದಯವಿಟ್ಟು ದೃಢೀಕರಿಸಿ.',
          ta: 'அது சரியான பாதையில் உள்ளது, அலெக்ஸ்! அக்டோபர் 22 அன்று 15:30 மணிக்கு நமது வரவிருக்கும் முத்தரப்பு கல்வி மறுஆய்வையும் திட்டமிட்டுள்ளேன். அழைப்பில் ஒரே நேரத்தில் மொழிபெயர்ப்பு செயலில் இருக்கும். அந்த நேரம் உங்கள் இருவருக்கும் சரியாக இருக்குமா என்பதை உறுதிப்படுத்தவும்.',
          te: 'అది సరైన ట్రాక్‌లో ఉంది, అలెక్స్! అక్టోబర్ 22న 15:30కి మా రాబోయే ట్రై-పార్టీ అకాడెమిక్ రివ్యూను కూడా నేను షెడ్యూల్ చేసాను. కాల్‌లో ఏకకాల అనువాదం సక్రియంగా ఉంటుంది. ఆ స్లాట్ మీ ఇద్దరికీ పని చేస్తుందో లేదో దయచేసి నిర్ధారించండి.',
          gu: 'તે એકદમ યોગ્ય ટ્રેક પર છે, એલેક્સ! મેં 22 ઓક્ટોબરે 15:30 વાગ્યે અમારી આગામી ત્રિ-પક્ષીય શૈક્ષણિક સમીક્ષા પણ શેડ્યૂલ કરી છે. કૉલ પર એકસાથે અનુવાદ સક્રિય રહેશે. કૃપા કરીને પુષ્ટિ કરો કે તે સમય તમારા બંને માટે અનુકૂળ છે.',
          es: '¡Eso suena genial, Alex! También programé nuestra próxima Revisión Académica Tripartita para el 22 de octubre a las 15:30. La traducción simultánea estará activa en la llamada. Por favor confirmen si ese horario les conviene a ambos.',
          hi: 'यह बिल्कुल सही दिशा में है, एलेक्स! मैंने 22 अक्टूबर को 15:30 बजे हमारी आगामी त्रि-पक्षीय अकादमिक समीक्षा भी निर्धारित की है। कॉल पर एक साथ अनुवाद सक्रिय रहेगा। कृपया पुष्टि करें कि क्या वह समय आप दोनों के लिए उपयुक्त है।',
          fr: 'Cela semble sur la bonne voie, Alex! J’ai également planifié notre prochain examen académique tripartite pour le 22 octobre à 15:30. La traduction simultanée sera active lors de l’appel. Veuillez confirmer si ce créneau vous convient à tous les deux.',
        },
        hasAttachment: true,
        attachmentName: 'CS301_Project_Milestone_Checklist.pdf',
      }
    ]
  },
  'std-102': {
    studentId: 'std-102',
    studentName: 'Priya Sharma',
    rollNo: '2023-CS-089',
    program: 'B.Tech CSE - Year 3',
    status: 'Active Room • Tri-Party Connected',
    participants: [
      {
        id: 'tch-201',
        name: 'Dr. Sarah Jenkins',
        role: 'Teacher / Academic Mentor',
        primaryLanguage: 'en',
        online: true,
      },
      {
        id: 'std-102',
        name: 'Priya Sharma',
        role: 'Student',
        primaryLanguage: 'en',
        online: true,
      },
      {
        id: 'prt-302',
        name: 'Sunita Sharma',
        role: 'Parent (Mother)',
        primaryLanguage: 'hi',
        online: true,
      }
    ],
    messages: [
      {
        id: 'msg-101',
        senderId: 'tch-201',
        senderName: 'Dr. Sarah Jenkins',
        senderRole: 'Teacher',
        timestamp: 'Oct 11 at 11:00',
        originalLanguage: 'en',
        originalText: 'Dear Mrs. Sharma, congratulations on Priya’s exceptional performance in the AI & Neural Networks lab assessment (scored 94/100).',
        translations: {
          hi: 'प्रिय श्रीमती शर्मा, एआई और न्यूरल नेटवर्क लैब मूल्यांकन में प्रिया के असाधारण प्रदर्शन (94/100 अंक प्राप्त) पर बधाई।',
          es: 'Estimada Sra. Sharma, felicitaciones por el desempeño excepcional de Priya en la evaluación del laboratorio de IA (puntuación de 94/100).',
        },
        hasAttachment: false,
      },
      {
        id: 'msg-102',
        senderId: 'prt-302',
        senderName: 'Sunita Sharma',
        senderRole: 'Parent',
        timestamp: 'Oct 11 at 12:15',
        originalLanguage: 'hi',
        originalText: 'बहुत बहुत धन्यवाद डॉ. जेनकिंस। आपके मार्गदर्शन के लिए हम आभारी हैं। हम प्रिया को रिसर्च प्रोजेक्ट के लिए प्रोत्साहित कर रहे हैं।',
        translations: {
          en: 'Thank you very much Dr. Jenkins. We are grateful for your guidance. We are encouraging Priya for the research project.',
          es: 'Muchas gracias Dra. Jenkins. Estamos muy agradecidos por su orientación. Estamos animando a Priya para el proyecto de investigación.',
        },
        hasAttachment: false,
      }
    ]
  },
  'std-103': {
    studentId: 'std-103',
    studentName: 'Marcus Dubois',
    rollNo: '2023-CS-114',
    program: 'B.Tech CSE - Year 3',
    status: 'Follow-Up Required • Attendance Advisory',
    participants: [
      {
        id: 'tch-201',
        name: 'Dr. Sarah Jenkins',
        role: 'Teacher / Academic Mentor',
        primaryLanguage: 'en',
        online: true,
      },
      {
        id: 'std-103',
        name: 'Marcus Dubois',
        role: 'Student',
        primaryLanguage: 'fr',
        online: false,
      },
      {
        id: 'prt-303',
        name: 'Claire Dubois',
        role: 'Parent (Mother)',
        primaryLanguage: 'fr',
        online: true,
      }
    ],
    messages: [
      {
        id: 'msg-201',
        senderId: 'tch-201',
        senderName: 'Dr. Sarah Jenkins',
        senderRole: 'Teacher',
        timestamp: 'Oct 10 at 10:15',
        originalLanguage: 'en',
        originalText: 'Hello Mme Dubois and Marcus. I am writing regarding Marcus\'s attendance in CS301, which currently stands at 71%. University policy mandates 75% for exam eligibility.',
        translations: {
          fr: 'Bonjour Mme Dubois et Marcus. Je vous écris au sujet de l\'assiduité de Marcus en CS301, qui est actuellement de 71%. Le règlement de l\'université exige 75% pour se présenter aux examens.',
        },
        hasAttachment: false,
      },
      {
        id: 'msg-202',
        senderId: 'prt-303',
        senderName: 'Claire Dubois',
        senderRole: 'Parent',
        timestamp: 'Oct 10 at 14:20',
        originalLanguage: 'fr',
        originalText: 'Bonjour Dr Jenkins. Marcus a été souffrant pendant deux semaines le mois dernier. Nous avons le certificat médical de la clinique. Pouvons-nous le soumettre pour régularisation ?',
        translations: {
          en: 'Hello Dr Jenkins. Marcus was unwell for two weeks last month. We have the clinic medical certificate. Can we submit it for attendance condonation?',
        },
        hasAttachment: true,
        attachmentName: 'Certificat_Medical_Clinique.pdf',
      }
    ]
  }
};
