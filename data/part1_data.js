/**
 * TOEIC SPEAKING — PART 01: READ A TEXT ALOUD (Q1–Q2)
 * 6 Bài Practice chuẩn khảo thí Collins TOEIC (chuyển từ Pronunciation with Miss Nguyet)
 */
window.PART1_DATA = {
  pronunciationLink: "https://englishwithmsnguyet-dev.github.io/pronunciation/",
  pronunciationCaption: "ÔN LẠI NGỮ ÂM TẠI ĐÂY",
  toeicPractice: {
    title: "Luyện Đề Thực Chiến: TOEIC Speaking Questions 1–2",
    subtitle: "Áp dụng toàn diện 5 kỹ năng: Ngữ điệu, Trọng âm câu, Ngắt nghỉ theo dấu câu, Phân cụm tư duy và Nối âm vào 6 bài đọc khảo thí thực tế.",
    examInfo: {
      part: "Questions 1–2: Read a Text Aloud",
      directions: "In this part, you will read a text aloud. You will have 45 seconds to prepare and 45 seconds to read the text aloud.",
      prepTime: 45,
      speakTime: 45,
      scoringCriteria: [
        { icon: "🗣️", label: "Phát âm (Pronunciation)", desc: "Chuẩn xác từng phụ âm cuối (/t/, /d/, /s/, /z/), nguyên âm dài/ngắn, không nuốt âm ẩu." },
        { icon: "⚡", label: "Trọng âm (Word & Sentence Stress)", desc: "Nhấn mạnh từ mang nghĩa (Content Words), lướt nhanh từ chức năng (Function Words)." },
        { icon: "📈", label: "Ngữ điệu (Intonation)", desc: "Lên giọng cuối câu Yes/No, liệt kê, vế phụ; Hạ giọng câu trần thuật, Wh-questions, thông báo." },
        { icon: "⏸️", label: "Ngắt nghỉ (Pausing & Chunking)", desc: "Ngắt hơi đúng dấu câu (comma, period) và cụm tư duy (Meaning Groups), không ngắt vụn." }
      ]
    },
    practices: [
      {
        id: "practice_1",
        num: 1,
        badge: "Get Set • Text 1",
        title: "PRACTICE 01: Hội Chợ Quận (The County Fair)",
        trackInfo: "Collins Track 01-02.36 (Get Set - Text 1)",
        audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/collins_practice_county_fair.mp3",
        rawText: "Good afternoon everyone, and welcome to the county fair! It’s wonderful to have you here today as we celebrate the 120th anniversary of our city. We commemorate this day with great pride. Please make sure you visit the exhibits and game booths. Later today, there will be competitive events, such as our famous pie-baking contest. I strongly suggest that you get over to the pie table early, or there might not be anything left. It is also my pleasure to introduce you to our mayor, Mr. James Moon. Mr. Moon will lead us in singing our national anthem. Then, we’ll begin the festivities.",
        vietnameseTranslation: "Chào buổi chiều tất cả mọi người, và chào mừng quý vị đến với hội chợ quận! Thật tuyệt vời khi có sự hiện diện của quý vị hôm nay trong dịp kỷ niệm 120 năm thành lập thành phố của chúng ta. Chúng ta kỷ niệm ngày này với niềm tự hào sâu sắc. Quý vị hãy nhớ ghé thăm các khu trưng bày và những gian hàng trò chơi nhé. Cuối ngày hôm nay sẽ có các sự kiện thi đấu sôi nổi, chẳng hạn như cuộc thi nướng bánh pie nổi tiếng của chúng ta. Tôi đặc biệt khuyên quý vị nên đến khu vực bàn bánh pie thật sớm, kẻo sẽ không còn gì đâu đấy. Tôi cũng rất vinh hạnh được giới thiệu với quý vị ngài thị trưởng của chúng ta, ông James Moon. Ông Moon sẽ dẫn dắt chúng ta hát quốc ca. Sau đó, chúng ta sẽ chính thức khai mạc các hoạt động lễ hội.",
        markedDisplay: `Good afternoon everyone <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> and welcome to the county fair! <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> It’s wonderful to have you here today <span class="tone-pill-rise">↗</span> <span class="pause-pill-light">/</span> as we celebrate the 120th anniversary of our city. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> We commemorate this day <span class="pause-pill-light">/</span> with great pride. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> Please make sure you visit <span class="pause-pill-light">/</span> the exhibits <span class="tone-pill-rise">↗</span> and game booths. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> Later today <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> there will be competitive events, <span class="pause-pill-light">/</span> such as our famous pie-baking contest. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> I strongly suggest <span class="pause-pill-light">/</span> that you get over to the pie table early <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> or there might not be anything left. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> It is also my pleasure <span class="pause-pill-light">/</span> to introduce you to our mayor <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> Mr. James Moon. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> Mr. Moon will lead us <span class="pause-pill-light">/</span> in singing our national anthem. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> Then <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> we’ll begin the festivities. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`,
        chunkedSentences: [
          {
            text: "Good afternoon everyone ↗, | and welcome to the county fair! ↘",
            note: "Lời chào mở đầu lên giọng thân mật (everyone ↗), cụm chào mừng đọc liền mạch và hạ giọng dứt khoát ở cuối (county fair ↘).",
            speechText: "Good afternoon everyone, and welcome to the county fair!",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_1_sent_0.mp3",
            startTime: 12.20,
            endTime: 16.15,
            markedHtml: `Good afternoon everyone <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> and welcome to the county fair! <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "It’s wonderful to have you here today ↗ | as we celebrate the 120th anniversary of our city ↘",
            note: "Giữ trọn cụm ý mở đầu và lên giọng nhẹ ở 'today ↗' trước mệnh đề 'as we celebrate...'; đọc rõ số thứ tự '120th' (one hundred and twentieth /θ/) và hạ giọng cuối câu (city ↘).",
            speechText: "It's wonderful to have you here today as we celebrate the 120th anniversary of our city.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_1_sent_1.mp3",
            startTime: 16.50,
            endTime: 23.50,
            markedHtml: `It’s wonderful to have you here today <span class="tone-pill-rise">↗</span> <span class="pause-pill-light">/</span> as we celebrate the 120th anniversary of our city. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "We commemorate this day | with great pride ↘",
            note: "Giữ liền Động từ + Tân ngữ 'We commemorate this day', ngắt nhẹ trước cụm giới từ 'with great pride' và hạ giọng dứt khoát ở 'pride ↘'.",
            speechText: "We commemorate this day with great pride.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_1_sent_2.mp3",
            startTime: 23.95,
            endTime: 27.05,
            markedHtml: `We commemorate this day <span class="pause-pill-light">/</span> with great pride. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Please make sure you visit | the exhibits ↗ and game booths ↘",
            note: "Đọc liền cụm 'Please make sure you visit'; cặp danh từ liệt kê nâng giọng nhẹ ở 'exhibits ↗' và hạ giọng chốt ở 'game booths ↘'.",
            speechText: "Please make sure you visit the exhibits and game booths.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_1_sent_3.mp3",
            startTime: 27.70,
            endTime: 31.15,
            markedHtml: `Please make sure you visit <span class="pause-pill-light">/</span> the exhibits <span class="tone-pill-rise">↗</span> and game booths. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Later today ↗, | there will be competitive events, | such as our famous pie-baking contest ↘",
            note: "Trạng ngữ mở đầu 'Later today ↗' lên giọng dẫn dắt; giữ liền 'there will be competitive events' và cụm ví dụ 'such as our famous pie-baking contest ↘'.",
            speechText: "Later today, there will be competitive events, such as our famous pie-baking contest.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_1_sent_4.mp3",
            startTime: 31.65,
            endTime: 37.75,
            markedHtml: `Later today <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> there will be competitive events, <span class="pause-pill-light">/</span> such as our famous pie-baking contest. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "I strongly suggest | that you get over to the pie table early ↗, | or there might not be anything left ↘",
            note: "Lên giọng dở dang ở cuối vế cảnh báo (early ↗) trước liên từ 'or', giữ liền vế sau và hạ giọng dứt điểm ở 'left ↘'.",
            speechText: "I strongly suggest that you get over to the pie table early, or there might not be anything left.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_1_sent_5.mp3",
            startTime: 38.30,
            endTime: 45.05,
            markedHtml: `I strongly suggest <span class="pause-pill-light">/</span> that you get over to the pie table early <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> or there might not be anything left. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "It is also my pleasure | to introduce you to our mayor ↗, | Mr. James Moon ↘",
            note: "Giữ liền khối 'It is also my pleasure' và 'to introduce you to our mayor ↗' (lên giọng nhẹ tạo trang trọng), đọc tên riêng Mr. James Moon hạ giọng dứt khoát (Moon ↘).",
            speechText: "It is also my pleasure to introduce you to our mayor, Mr. James Moon.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_1_sent_6.mp3",
            startTime: 45.50,
            endTime: 51.00,
            markedHtml: `It is also my pleasure <span class="pause-pill-light">/</span> to introduce you to our mayor <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> Mr. James Moon. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Mr. Moon will lead us | in singing our national anthem ↘",
            note: "Không tách chủ ngữ ngắn khỏi động từ; ngắt 1 nhịp nhẹ sau 'lead us' và hạ giọng ở cụm 'national anthem ↘'.",
            speechText: "Mr. Moon will lead us in singing our national anthem.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_1_sent_7.mp3",
            startTime: 51.35,
            endTime: 54.75,
            markedHtml: `Mr. Moon will lead us <span class="pause-pill-light">/</span> in singing our national anthem. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Then ↗, | we’ll begin the festivities ↘",
            note: "Từ nối 'Then ↗' lên giọng nhẹ thu hút chú ý, giữ liền Động từ + Tân ngữ 'we’ll begin the festivities ↘'.",
            speechText: "Then, we'll begin the festivities.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_1_sent_8.mp3",
            startTime: 54.95,
            endTime: 57.70,
            markedHtml: `Then <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> we’ll begin the festivities. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          }
        ],
        vocabulary: [
          { word: "county fair", ipa: "/ˈkaʊnti fer/", pos: "n", meaning: "hội chợ của quận" },
          { word: "anniversary", ipa: "/ˌænɪˈvɝːsəri/", pos: "n", meaning: "ngày kỷ niệm" },
          { word: "commemorate", ipa: "/kəˈmeməreɪt/", pos: "v", meaning: "kỷ niệm, tưởng niệm" },
          { word: "pride", ipa: "/praɪd/", pos: "n", meaning: "niềm tự hào" },
          { word: "exhibit", ipa: "/ɪɡˈzɪbɪt/", pos: "n", meaning: "vật trưng bày, triển lãm" },
          { word: "booth", ipa: "/buːθ/", pos: "n", meaning: "gian hàng" },
          { word: "competitive", ipa: "/kəmˈpetətɪv/", pos: "adj", meaning: "mang tính thi đấu, cạnh tranh" },
          { word: "pie-baking contest", ipa: "/ˈpaɪ ˌbeɪkɪŋ ˈkɑːntest/", pos: "n", meaning: "cuộc thi làm bánh pie" },
          { word: "suggest", ipa: "/səˈdʒest/", pos: "v", meaning: "đề nghị, khuyên bảo" },
          { word: "mayor", ipa: "/ˈmeɪər/", pos: "n", meaning: "thị trưởng" },
          { word: "pleasure", ipa: "/ˈpleʒər/", pos: "n", meaning: "niềm vui, vinh hạnh" },
          { word: "national", ipa: "/ˈnæʃənəl/", pos: "adj", meaning: "thuộc quốc gia, dân tộc" },
          { word: "anthem", ipa: "/ˈænθəm/", pos: "n", meaning: "quốc ca" },
          { word: "festivities", ipa: "/fesˈtɪvətiz/", pos: "n", meaning: "lễ hội, hoạt động ăn mừng" }
        ]
      },
      {
        id: "practice_2",
        num: 2,
        badge: "Get Set • Text 2",
        title: "PRACTICE 02: Trung Tâm Thể Thao Mạo Hiểm (Extreme Sports Center)",
        trackInfo: "Collins Track 01-02.37 (Get Set - Text 2)",
        audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/collins_practice_extreme_sports.mp3",
        rawText: "Are you ready for an adventure? Extreme Sports Center offers the latest in adventurous outdoor sports—skydiving, hang gliding, scuba diving, or rock climbing. We can expedite the process of getting you a scuba diving permit and train you to dive in just a few intensive sessions. Our specialized training sessions with expert instructors will give you all the basics. We also organize packages for extreme sport vacations. So wherever you want to go, we’ll take you there! Go Extreme!",
        vietnameseTranslation: "Bạn đã sẵn sàng cho một chuyến phiêu lưu chưa? Trung Tâm Thể Thao Mạo Hiểm mang đến những bộ môn thể thao ngoài trời mạo hiểm mới nhất — nhảy dù, lượn diều, lặn biển có bình dưỡng khí hay leo núi đá. Chúng tôi có thể đẩy nhanh quy trình cấp giấy phép lặn biển cho bạn và huấn luyện bạn lặn thành thạo chỉ trong vài buổi học chuyên sâu. Các khóa đào tạo chuyên biệt cùng đội ngũ huấn luyện viên giàu kinh nghiệm của chúng tôi sẽ trang bị cho bạn toàn bộ kiến thức nền tảng. Chúng tôi cũng tổ chức các gói du lịch nghỉ dưỡng kết hợp thể thao mạo hiểm. Vì vậy, bất cứ nơi đâu bạn muốn đến, chúng tôi sẽ đưa bạn tới đó! Hãy chinh phục giới hạn cùng Go Extreme!",
        markedDisplay: `Are you ready for an adventure <span class="tone-pill-rise">↗</span>? <span class="pause-pill-heavy">//</span> Extreme Sports Center <span class="pause-pill-light">/</span> offers the latest in adventurous outdoor sports — <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> skydiving <span class="tone-pill-rise">↗</span>, hang gliding <span class="tone-pill-rise">↗</span>, scuba diving <span class="tone-pill-rise">↗</span>, or rock climbing. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> We can expedite the process <span class="pause-pill-light">/</span> of getting you a scuba diving permit <span class="tone-pill-rise">↗</span> <span class="pause-pill-light">/</span> and train you to dive <span class="pause-pill-light">/</span> in just a few intensive sessions. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> Our specialized training sessions <span class="pause-pill-light">/</span> with expert instructors <span class="pause-pill-light">/</span> will give you all the basics. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> We also organize packages <span class="pause-pill-light">/</span> for extreme sport vacations. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> So wherever you want to go <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> we’ll take you there! <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> Go Extreme! <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`,
        chunkedSentences: [
          {
            text: "Are you ready for an adventure ↗?",
            note: "Câu hỏi Yes/No ngắn đọc liền 1 hơi, không lên giọng quá sớm ở giữa câu; lên giọng rõ ở cuối (adventure ↗?).",
            speechText: "Are you ready for an adventure?",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_2_sent_0.mp3",
            startTime: 12.15,
            endTime: 14.20,
            markedHtml: `Are you ready for an adventure <span class="tone-pill-rise">↗</span>? <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Extreme Sports Center | offers the latest in adventurous outdoor sports — ↘ | skydiving ↗, hang gliding ↗, scuba diving ↗, or rock climbing ↘",
            note: "Giữ liền cụm vị ngữ trước dấu gạch ngang; quy tắc liệt kê kinh điển: 3 môn đầu lên giọng (↗), môn cuối cùng 'rock climbing ↘' hạ giọng kết chuỗi.",
            speechText: "Extreme Sports Center offers the latest in adventurous outdoor sports—skydiving, hang gliding, scuba diving, or rock climbing.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_2_sent_1.mp3",
            startTime: 14.50,
            endTime: 24.65,
            markedHtml: `Extreme Sports Center <span class="pause-pill-light">/</span> offers the latest in adventurous outdoor sports — <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> skydiving <span class="tone-pill-rise">↗</span>, hang gliding <span class="tone-pill-rise">↗</span>, scuba diving <span class="tone-pill-rise">↗</span>, or rock climbing. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "We can expedite the process | of getting you a scuba diving permit ↗ | and train you to dive | in just a few intensive sessions ↘",
            note: "Giữ liền Động từ + Tân ngữ ('expedite the process', 'getting you a scuba diving permit'); nâng nhẹ ở 'permit ↗' vì câu còn nối với 'and train you', hạ giọng dứt khoát ở 'intensive sessions ↘'.",
            speechText: "We can expedite the process of getting you a scuba diving permit and train you to dive in just a few intensive sessions.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_2_sent_2.mp3",
            startTime: 24.95,
            endTime: 33.30,
            markedHtml: `We can expedite the process <span class="pause-pill-light">/</span> of getting you a scuba diving permit <span class="tone-pill-rise">↗</span> <span class="pause-pill-light">/</span> and train you to dive <span class="pause-pill-light">/</span> in just a few intensive sessions. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Our specialized training sessions | with expert instructors | will give you all the basics ↘",
            note: "Cụm chủ ngữ dài tách nhẹ ở 'with expert instructors' (không hạ giọng); giữ liền cụm vị ngữ 'will give you all the basics ↘' và hạ giọng cuối câu.",
            speechText: "Our specialized training sessions with expert instructors will give you all the basics.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_2_sent_3.mp3",
            startTime: 33.65,
            endTime: 40.05,
            markedHtml: `Our specialized training sessions <span class="pause-pill-light">/</span> with expert instructors <span class="pause-pill-light">/</span> will give you all the basics. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "We also organize packages | for extreme sport vacations ↘",
            note: "Câu trần thuật tách 2 cụm gọn gàng, hạ giọng dứt khoát ở 'vacations ↘'.",
            speechText: "We also organize packages for extreme sport vacations.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_2_sent_4.mp3",
            startTime: 40.35,
            endTime: 44.30,
            markedHtml: `We also organize packages <span class="pause-pill-light">/</span> for extreme sport vacations. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "So wherever you want to go ↗, | we’ll take you there! ↘",
            note: "Mệnh đề phụ bắt đầu bằng 'wherever' lên giọng dở dang (↗), mệnh đề chính hạ giọng dứt khoát (↘).",
            speechText: "So wherever you want to go, we'll take you there!",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_2_sent_5.mp3",
            startTime: 44.65,
            endTime: 48.40,
            markedHtml: `So wherever you want to go <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> we’ll take you there! <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Go Extreme! ↘",
            note: "Khẩu hiệu (slogan) hạ giọng dứt khoát, tràn đầy năng lượng và quyết tâm.",
            speechText: "Go Extreme!",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_2_sent_6.mp3",
            startTime: 48.65,
            endTime: 50.40,
            markedHtml: `Go Extreme! <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          }
        ],
        vocabulary: [
          { word: "adventure", ipa: "/ədˈventʃər/", pos: "n", meaning: "cuộc phiêu lưu" },
          { word: "adventurous", ipa: "/ədˈventʃərəs/", pos: "adj", meaning: "mang tính mạo hiểm" },
          { word: "skydiving", ipa: "/ˈskaɪdaɪvɪŋ/", pos: "n", meaning: "nhảy dù" },
          { word: "hang gliding", ipa: "/ˈhæŋ ɡlaɪdɪŋ/", pos: "n", meaning: "lượn bằng diều lượn" },
          { word: "scuba diving", ipa: "/ˈskuːbə daɪvɪŋ/", pos: "n", meaning: "lặn biển có bình dưỡng khí" },
          { word: "rock climbing", ipa: "/ˈrɑːk klaɪmɪŋ/", pos: "n", meaning: "leo núi đá" },
          { word: "expedite", ipa: "/ˈekspədaɪt/", pos: "v", meaning: "đẩy nhanh, xúc tiến" },
          { word: "permit", ipa: "/ˈpɝːmɪt/", pos: "n", meaning: "giấy phép (nhấn âm 1)" },
          { word: "intensive", ipa: "/ɪnˈtensɪv/", pos: "adj", meaning: "chuyên sâu, cường độ cao" },
          { word: "specialized", ipa: "/ˈspeʃəlaɪzd/", pos: "adj", meaning: "chuyên biệt, chuyên môn hóa" },
          { word: "instructor", ipa: "/ɪnˈstrʌktər/", pos: "n", meaning: "người hướng dẫn, huấn luyện viên" },
          { word: "organize", ipa: "/ˈɔːrɡənaɪz/", pos: "v", meaning: "tổ chức" },
          { word: "vacation", ipa: "/veɪˈkeɪʃən/", pos: "n", meaning: "kỳ nghỉ" },
          { word: "basics", ipa: "/ˈbeɪsɪks/", pos: "n", meaning: "những điều cơ bản, kiến thức nền tảng" },
          { word: "latest", ipa: "/ˈleɪtɪst/", pos: "adj", meaning: "mới nhất, hiện đại nhất" },
          { word: "process", ipa: "/ˈprɑːses/", pos: "n", meaning: "quá trình, quy trình" },
          { word: "session", ipa: "/ˈseʃən/", pos: "n", meaning: "buổi học, phiên làm việc" },
          { word: "expert", ipa: "/ˈekspɝːt/", pos: "n/adj", meaning: "chuyên gia; có chuyên môn cao" }
        ]
      },
      {
        id: "practice_3",
        num: 3,
        badge: "Go for the TOEIC Test • Question 1",
        title: "PRACTICE 03: Khu Nghỉ Dưỡng & Spa Faraway (Faraway Spa and Resort)",
        trackInfo: "Collins Track 01-02.40 (Test Practice - Question 1)",
        audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/collins_practice_spa_resort.mp3",
        rawText: "Good day, everyone, and welcome to the Faraway Spa and Resort. We’d like to call your attention to a few important items. Make sure you register at the front desk and pick up your room keys and introductory packets. Next, you will receive a complimentary certificate for dinner at our gourmet restaurant. Dinner will be served at 6 p.m. and 8 p.m. In your room, you will find a robe, towels, and a gift basket of products, such as bath soaps and lotions. Please feel free to contact us if you have forgotten to bring any personal items with you. We hope you find your stay at Faraway Spa and Resort relaxing and enjoyable.",
        vietnameseTranslation: "Xin kính chào quý khách, và chào mừng quý khách đến với Khu Nghỉ Dưỡng & Spa Faraway. Chúng tôi xin lưu ý quý khách một vài thông tin quan trọng. Quý khách vui lòng làm thủ tục đăng ký tại quầy lễ tân, nhận chìa khóa phòng và bộ tài liệu giới thiệu. Tiếp theo, quý khách sẽ nhận được một phiếu ăn tối miễn phí tại nhà hàng ẩm thực cao cấp của chúng tôi. Bữa tối sẽ được phục vụ vào lúc 6 giờ tối và 8 giờ tối. Trong phòng nghỉ, quý khách sẽ thấy sẵn áo choàng tắm, khăn tắm cùng một giỏ quà tặng gồm các sản phẩm như xà phòng tắm và kem dưỡng da. Xin đừng ngần ngại liên hệ với chúng tôi nếu quý khách quên mang theo bất kỳ vật dụng cá nhân nào. Chúng tôi hy vọng quý khách sẽ có một kỳ nghỉ thật thư giãn và trọn vẹn tại Faraway Spa and Resort.",
        markedDisplay: `Good day, everyone <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> and welcome to the Faraway Spa and Resort. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> We’d like to call your attention <span class="pause-pill-light">/</span> to a few important items. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> Make sure you register at the front desk <span class="tone-pill-rise">↗</span> <span class="pause-pill-light">/</span> and pick up your room keys <span class="tone-pill-rise">↗</span> and introductory packets. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> Next <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> you will receive a complimentary certificate for dinner <span class="pause-pill-light">/</span> at our gourmet restaurant. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> Dinner will be served <span class="pause-pill-light">/</span> at 6 p.m. <span class="tone-pill-rise">↗</span> and 8 p.m. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> In your room <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> you will find a robe <span class="tone-pill-rise">↗</span>, towels <span class="tone-pill-rise">↗</span>, and a gift basket of products, <span class="pause-pill-light">/</span> such as bath soaps <span class="tone-pill-rise">↗</span> and lotions. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> Please feel free to contact us <span class="pause-pill-light">/</span> if you have forgotten to bring any personal items with you. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> We hope you find your stay at Faraway Spa and Resort <span class="pause-pill-light">/</span> relaxing <span class="tone-pill-rise">↗</span> and enjoyable. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`,
        chunkedSentences: [
          {
            text: "Good day, everyone ↗, | and welcome to the Faraway Spa and Resort ↘",
            note: "Lời chào mở đầu lên giọng nhẹ thân thiện, hiếu khách (everyone ↗) để dẫn vào vế sau; đọc liền 'welcome to the Faraway Spa and Resort ↘' và hạ giọng êm dịu.",
            speechText: "Good day, everyone, and welcome to the Faraway Spa and Resort.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_3_sent_0.mp3",
            startTime: 12.05,
            endTime: 16.65,
            markedHtml: `Good day, everyone <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> and welcome to the Faraway Spa and Resort. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "We’d like to call your attention | to a few important items ↘",
            note: "Đọc liền khối 'We’d like to call your attention', ngắt 1 nhịp nhẹ trước giới từ 'to' và hạ giọng dứt câu ở 'items ↘'.",
            speechText: "We'd like to call your attention to a few important items.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_3_sent_1.mp3",
            startTime: 17.00,
            endTime: 20.65,
            markedHtml: `We’d like to call your attention <span class="pause-pill-light">/</span> to a few important items. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Make sure you register at the front desk ↗ | and pick up your room keys ↗ and introductory packets ↘",
            note: "Chia câu mệnh lệnh ghép thành 2 cụm ý rõ ràng tại liên từ 'and'; nâng nhẹ ở 'front desk ↗' và 'room keys ↗', hạ giọng dứt khoát ở 'packets ↘'.",
            speechText: "Make sure you register at the front desk and pick up your room keys and introductory packets.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_3_sent_2.mp3",
            startTime: 21.05,
            endTime: 27.55,
            markedHtml: `Make sure you register at the front desk <span class="tone-pill-rise">↗</span> <span class="pause-pill-light">/</span> and pick up your room keys <span class="tone-pill-rise">↗</span> and introductory packets. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Next ↗, | you will receive a complimentary certificate for dinner | at our gourmet restaurant ↘",
            note: "Từ nối dẫn dắt 'Next ↗' lên giọng; giữ liền Động từ + Tân ngữ 'you will receive a complimentary certificate for dinner', ngắt nhẹ trước cụm địa điểm và hạ giọng ở 'restaurant ↘'.",
            speechText: "Next, you will receive a complimentary certificate for dinner at our gourmet restaurant.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_3_sent_3.mp3",
            startTime: 28.00,
            endTime: 34.35,
            markedHtml: `Next <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> you will receive a complimentary certificate for dinner <span class="pause-pill-light">/</span> at our gourmet restaurant. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Dinner will be served | at 6 p.m. ↗ and 8 p.m. ↘",
            note: "Chuỗi thời gian: mốc 1 (6 p.m. ↗) lên giọng, mốc 2 (8 p.m. ↘) hạ giọng.",
            speechText: "Dinner will be served at 6 p.m. and 8 p.m.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_3_sent_4.mp3",
            startTime: 34.85,
            endTime: 38.50,
            markedHtml: `Dinner will be served <span class="pause-pill-light">/</span> at 6 p.m. <span class="tone-pill-rise">↗</span> and 8 p.m. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "In your room ↗, | you will find a robe ↗, towels ↗, and a gift basket of products, | such as bath soaps ↗ and lotions ↘",
            note: "Quy tắc liệt kê kép: giữ liền 'you will find a robe', các món đồ đầu lên giọng (↗), giữ giọng sau 'products,' để dẫn sang cụm ví dụ 'such as bath soaps ↗ and lotions ↘'.",
            speechText: "In your room, you will find a robe, towels, and a gift basket of products, such as bath soaps and lotions.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_3_sent_5.mp3",
            startTime: 39.15,
            endTime: 47.40,
            markedHtml: `In your room <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> you will find a robe <span class="tone-pill-rise">↗</span>, towels <span class="tone-pill-rise">↗</span>, and a gift basket of products, <span class="pause-pill-light">/</span> such as bath soaps <span class="tone-pill-rise">↗</span> and lotions. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Please feel free to contact us | if you have forgotten to bring any personal items with you ↘",
            note: "Tách câu điều kiện thành 2 cụm tự nhiên tại liên từ 'if'; không cắt rời 'with you' ở cuối câu và hạ giọng trọn vẹn ở cuối.",
            speechText: "Please feel free to contact us if you have forgotten to bring any personal items with you.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_3_sent_6.mp3",
            startTime: 47.85,
            endTime: 53.55,
            markedHtml: `Please feel free to contact us <span class="pause-pill-light">/</span> if you have forgotten to bring any personal items with you. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "We hope you find your stay at Faraway Spa and Resort | relaxing ↗ and enjoyable ↘",
            note: "Đọc liền mệnh đề đầu đến tên riêng Resort rồi ngắt 1 nhịp nhẹ; cặp tính từ cuối nâng nhẹ ở 'relaxing ↗' và hạ giọng êm dịu kết bài ở 'enjoyable ↘'.",
            speechText: "We hope you find your stay at Faraway Spa and Resort relaxing and enjoyable.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_3_sent_7.mp3",
            startTime: 54.15,
            endTime: 59.50,
            markedHtml: `We hope you find your stay at Faraway Spa and Resort <span class="pause-pill-light">/</span> relaxing <span class="tone-pill-rise">↗</span> and enjoyable. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          }
        ],
        vocabulary: [
          { word: "attention", ipa: "/əˈtenʃən/", pos: "n", meaning: "sự chú ý" },
          { word: "register", ipa: "/ˈredʒɪstər/", pos: "v", meaning: "đăng ký, làm thủ tục" },
          { word: "front desk", ipa: "/ˌfrʌnt ˈdesk/", pos: "n", meaning: "quầy lễ tân" },
          { word: "introductory packet", ipa: "/ˌɪntrəˈdʌktəri ˈpækɪt/", pos: "n", meaning: "bộ tài liệu giới thiệu" },
          { word: "complimentary", ipa: "/ˌkɑːmpləˈmentəri/", pos: "adj", meaning: "miễn phí, tặng kèm" },
          { word: "certificate", ipa: "/sərˈtɪfɪkət/", pos: "n", meaning: "giấy chứng nhận, phiếu quà tặng" },
          { word: "gourmet restaurant", ipa: "/ɡʊrˈmeɪ ˈrestrɑːnt/", pos: "n", meaning: "nhà hàng ẩm thực cao cấp" },
          { word: "robe", ipa: "/roʊb/", pos: "n", meaning: "áo choàng tắm" },
          { word: "gift basket", ipa: "/ˈɡɪft ˌbæskɪt/", pos: "n", meaning: "giỏ quà tặng" },
          { word: "bath soap", ipa: "/ˈbæθ soʊp/", pos: "n", meaning: "xà phòng tắm" },
          { word: "lotion", ipa: "/ˈloʊʃən/", pos: "n", meaning: "kem dưỡng da" },
          { word: "personal item", ipa: "/ˈpɝːsənəl ˈaɪtəm/", pos: "n", meaning: "vật dụng cá nhân" },
          { word: "relaxing", ipa: "/rɪˈlæksɪŋ/", pos: "adj", meaning: "thư giãn, thoải mái" },
          { word: "enjoyable", ipa: "/ɪnˈdʒɔɪəbl/", pos: "adj", meaning: "thú vị, dễ chịu" }
        ]
      },
      {
        id: "practice_4",
        num: 4,
        badge: "Go for the TOEIC Test • Question 2",
        title: "PRACTICE 04: Thông Báo Sự Cố Xe Buýt (Mechanical Problems on Bus)",
        trackInfo: "Collins Track 01-02.41 (Test Practice - Question 2)",
        audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/collins_practice_bus_delay.mp3",
        rawText: "Could I have everyone’s attention, please? Due to mechanical problems, this bus will now be taken out of service. We apologize for any inconvenience this might cause you. Please exit the bus safely by using the front or back doors and stepping away from the side of the road. We have contacted the main bus depot, and a shuttle bus is presently en route to our location. The shuttle’s approximate arrival time is fifteen minutes. Again, we apologize for the delay and appreciate your patience. All connecting buses will be held at the station until our bus arrives. Are there any questions?",
        vietnameseTranslation: "Xin phép cho tôi được thu hút sự chú ý của tất cả hành khách. Do gặp sự cố kỹ thuật, chuyến xe buýt này sẽ phải tạm ngừng vận hành ngay bây giờ. Chúng tôi thành thật xin lỗi vì bất kỳ sự bất tiện nào có thể gây ra cho quý khách. Quý khách vui lòng xuống xe an toàn qua cửa trước hoặc cửa sau và đứng lùi xa khỏi lề đường. Chúng tôi đã liên hệ với bến xe chính và một xe buýt trung chuyển hiện đang trên đường đến vị trí của chúng ta. Thời gian xe trung chuyển dự kiến đến nơi là khoảng 15 phút. Một lần nữa, chúng tôi xin lỗi vì sự chậm trễ này và trân trọng cảm ơn sự kiên nhẫn của quý khách. Tất cả các chuyến xe buýt nối tuyến sẽ được giữ lại tại nhà ga cho đến khi xe của chúng ta đến nơi. Quý khách có câu hỏi nào không ạ?",
        markedDisplay: `Could I have everyone’s attention, please <span class="tone-pill-rise">↗</span>? <span class="pause-pill-heavy">//</span> Due to mechanical problems <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> this bus will now be taken out of service. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> We apologize for any inconvenience <span class="pause-pill-light">/</span> this might cause you. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> Please exit the bus safely <span class="pause-pill-light">/</span> by using the front or back doors <span class="tone-pill-rise">↗</span> <span class="pause-pill-light">/</span> and stepping away from the side of the road. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> We have contacted the main bus depot <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> and a shuttle bus is presently en route <span class="pause-pill-light">/</span> to our location. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> The shuttle’s approximate arrival time <span class="pause-pill-light">/</span> is fifteen minutes. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> Again <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> we apologize for the delay <span class="pause-pill-light">/</span> and appreciate your patience. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> All connecting buses will be held at the station <span class="pause-pill-light">/</span> until our bus arrives. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> Are there any questions <span class="tone-pill-rise">↗</span>? <span class="pause-pill-heavy">//</span>`,
        chunkedSentences: [
          {
            text: "Could I have everyone’s attention, please ↗?",
            note: "Lời kêu gọi sự chú ý lịch sự nơi công cộng: đọc liền 1 cụm ý và chỉ lên giọng ở cuối 'please ↗' (không lên giọng sớm ở 'attention').",
            speechText: "Could I have everyone's attention, please?",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_4_sent_0.mp3",
            startTime: 11.85,
            endTime: 14.10,
            markedHtml: `Could I have everyone’s attention, please <span class="tone-pill-rise">↗</span>? <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Due to mechanical problems ↗, | this bus will now be taken out of service ↘",
            note: "Cụm giới từ chỉ nguyên nhân 'Due to...' lên giọng (↗), mệnh đề chính hạ giọng dứt khoát ở 'service ↘'.",
            speechText: "Due to mechanical problems, this bus will now be taken out of service.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_4_sent_1.mp3",
            startTime: 14.65,
            endTime: 19.45,
            markedHtml: `Due to mechanical problems <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> this bus will now be taken out of service. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "We apologize for any inconvenience | this might cause you ↘",
            note: "Giữ liền cụm cố định 'We apologize for any inconvenience', ngắt 1 nhịp nhẹ trước mệnh đề phụ và hạ giọng ở 'cause you ↘'.",
            speechText: "We apologize for any inconvenience this might cause you.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_4_sent_2.mp3",
            startTime: 19.85,
            endTime: 23.60,
            markedHtml: `We apologize for any inconvenience <span class="pause-pill-light">/</span> this might cause you. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Please exit the bus safely | by using the front or back doors ↗ | and stepping away from the side of the road ↘",
            note: "Chia 2 hành động an toàn song song; nâng nhẹ ở 'doors ↗' trước liên từ 'and', đọc liền cụm 'stepping away from the side of the road ↘'.",
            speechText: "Please exit the bus safely by using the front or back doors and stepping away from the side of the road.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_4_sent_3.mp3",
            startTime: 24.15,
            endTime: 31.50,
            markedHtml: `Please exit the bus safely <span class="pause-pill-light">/</span> by using the front or back doors <span class="tone-pill-rise">↗</span> <span class="pause-pill-light">/</span> and stepping away from the side of the road. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "We have contacted the main bus depot ↗, | and a shuttle bus is presently en route | to our location ↘",
            note: "Giữ liền Động từ + Tân ngữ 'contacted the main bus depot ↗,' trước liên từ 'and'; lưu ý 'depot' đọc /ˈdiːpoʊ/ (câm chữ t), 'en route' đọc /ˌɑːn ˈruːt/.",
            speechText: "We have contacted the main bus depot, and a shuttle bus is presently en route to our location.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_4_sent_4.mp3",
            startTime: 32.10,
            endTime: 38.40,
            markedHtml: `We have contacted the main bus depot <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> and a shuttle bus is presently en route <span class="pause-pill-light">/</span> to our location. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "The shuttle’s approximate arrival time | is fifteen minutes ↘",
            note: "Ngắt 1 nhịp nhẹ sau cụm chủ ngữ dài; theo quy tắc dịch chuyển trọng âm (Stress Shift), khi 'fifteen' đứng trước danh từ ('fifteen minutes') trọng âm chuyển về âm đầu /ˈfɪf.tiːn ˈmɪn.ɪts/ — chỉ cần kéo dài nguyên âm /iː/ và bật rõ âm /n/ cuối để phân biệt với 'fifty'.",
            speechText: "The shuttle's approximate arrival time is fifteen minutes.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_4_sent_5.mp3",
            startTime: 39.15,
            endTime: 42.80,
            markedHtml: `The shuttle’s approximate arrival time <span class="pause-pill-light">/</span> is fifteen minutes. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Again ↗, | we apologize for the delay | and appreciate your patience ↘",
            note: "Từ chuyển tiếp 'Again ↗' lên giọng; giữ liền từng cặp Động từ + Tân ngữ ('apologize for the delay', 'appreciate your patience ↘') để câu trôi chảy.",
            speechText: "Again, we apologize for the delay and appreciate your patience.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_4_sent_6.mp3",
            startTime: 43.15,
            endTime: 47.95,
            markedHtml: `Again <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> we apologize for the delay <span class="pause-pill-light">/</span> and appreciate your patience. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "All connecting buses will be held at the station | until our bus arrives ↘",
            note: "Tách câu phức thành 2 cụm ý rõ ràng giữa mệnh đề chính và mệnh đề thời gian 'until our bus arrives ↘'.",
            speechText: "All connecting buses will be held at the station until our bus arrives.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_4_sent_7.mp3",
            startTime: 48.40,
            endTime: 53.15,
            markedHtml: `All connecting buses will be held at the station <span class="pause-pill-light">/</span> until our bus arrives. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Are there any questions ↗?",
            note: "Câu hỏi Yes/No kết thúc đoạn văn bắt buộc lên giọng rõ (↗) ở 'questions'.",
            speechText: "Are there any questions?",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_4_sent_8.mp3",
            startTime: 53.35,
            endTime: 54.80,
            markedHtml: `Are there any questions <span class="tone-pill-rise">↗</span>? <span class="pause-pill-heavy">//</span>`
          }
        ],
        vocabulary: [
          { word: "mechanical problem", ipa: "/məˈkænɪkəl ˈprɑːbləm/", pos: "n", meaning: "sự cố kỹ thuật, trục trặc máy móc" },
          { word: "take out of service", ipa: "/teɪk aʊt əv ˈsɝːvɪs/", pos: "v phr", meaning: "ngừng hoạt động, đưa ra khỏi luồng tuyến" },
          { word: "apologize", ipa: "/əˈpɑːlədʒaɪz/", pos: "v", meaning: "xin lỗi" },
          { word: "inconvenience", ipa: "/ˌɪnkənˈviːniəns/", pos: "n", meaning: "sự bất tiện, phiền toái" },
          { word: "exit", ipa: "/ˈeɡzɪt/", pos: "v", meaning: "rời khỏi, thoát ra" },
          { word: "bus depot", ipa: "/ˈbʌs ˌdiːpoʊ/", pos: "n", meaning: "bến xe, trạm tập kết xe buýt" },
          { word: "shuttle bus", ipa: "/ˈʃʌtl bʌs/", pos: "n", meaning: "xe buýt trung chuyển" },
          { word: "en route", ipa: "/ˌɑːn ˈruːt/", pos: "adj/adv", meaning: "đang trên đường đi" },
          { word: "approximate", ipa: "/əˈprɑːksɪmət/", pos: "adj", meaning: "xấp xỉ, ước tính" },
          { word: "delay", ipa: "/dɪˈleɪ/", pos: "n", meaning: "sự chậm trễ, hoãn lại" },
          { word: "patience", ipa: "/ˈpeɪʃəns/", pos: "n", meaning: "sự kiên nhẫn" },
          { word: "connecting bus", ipa: "/kəˈnektɪŋ bʌs/", pos: "n", meaning: "xe buýt nối tuyến" },
          { word: "station", ipa: "/ˈsteɪʃən/", pos: "n", meaning: "nhà ga, trạm trung chuyển" },
          { word: "arrive", ipa: "/əˈraɪv/", pos: "v", meaning: "đến nơi" }
        ]
      },
      {
        id: "practice_5",
        num: 5,
        badge: "Get Ready • Text 1",
        title: "PRACTICE 05: Hội Nghị Đào Tạo Tiếp Thị (New Marketers Conference)",
        trackInfo: "Collins Track 01-02.32 (Get Ready - Text 1)",
        audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/collins_practice_yorktown_conference.mp3",
        rawText: "Welcome to sunny Yorktown and thank you for joining us today at our first national New Marketers training conference. Please make sure to check in at the booth so that we can record your attendance. The trainers will be on hand to conduct tours of the facilities. You will be given a training handbook and a new employee packet. At the end of today’s training session, we’ll be handing out surveys. Does anyone have any questions?",
        vietnameseTranslation: "Chào mừng quý vị đến với thành phố Yorktown tràn ngập nắng ấm và cảm ơn quý vị đã tham gia cùng chúng tôi hôm nay tại hội nghị đào tạo Toàn quốc dành cho Nhân viên Tiếp thị Mới lần đầu tiên. Xin vui lòng điểm danh tại quầy đăng ký để chúng tôi ghi nhận sự có mặt của quý vị. Các giảng viên sẽ luôn có mặt sẵn sàng để hướng dẫn tham quan cơ sở vật chất. Quý vị sẽ được phát một cuốn sổ tay đào tạo cùng bộ tài liệu dành cho nhân viên mới. Vào cuối buổi tập huấn hôm nay, chúng tôi sẽ phát phiếu khảo sát. Có ai có câu hỏi nào không ạ?",
        markedDisplay: `Welcome to sunny Yorktown <span class="tone-pill-rise">↗</span> <span class="pause-pill-light">/</span> and thank you for joining us today <span class="pause-pill-light">/</span> at our first national New Marketers training conference. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> Please make sure to check in at the booth <span class="tone-pill-rise">↗</span> <span class="pause-pill-light">/</span> so that we can record your attendance. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> The trainers will be on hand <span class="pause-pill-light">/</span> to conduct tours of the facilities. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> You will be given a training handbook <span class="tone-pill-rise">↗</span> <span class="pause-pill-light">/</span> and a new employee packet. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> At the end of today’s training session <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> we’ll be handing out surveys. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> Does anyone have any questions <span class="tone-pill-rise">↗</span>? <span class="pause-pill-heavy">//</span>`,
        chunkedSentences: [
          {
            text: "Welcome to sunny Yorktown ↗ | and thank you for joining us today | at our first national New Marketers training conference ↘",
            note: "Lời chào mở đầu nâng giọng thân thiện ở 'Yorktown ↗'; lưu ý âm /θ/ trong 'thank you', âm /ʃ/ (sh) trong 'national' /ˈnæʃənəl/, trọng âm âm 1 ở 'Marketers' và 'conference' (âm /s/ cuối).",
            speechText: "Welcome to sunny Yorktown and thank you for joining us today at our first national New Marketers training conference.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_5_sent_0.mp3",
            startTime: 11.45,
            endTime: 19.35,
            markedHtml: `Welcome to sunny Yorktown <span class="tone-pill-rise">↗</span> <span class="pause-pill-light">/</span> and thank you for joining us today <span class="pause-pill-light">/</span> at our first national New Marketers training conference. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Please make sure to check in at the booth ↗ | so that we can record your attendance ↘",
            note: "Nâng nhẹ cuối vế 1 ở 'booth ↗' (rõ âm /θ/ cuối); lưu ý động từ 'record' nhấn âm 2 /rɪˈkɔːrd/ (khác danh từ /ˈrekərd/), 'attendance' nhấn âm 2 /əˈtendəns/.",
            speechText: "Please make sure to check in at the booth so that we can record your attendance.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_5_sent_1.mp3",
            startTime: 19.90,
            endTime: 24.30,
            markedHtml: `Please make sure to check in at the booth <span class="tone-pill-rise">↗</span> <span class="pause-pill-light">/</span> so that we can record your attendance. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "The trainers will be on hand | to conduct tours of the facilities ↘",
            note: "Ngắt 1 nhịp nhẹ trước cụm mục đích 'to conduct...'; động từ 'conduct' nhấn âm 2 /kənˈdʌkt/, 'facilities' nhấn âm 2 /fəˈsɪlətiz/ và hạ giọng cuối câu.",
            speechText: "The trainers will be on hand to conduct tours of the facilities.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_5_sent_2.mp3",
            startTime: 24.75,
            endTime: 28.25,
            markedHtml: `The trainers will be on hand <span class="pause-pill-light">/</span> to conduct tours of the facilities. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "You will be given a training handbook ↗ | and a new employee packet ↘",
            note: "Liệt kê 2 vật phẩm: nâng giọng nhẹ ở 'handbook ↗' (nhấn âm 1), hạ giọng chốt ở 'packet ↘' (nhấn âm 1); lưu ý 'employee' nhấn âm 2 /ɪmˈplɔɪ.iː/.",
            speechText: "You will be given a training handbook and a new employee packet.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_5_sent_3.mp3",
            startTime: 28.75,
            endTime: 32.40,
            markedHtml: `You will be given a training handbook <span class="tone-pill-rise">↗</span> <span class="pause-pill-light">/</span> and a new employee packet. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "At the end of today’s training session ↗, | we’ll be handing out surveys ↘",
            note: "Cụm thời gian mở đầu lên giọng nhẹ ở 'session ↗' (âm /ʃ/ sh trong 'session' /ˈseʃən/); danh từ 'surveys' nhấn âm 1 /ˈsɝːveɪz/ và hạ giọng dứt câu.",
            speechText: "At the end of today's training session, we'll be handing out surveys.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_5_sent_4.mp3",
            startTime: 33.05,
            endTime: 37.20,
            markedHtml: `At the end of today’s training session <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> we’ll be handing out surveys. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Does anyone have any questions ↗?",
            note: "Câu hỏi Yes/No kết bài lên giọng rõ ở cuối (questions ↗?); lưu ý âm /tʃ/ (ch) trong 'questions' /ˈkwestʃənz/ và nhấn âm 1 ở 'anyone'.",
            speechText: "Does anyone have any questions?",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_5_sent_5.mp3",
            startTime: 37.70,
            endTime: 39.40,
            markedHtml: `Does anyone have any questions <span class="tone-pill-rise">↗</span>? <span class="pause-pill-heavy">//</span>`
          }
        ],
        vocabulary: [
          { word: "national", ipa: "/ˈnæʃənəl/", pos: "adj", meaning: "thuộc quốc gia, toàn quốc (chú ý âm /ʃ/)" },
          { word: "marketer", ipa: "/ˈmɑːrkətər/", pos: "n", meaning: "nhân viên tiếp thị" },
          { word: "conference", ipa: "/ˈkɑːnfərəns/", pos: "n", meaning: "hội nghị, hội thảo (âm /s/ cuối)" },
          { word: "check in", ipa: "/tʃek ˈɪn/", pos: "v phr", meaning: "làm thủ tục đăng ký, điểm danh" },
          { word: "booth", ipa: "/buːθ/", pos: "n", meaning: "quầy, gian hàng (âm /θ/ cuối)" },
          { word: "record", ipa: "/rɪˈkɔːrd/", pos: "v", meaning: "ghi nhận, ghi chép (động từ nhấn âm 2)" },
          { word: "attendance", ipa: "/əˈtendəns/", pos: "n", meaning: "sự có mặt, điểm danh" },
          { word: "on hand", ipa: "/ɑːn ˈhænd/", pos: "phr", meaning: "có mặt sẵn sàng hỗ trợ" },
          { word: "conduct", ipa: "/kənˈdʌkt/", pos: "v", meaning: "tiến hành, hướng dẫn (động từ nhấn âm 2)" },
          { word: "facilities", ipa: "/fəˈsɪlətiz/", pos: "n", meaning: "cơ sở vật chất, trang thiết bị" },
          { word: "handbook", ipa: "/ˈhændbʊk/", pos: "n", meaning: "sổ tay hướng dẫn" },
          { word: "employee", ipa: "/ɪmˈplɔɪ.iː/", pos: "n", meaning: "nhân viên" },
          { word: "training session", ipa: "/ˈtreɪnɪŋ ˈseʃən/", pos: "n", meaning: "buổi tập huấn, phiên đào tạo (âm /ʃ/)" },
          { word: "survey", ipa: "/ˈsɝːveɪ/", pos: "n", meaning: "bảng khảo sát (danh từ nhấn âm 1)" }
        ]
      },
      {
        id: "practice_6",
        num: 6,
        badge: "Get Ready • Text 2",
        title: "PRACTICE 06: Dịch Vụ Tìm Chỗ Đậu Xe (Stop and Park)",
        trackInfo: "Collins Track 01-02.33 (Get Ready - Text 2)",
        audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/collins_practice_stop_and_park.mp3",
        rawText: "Have you ever been late for work or an appointment because you couldn’t find a parking space? If you said yes, then Stop and Park is the answer to all your parking problems. Just call us or go online and tell us your car size and model, give us the address of your destination, and your estimated time of arrival. We’ll find a parking space for your car within walking distance and hold it for you until you arrive. For your parking needs, Stop and Park is your best bet!",
        vietnameseTranslation: "Bạn đã bao giờ bị trễ làm hay trễ hẹn chỉ vì không thể tìm được chỗ đậu xe chưa? Nếu câu trả lời là có, thì Stop and Park chính là giải pháp cho mọi rắc rối về chỗ đậu xe của bạn. Chỉ cần gọi điện cho chúng tôi hoặc truy cập trực tuyến và cho biết kích cỡ cùng đời xe của bạn, cung cấp địa chỉ điểm đến và thời gian dự kiến tới nơi. Chúng tôi sẽ tìm một chỗ đậu xe cho bạn trong phạm vi có thể đi bộ được và giữ chỗ sẵn cho đến khi bạn đến. Với mọi nhu cầu đậu xe của bạn, Stop and Park là lựa chọn đáng tin cậy nhất!",
        markedDisplay: `Have you ever been late for work or an appointment <span class="pause-pill-light">/</span> because you couldn’t find a parking space <span class="tone-pill-rise">↗</span>? <span class="pause-pill-heavy">//</span> If you said yes <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> then Stop and Park is the answer <span class="pause-pill-light">/</span> to all your parking problems. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> Just call us or go online <span class="pause-pill-light">/</span> and tell us your car size and model <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> give us the address of your destination <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> and your estimated time of arrival. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> We’ll find a parking space for your car within walking distance <span class="tone-pill-rise">↗</span> <span class="pause-pill-light">/</span> and hold it for you until you arrive. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span> For your parking needs <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> Stop and Park is your best bet! <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`,
        chunkedSentences: [
          {
            text: "Have you ever been late for work or an appointment | because you couldn’t find a parking space ↗?",
            note: "Câu hỏi Yes/No mở bài lên giọng rõ ở cuối 'parking space ↗?'; lưu ý 'appointment' nhấn âm 2 /əˈpɔɪntmənt/ và phát âm rõ âm /r/ trong 'parking' (không nhầm với /l/).",
            speechText: "Have you ever been late for work or an appointment because you couldn't find a parking space?",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_6_sent_0.mp3",
            startTime: 11.00,
            endTime: 16.25,
            markedHtml: `Have you ever been late for work or an appointment <span class="pause-pill-light">/</span> because you couldn’t find a parking space <span class="tone-pill-rise">↗</span>? <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "If you said yes ↗, | then Stop and Park is the answer | to all your parking problems ↘",
            note: "Mệnh đề điều kiện 'If you said yes ↗,' lên giọng dẫn dắt; lưu ý từ 'answer' có chữ 'w' câm (/ˈænsər/), 'problems' nhấn âm 1 và hạ giọng dứt câu.",
            speechText: "If you said yes, then Stop and Park is the answer to all your parking problems.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_6_sent_1.mp3",
            startTime: 16.70,
            endTime: 22.65,
            markedHtml: `If you said yes <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> then Stop and Park is the answer <span class="pause-pill-light">/</span> to all your parking problems. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "Just call us or go online | and tell us your car size and model ↗, | give us the address of your destination ↗, | and your estimated time of arrival ↘",
            note: "Chuỗi liệt kê 3 thông tin: lên giọng ở 'model ↗,' và 'destination ↗,' (âm /ʃ/ sh), chốt hạ giọng ở 'arrival ↘' (chú ý phát âm /r/ rồi đến /l/ trong 'arrival' /əˈraɪvəl/, 'estimated' nhấn âm 1).",
            speechText: "Just call us or go online and tell us your car size and model, give us the address of your destination, and your estimated time of arrival.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_6_sent_2.mp3",
            startTime: 23.25,
            endTime: 33.80,
            markedHtml: `Just call us or go online <span class="pause-pill-light">/</span> and tell us your car size and model <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> give us the address of your destination <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> and your estimated time of arrival. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "We’ll find a parking space for your car within walking distance ↗ | and hold it for you until you arrive ↘",
            note: "Chia câu ghép thành 2 cụm ý rõ ràng tại liên từ 'and'; lưu ý 'distance' nhấn âm 1 /ˈdɪstəns/, 'arrive' nhấn âm 2 /əˈraɪv/ (phát âm chuẩn /r/, tránh nhầm /l/).",
            speechText: "We'll find a parking space for your car within walking distance and hold it for you until you arrive.",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_6_sent_3.mp3",
            startTime: 34.20,
            endTime: 41.15,
            markedHtml: `We’ll find a parking space for your car within walking distance <span class="tone-pill-rise">↗</span> <span class="pause-pill-light">/</span> and hold it for you until you arrive. <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          },
          {
            text: "For your parking needs ↗, | Stop and Park is your best bet! ↘",
            note: "Cụm giới từ mở đầu 'For your parking needs ↗,' lên giọng tạo điểm nhấn, chốt slogan quảng cáo đầy thuyết phục ở 'best bet! ↘'.",
            speechText: "For your parking needs, Stop and Park is your best bet!",
            audioUrl: "https://englishwithmsnguyet-dev.github.io/pronunciation/audio/collins/sentences/practice_6_sent_4.mp3",
            startTime: 41.75,
            endTime: 46.05,
            markedHtml: `For your parking needs <span class="tone-pill-rise">↗</span>, <span class="pause-pill-light">/</span> Stop and Park is your best bet! <span class="tone-pill-fall">↘</span> <span class="pause-pill-heavy">//</span>`
          }
        ],
        vocabulary: [
          { word: "appointment", ipa: "/əˈpɔɪntmənt/", pos: "n", meaning: "cuộc hẹn" },
          { word: "parking space", ipa: "/ˈpɑːrkɪŋ speɪs/", pos: "n", meaning: "chỗ đậu xe (rõ âm /r/)" },
          { word: "answer", ipa: "/ˈænsər/", pos: "n", meaning: "câu trả lời, giải pháp (câm chữ w)" },
          { word: "problem", ipa: "/ˈprɑːbləm/", pos: "n", meaning: "vấn đề, rắc rối" },
          { word: "go online", ipa: "/ɡoʊ ˈɑːnlaɪn/", pos: "v phr", meaning: "truy cập trực tuyến" },
          { word: "model", ipa: "/ˈmɑːdl/", pos: "n", meaning: "mẫu xe, đời xe" },
          { word: "address", ipa: "/ˈædres/", pos: "n", meaning: "địa chỉ" },
          { word: "destination", ipa: "/ˌdestɪˈneɪʃən/", pos: "n", meaning: "điểm đến (âm /ʃ/)" },
          { word: "estimated", ipa: "/ˈestɪmeɪtɪd/", pos: "adj", meaning: "ước tính, dự kiến" },
          { word: "arrival", ipa: "/əˈraɪvəl/", pos: "n", meaning: "sự đến nơi (âm /r/ trước /l/)" },
          { word: "walking distance", ipa: "/ˈwɔːkɪŋ ˈdɪstəns/", pos: "n", meaning: "khoảng cách đi bộ được" },
          { word: "hold", ipa: "/hoʊld/", pos: "v", meaning: "giữ chỗ" },
          { word: "arrive", ipa: "/əˈraɪv/", pos: "v", meaning: "đến nơi (rõ âm /r/)" },
          { word: "best bet", ipa: "/best bet/", pos: "n phr", meaning: "lựa chọn tốt nhất, đáng tin cậy nhất" }
        ]
      }
    ]
  }
};
