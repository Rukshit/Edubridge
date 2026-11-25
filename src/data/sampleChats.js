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
          en: 'Thank you very much, Dr. Jenkins. We are very glad to hear this. We had a question regarding next week\'s project submission: does Alex need additional materials for the laboratory?',
          hi: 'बहुत धन्यवाद, डॉ. जेनकिंस। हमें यह सुनकर बहुत खुशी हुई। अगले सप्ताह के प्रोजेक्ट सबमिशन को लेकर हमारा एक प्रश्न था: क्या एलेक्स को लैब के लिए किसी अतिरिक्त सामग्री की आवश्यकता है?',
          fr: 'Merci beaucoup, Dr Jenkins. Nous sommes ravis de l\'apprendre. Nous avions une question concernant la remise du projet de la semaine prochaine : Alex a-t-il besoin de matériel supplémentaire pour le laboratoire ?',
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
          es: '¡Hola profesora Jenkins, papá! ¡Ya ejecuté el conjunto de pruebas locales en el clúster Raft! Solo estoy terminando los casos de prueba de tolerancia a fallas para particiones de red.',
          hi: 'नमस्ते प्रोफेसर जेनकिंस, पिताजी - मैंने पहले ही राफ्ट क्लस्टर पर स्थानीय टेस्ट सूट चला लिया है! मैं केवल नेटवर्क विभाजन के परीक्षण मामले पूरे कर रहा हूँ।',
          fr: 'Bonjour Professeur Jenkins, Papa — j\'ai déjà exécuté la suite de tests locale sur le cluster Raft ! Je termine juste les cas de test de tolérance aux pannes.',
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
          es: '¡Eso suena excelente, Alex! También programé nuestra próxima Revisión Académica Tripartita para el 22 de octubre a las 15:30. La traducción simultánea estará activa en la llamada. Por favor confirmen si ese horario les conviene a ambos.',
          hi: 'यह बहुत अच्छा चल रहा है, एलेक्स! मैंने 22 अक्टूबर को 15:30 बजे हमारी त्रिपक्षीय अकादमिक समीक्षा भी निर्धारित की है। कॉल पर अनुवाद सक्रिय रहेगा। कृपया पुष्टि करें कि क्या यह समय आप दोनों के लिए उपयुक्त है।',
          fr: 'C\'est parfait, Alex ! J\'ai également programmé notre prochaine revue académique tripartite pour le 22 octobre à 15h30. La traduction simultanée sera active pendant l\'appel. Veuillez confirmer si ce créneau vous convient à tous les deux.',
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
