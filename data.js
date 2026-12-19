// Dữ liệu trọn bộ 18 câu hỏi Giáo dục chính trị — Sắp xếp chuẩn theo Chương trình môn học (Chương 1 → Chương 9)

const CATEGORIES = [
  { id: "all", name: "Tất cả (18 câu)" },
  { id: "c1", name: "Chương 1: CN Mác – Lênin" },
  { id: "c2", name: "Chương 2: Tư tưởng HCM" },
  { id: "c3", name: "Chương 3: Thành tựu của Đảng" },
  { id: "c4", name: "Chương 4: Đặc trưng CNXH" },
  { id: "c5", name: "Chương 5: Phát triển KT-XH" },
  { id: "c6", name: "Chương 6: Quốc phòng – An ninh" },
  { id: "c7", name: "Chương 7: Nhà nước pháp quyền" },
  { id: "c8", name: "Chương 8: Đại đoàn kết dân tộc" },
  { id: "c9", name: "Chương 9: Công dân & Lao động tốt" }
];

const QUESTIONS = [
// ==================== CÂU 1 ====================
  {
    id: 1,
    cat: "c1",
    catLabel: "Chương 1: Khái quát về chủ nghĩa Mác – Lênin",
    question: "Trình bày khái niệm và nguồn gốc hình thành của Chủ nghĩa Mác - Lênin? Liên hệ trách nhiệm bản thân trong việc học tập.",
    formula: "Khái niệm (0.5đ) + 4 Nguồn gốc (4-3-3-2)",
    intro: {
      kw: "Nền tảng tư tưởng → Dẫn vào Khái niệm & Nguồn gốc",
      detail: ": Chủ nghĩa Mác - Lênin là nền tảng tư tưởng, kim chỉ nam cho hành động của Đảng và cách mạng Việt Nam. Để hiểu rõ giá trị khoa học của học thuyết này và xác định trách nhiệm học tập của bản thân, sau đây tôi xin trình bày khái niệm và nguồn gốc hình thành của Chủ nghĩa Mác - Lênin."
    },
    coreScore: "3.5đ",
    groups: [
      {
        title: "2.1. Khái niệm Chủ nghĩa Mác - Lênin",
        score: "0.5đ",
        theme: "blue",
        items: [
          { pts: "0.5đ", kw: "Hệ thống lý luận thống nhất (3 bộ phận)", detail: ": Cấu thành từ Triết học Mác - Lênin, Kinh tế chính trị học Mác - Lênin và Chủ nghĩa xã hội khoa học; là hệ thống lý luận khoa học thống nhất về mục tiêu, con đường, biện pháp, lực lượng giải phóng GCCN, giải phóng xã hội, giải phóng con người, xây dựng thành công CNXH và CNCS." }
        ]
      },
      {
        title: "2.2. Nguồn gốc hình thành (Công thức 4 - 3 - 3 - 2)",
        score: "3.0đ",
        theme: "green",
        items: [
          { pts: "0.25đ", kw: "KT-XH (1): Đại công nghiệp TBCN", detail: ": Nền đại công nghiệp TBCN giữa thế kỷ XIX phát triển mạnh ở nhiều nước Tây Âu." },
          { pts: "0.25đ", kw: "KT-XH (2): GCCN ra đời độc lập", detail: ": Sự ra đời và phát triển của giai cấp công nhân với tính cách là lực lượng chính trị độc lập là nhân tố quan trọng." },
          { pts: "0.25đ", kw: "KT-XH (3): Mâu thuẫn TS - GCCN gay gắt", detail: ": Về mặt xã hội, mâu thuẫn giữa giai cấp tư sản và giai cấp công nhân đã trở nên rất gay gắt." },
          { pts: "0.25đ", kw: "KT-XH (4): Đấu tranh thất bại → cần lý luận", detail: ": Các cuộc đấu tranh của GCCN nổ ra nhưng đều thất bại, yêu cầu khách quan cần có 1 học thuyết dẫn đường đi đến thắng lợi." },
          { pts: "0.75đ", kw: "Tư tưởng lý luận (3 nguồn)", detail: ": Triết học cổ điển Đức (0.25đ); Kinh tế chính trị cổ điển Anh (0.25đ); Chủ nghĩa xã hội không tưởng Pháp (0.25đ)." },
          { pts: "0.75đ", kw: "Khoa học tự nhiên (3 phát minh)", detail: ": Thuyết tiến hóa của Đác-uyn 1859 (0.25đ); Thuyết bảo toàn và chuyển hóa năng lượng của Lômônôxốp 1845 (0.25đ); Học thuyết tế bào của các nhà khoa học Đức 1882 (0.25đ)." },
          { pts: "0.5đ", kw: "Nhân tố chủ quan (2 ý)", detail: ": C.Mác (1818-1883) & Ph.Ăngghen (1820-1895) là những thiên tài trên nhiều lĩnh vực (0.25đ); đi sâu nghiên cứu XH TBCN, kế thừa phát triển tiền đề lý luận, khoa học, phát hiện sứ mệnh lịch sử toàn thế giới của GCCN (0.25đ)." }
        ]
      }
    ],
    lienHeScore: "1.0đ",
    lienHeStep1Lead: "Trong bối cảnh hiện nay, để giữ vững và vận dụng sáng tạo Chủ nghĩa Mác - Lênin vào thực tiễn xây dựng đất nước, Đảng ta đã ban hành nhiều văn kiện quan trọng, tiêu biểu là:",
    lienHeResolutions: [
      { tag: "Nghị quyết số 35-NQ/TW ngày 22/10/2018 của Bộ Chính trị", kw: "về tăng cường bảo vệ nền tảng tư tưởng của Đảng, đấu tranh phản bác các quan điểm sai trái, thù địch trong tình hình mới", detail: " — Tăng cường bảo vệ Chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh, đấu tranh phản bác các quan điểm sai trái, thù địch trong tình hình mới." },
      { tag: "Chỉ thị số 07-CT/TW ngày 13/07/2026 của Bộ Chính trị", kw: "về đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh trong giai đoạn phát triển mới", detail: " — Gắn lý luận với thực hành, đổi mới sáng tạo trong giai đoạn phát triển mới." }
    ],
    lienHeStep2Lead: "Từ những yêu cầu đó, là sinh viên ngành Dược, bản thân tôi xác định rõ trách nhiệm trong việc học tập như sau:",
    lienHeStudent: [
      { kw: "Học tập nghiêm túc, có phương pháp", detail: ": Nắm chắc kiến thức cốt lõi các môn lý luận chính trị kết hợp với chuyên môn dược học, tránh học vẹt, học đối phó." },
      { kw: "Bản lĩnh chính trị vững vàng", detail: ": Tỉnh táo nhận diện, không chia sẻ thông tin xấu độc, xuyên tạc trên mạng xã hội; kiên định mục tiêu độc lập dân tộc và CNXH." },
      { kw: "Vận dụng vào rèn luyện y đức, đạo đức nghề dược", detail: ": Lấy tư duy khoa học, biện chứng để học tập, nghiên cứu và tận tâm tư vấn, hướng dẫn sử dụng thuốc an toàn, hợp lý cho nhân dân." }
    ],
    conclusion: {
      kw: "Khẳng định giá trị & quyết tâm học tập",
      detail: ": Chủ nghĩa Mác - Lênin ra đời là tất yếu lịch sử, có giá trị khoa học và cách mạng bền vững; mỗi sinh viên cần tích cực học tập, vận dụng để hoàn thiện bản thân và cống hiến cho Tổ quốc."
    }
  },

// ==================== CÂU 2 ====================
  {
    id: 2,
    cat: "c1",
    catLabel: "Chương 1: Khái quát về chủ nghĩa Mác – Lênin",
    question: "Nêu các quy luật cơ bản của Phép biện chứng duy vật? Phân tích quy luật từ những sự thay đổi về lượng dẫn đến sự thay đổi về chất và ngược lại? Liên hệ bản thân.",
    formula: "3 Quy luật cơ bản (0.75đ) + 5 ý Phân tích Lượng-Chất (2.5đ)",
    intro: {
      kw: "Phương pháp luận khoa học → Dẫn vào 3 Quy luật & Quy luật Lượng-Chất",
      detail: ": Phép biện chứng duy vật là hạt nhân lý luận của thế giới quan và phương pháp luận khoa học, giúp con người nhận thức đúng quy luật vận động của sự vật. Sau đây tôi xin nêu các quy luật cơ bản và phân tích sâu quy luật Lượng – Chất cùng liên hệ bản thân."
    },
    coreScore: "3.25đ",
    groups: [
      {
        title: "2.1. Ba quy luật cơ bản của Phép biện chứng duy vật",
        score: "0.75đ",
        theme: "blue",
        items: [
          { pts: "0.25đ", kw: "1. Quy luật Lượng – Chất", detail: ": Quy luật từ những sự thay đổi về lượng dẫn đến sự thay đổi về chất và ngược lại." },
          { pts: "0.25đ", kw: "2. Quy luật Mâu thuẫn", detail: ": Quy luật thống nhất và đấu tranh của các mặt đối lập." },
          { pts: "0.25đ", kw: "3. Quy luật Phủ định của phủ định", detail: ": Chỉ ra khuynh hướng phát triển theo đường xoáy ốc." }
        ]
      },
      {
        title: "2.2. Phân tích Quy luật Lượng – Chất (5 ý)",
        score: "2.5đ",
        theme: "green",
        items: [
          { pts: "0.5đ", kw: "Mọi sự vật đều gồm 2 mặt Chất & Lượng", detail: ": Theo quy luật này, mọi sự vật, hiện tượng đều gồm hai mặt đối lập chất và lượng." },
          { pts: "0.5đ", kw: "Khái niệm Chất & Lượng", detail: ": Chất là thuộc tính khách quan, vốn có của sự vật; Lượng là chỉ số các yếu tố cấu thành, quy mô tồn tại và nhịp điệu biến đổi." },
          { pts: "0.5đ", kw: "Quan hệ quy định lẫn nhau", detail: ": Chất và lượng tồn tại quy định lẫn nhau; tương ứng với một lượng có một chất nhất định và ngược lại." },
          { pts: "0.5đ", kw: "Cơ chế chuyển hóa (Lượng đổi → Chất đổi)", detail: ": Chất tương đối ổn định, lượng thường xuyên biến đổi; lượng biến đổi dẫn đến mâu thuẫn, phá vỡ chất cũ, chất mới ra đời với lượng mới." },
          { pts: "0.5đ", kw: "Vai trò của quy luật", detail: ": Chỉ ra cách thức vận động và phát triển của sự vật, hiện tượng trong tự nhiên, xã hội và tư duy." }
        ]
      }
    ],
    lienHeScore: "1.25đ",
    lienHeStep1Lead: "Vận dụng quy luật Lượng – Chất vào công cuộc phát triển đất nước, Đảng ta luôn chú trọng tích lũy nguồn lực, khoa học công nghệ để tạo bước nhảy vọt về chất lượng tăng trưởng, thể hiện rõ qua:",
    lienHeResolutions: [
      { tag: "Nghị quyết số 57-NQ/TW ngày 22/12/2024 của Bộ Chính trị", kw: "về đột phá phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số quốc gia", detail: " — Tích lũy tri thức, công nghệ mới để tạo bước nhảy vọt về năng suất và chất lượng phát triển quốc gia." },
      { tag: "Nghị quyết số 35-NQ/TW ngày 22/10/2018 của Bộ Chính trị", kw: "về tăng cường bảo vệ nền tảng tư tưởng của Đảng, đấu tranh phản bác các quan điểm sai trái, thù địch trong tình hình mới", detail: " — Kiên định tư duy biện chứng khoa học, chống chủ quan nóng vội hoặc bảo thủ trì trệ." }
    ],
    lienHeStep2Lead: "Vận dụng quy luật này vào quá trình học tập và rèn luyện của bản thân là sinh viên ngành Dược:",
    lienHeStudent: [
      { kw: "Kiên trì tích lũy về Lượng", detail: ": Tích lũy đều đặn kiến thức dược lý, bào chế, kỹ năng thực hành nghề dược mỗi ngày qua từng tiết học, buổi thực tập; không học dồn, không nóng vội đốt cháy giai đoạn." },
      { kw: "Chủ động tạo bước nhảy về Chất", detail: ": Khi đã tích lũy đủ kiến thức và kỹ năng, mạnh dạn thực hành, thi cử và vận dụng sáng tạo để trưởng thành thành người Dược sĩ vững chuyên môn, sáng đạo đức nghề dược." },
      { kw: "Chống bệnh bảo thủ, trì trệ", detail: ": Luôn cập nhật kiến thức dược học, phác đồ và thuốc điều trị mới để không ngừng nâng cao năng lực nghề nghiệp." }
    ],
    conclusion: {
      kw: "Ý nghĩa phương pháp luận thiết thực",
      detail: ": Hiểu và vận dụng đúng quy luật Lượng – Chất giúp sinh viên xây dựng kế hoạch học tập khoa học, kiên trì tích lũy để đạt được bước phát triển vượt bậc."
    }
  },

// ==================== CÂU 3 ====================
  {
    id: 3,
    cat: "c1",
    catLabel: "Chương 1: Khái quát về chủ nghĩa Mác – Lênin",
    question: "Trình bày bản chất khoa học cách mạng của chủ nghĩa Mác - Lênin. Liên hệ thực tiễn.",
    formula: "4 Luận điểm cốt lõi (Hệ thống KH • Học thuyết duy nhất • Học thuyết mở • Cải tạo thế giới)",
    intro: {
      kw: "Sức sống trường tồn → Dẫn vào Bản chất khoa học & cách mạng",
      detail: ": Trải qua nhiều biến cố lịch sử, Chủ nghĩa Mác - Lênin vẫn giữ nguyên sức sống mạnh mẽ nhờ sự thống nhất hữu cơ giữa tính khoa học và tính cách mạng. Sau đây tôi xin trình bày bản chất khoa học, cách mạng của học thuyết này và liên hệ thực tiễn."
    },
    coreScore: "3.25đ",
    groups: [
      {
        title: "2.1. Bốn biểu hiện bản chất khoa học và cách mạng",
        score: "3.25đ",
        theme: "blue",
        items: [
          { pts: "0.75đ", kw: "1. Hệ thống lý luận khoa học (3 bộ phận)", detail: ": Thể hiện trong toàn bộ 3 bộ phận cấu thành (0.5đ): Triết học, Kinh tế chính trị học và CNXH khoa học; mỗi bộ phận đóng vai trò khác nhau trong nhận thức và thực tiễn đời sống xã hội (0.25đ)." },
          { pts: "1.0đ", kw: "2. Học thuyết duy nhất chỉ rõ mục tiêu, con đường giải phóng", detail: ": Nêu rõ mục tiêu, con đường, lực lượng, phương thức giải phóng xã hội, giai cấp, con người (0.5đ). Lực lượng: nhân dân lao động dưới sự lãnh đạo của GCCN thông qua Đảng Cộng sản (0.25đ). Phương pháp: cách mạng XHCN, cải biến xã hội cũ, xây dựng xã hội mới (0.25đ)." },
          { pts: "1.0đ", kw: "3. Học thuyết mở, sống động, tự đổi mới", detail: ": Không ngừng tự phê phán, bổ sung và phát triển trong thực tiễn cách mạng (0.5đ). Không phải nguyên lý giáo điều, bất biến mà gắn với sự phát triển tri thức nhân loại (0.25đ). Chính Mác, Ăngghen, Lênin khẳng định học thuyết không phải cái đã xong xuôi hẳn (0.25đ)." },
          { pts: "0.5đ", kw: "4. Học thuyết cách mạng có ý nghĩa thực tiễn", detail: ": Không chỉ giải thích thế giới mà quan trọng là cải tạo xã hội, xây dựng chủ nghĩa xã hội hiện thực." }
        ]
      }
    ],
    lienHeScore: "1.25đ",
    lienHeStep1Lead: "Trong thực tiễn đổi mới tại Việt Nam, Đảng ta luôn kiên định và vận dụng sáng tạo bản chất khoa học, cách mạng, tính mở của Chủ nghĩa Mác - Lênin thông qua các nghị quyết chiến lược:",
    lienHeResolutions: [
      { tag: "Nghị quyết số 35-NQ/TW ngày 22/10/2018 của Bộ Chính trị", kw: "về tăng cường bảo vệ nền tảng tư tưởng của Đảng, đấu tranh phản bác các quan điểm sai trái, thù địch trong tình hình mới", detail: " — Đấu tranh phản bác các luận điệu xuyên tạc, phủ nhận giá trị khoa học và cách mạng của Chủ nghĩa Mác - Lênin." },
      { tag: "Nghị quyết số 57-NQ/TW ngày 22/12/2024 của Bộ Chính trị", kw: "về đột phá phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số quốc gia", detail: " — Minh chứng sinh động cho tính mở, không ngừng bổ sung tri thức nhân loại mới vào xây dựng CNXH ở Việt Nam." }
    ],
    lienHeStep2Lead: "Liên hệ thực tiễn với trách nhiệm của bản thân là sinh viên ngành Dược:",
    lienHeStudent: [
      { kw: "Kiên định niềm tin khoa học", detail: ": Tin tưởng vào đường lối đổi mới của Đảng, không dao động trước các thông tin xuyên tạc trên không gian mạng." },
      { kw: "Học tập sáng tạo, gắn lý thuyết với thực hành", detail: ": Không học máy móc giáo điều mà vận dụng linh hoạt kiến thức vào thực tế cấp phát, tư vấn sử dụng thuốc và rèn luyện kỷ luật." }
    ],
    conclusion: {
      kw: "Khẳng định sức sống thời đại",
      detail: ": Bản chất khoa học và cách mạng là cội nguồn sức mạnh giúp Chủ nghĩa Mác - Lênin tiếp tục dẫn đường cho công cuộc xây dựng CNXH ở Việt Nam đi đến thắng lợi."
    }
  },

// ==================== CÂU 4 ====================
  {
    id: 4,
    cat: "c2",
    catLabel: "Chương 2: Khái quát về tư tưởng Hồ Chí Minh",
    question: "Phân tích tư tưởng Hồ Chí Minh về phát triển kinh tế và văn hóa, không ngừng nâng cao đời sống vật chất và tinh thần của nhân dân? Liên hệ sự vận dụng của Đảng ta trong giai đoạn hiện nay.",
    formula: "12 ý cốt lõi: Kinh tế (4) + Văn hóa & Con người (5) + Trồng người (3)",
    intro: {
      kw: "Mục tiêu vì con người → Dẫn vào TTHCM về KT & Văn hóa",
      detail: ": Nâng cao đời sống vật chất và tinh thần của nhân dân là mục tiêu cao nhất của chủ nghĩa xã hội. Để hiểu sâu sắc giá trị nhân văn đó và thấy rõ sự vận dụng của Đảng hiện nay, sau đây tôi xin phân tích tư tưởng Hồ Chí Minh về phát triển kinh tế và văn hóa."
    },
    coreScore: "3.0đ",
    groups: [
      {
        title: "2.1. Về phát triển kinh tế (4 ý)",
        score: "1.0đ",
        theme: "blue",
        items: [
          { pts: "0.25đ", kw: "Kinh tế đi trước một bước", detail: ": Muốn tiến lên CNXH phải phát triển kinh tế; tục ngữ có câu “Có thực mới vực được đạo”." },
          { pts: "0.25đ", kw: "Tiền đề phát triển văn hóa", detail: ": Phát triển kinh tế là tiền đề, cơ sở cho phát triển văn hóa, xóa bỏ nghèo nàn, lạc hậu." },
          { pts: "0.25đ", kw: "Sản xuất gắn phân phối công bằng", detail: ": Sản xuất cần gắn với phân phối công bằng, hợp lý." },
          { pts: "0.25đ", kw: "Mục tiêu tất cả vì con người", detail: ": Để mọi người dân có ăn, có mặc, có chỗ ở và được học hành." }
        ]
      },
      {
        title: "2.2. Về văn hóa, con người & chiến lược 'Trồng người' (8 ý)",
        score: "2.0đ",
        theme: "green",
        items: [
          { pts: "0.25đ", kw: "Kinh tế đi đôi với văn hóa", detail: ": Muốn thoát khỏi nghèo nàn, yếu hèn phải phát triển KT đi đôi với văn hóa — “Một dân tộc dốt là một dân tộc yếu”." },
          { pts: "0.25đ", kw: "Mục tiêu của CNXH", detail: ": CNXH là nhằm nâng cao đời sống vật chất và tinh thần của nhân dân." },
          { pts: "0.25đ", kw: "Con người là vốn quý nhất", detail: ": Nhân tố quyết định thành công của cách mạng — “Vô luận việc gì, đều do người làm ra...”." },
          { pts: "0.25đ", kw: "Con người là mục tiêu cách mạng", detail: ": Mọi chủ trương, đường lối, chính sách của Đảng, Chính phủ đều vì lợi ích chính đáng của con người." },
          { pts: "0.25đ", kw: "Con người là động lực cách mạng", detail: ": Là những người được giác ngộ, có trí tuệ, bản lĩnh, văn hóa, đạo đức, kế thừa truyền thống, có lòng nhân ái, vị tha." },
          { pts: "0.25đ", kw: "Giáo dục - đào tạo là biện pháp bậc nhất", detail: ": Muốn thực hiện chiến lược “trồng người” cần nhiều biện pháp, nhưng GD-ĐT là quan trọng bậc nhất." },
          { pts: "0.25đ", kw: "Giáo dục toàn diện (Đức - Trí - Thể - Mỹ)", detail: ": Đặt đạo đức, lý tưởng, tình cảm cách mạng và lối sống XHCN lên hàng đầu." },
          { pts: "0.25đ", kw: "“Trồng người” là việc trăm năm", detail: ": Không thể nóng vội một sớm một chiều; mỗi người phải tu dưỡng, rèn luyện suốt đời." }
        ]
      }
    ],
    lienHeScore: "1.5đ",
    lienHeStep1Lead: "Vận dụng sáng tạo tư tưởng Hồ Chí Minh trong kỷ nguyên phát triển mới, Đảng ta đã ban hành đồng bộ các chỉ thị, nghị quyết chiến lược nhằm phát triển kinh tế đi đôi với văn hóa và con người:",
    lienHeResolutions: [
      { tag: "Chỉ thị số 07-CT/TW ngày 13/07/2026 của Bộ Chính trị", kw: "về đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh trong giai đoạn phát triển mới", detail: " — Nâng cao tinh thần thực hành, dám nghĩ dám làm, vì lợi ích nhân dân trong giai đoạn phát triển mới." },
      { tag: "Nghị quyết số 80-NQ/TW ngày 07/01/2026 của Bộ Chính trị", kw: "về phát triển văn hóa Việt Nam", detail: " — Xác định văn hóa, con người là nguồn lực nội sinh, trụ cột ngang hàng với kinh tế, chính trị, xã hội." },
      { tag: "Nghị quyết số 57-NQ/TW (22/12/2024), số 68-NQ/TW (04/05/2025), số 79-NQ/TW (06/01/2026) và số 10-NQ/TW (08/06/2026) của Bộ Chính trị", kw: "về đột phá phát triển KHCN & chuyển đổi số, kinh tế tư nhân, kinh tế nhà nước và kinh tế có vốn đầu tư nước ngoài (FDI)", detail: " — Cụ thể hóa tư tưởng Hồ Chí Minh về phát triển kinh tế đi trước một bước, tạo nền tảng vật chất vững chắc để nâng cao đời sống nhân dân." }
    ],
    lienHeStep2Lead: "Từ sự vận dụng của Đảng, mỗi sinh viên ngành Dược cần thể hiện bằng hành động thiết thực:",
    lienHeStudent: [
      { kw: "Tu dưỡng đạo đức & chuyên môn suốt đời", detail: ": Không ngừng học tập nâng cao tay nghề, rèn luyện y đức, đạo đức nghề dược, lối sống văn hóa lành mạnh." },
      { kw: "Góp phần nâng cao đời sống sức khỏe nhân dân", detail: ": Tận tâm trong công tác bảo đảm thuốc, tư vấn sử dụng thuốc an toàn, hợp lý và tuyên truyền phòng bệnh, nâng cao chất lượng sống cho cộng đồng." }
    ],
    conclusion: {
      kw: "Giá trị soi đường bền vững",
      detail: ": Tư tưởng Hồ Chí Minh về phát triển kinh tế, văn hóa và chiến lược “trồng người” tiếp tục là kim chỉ nam để Đảng ta xây dựng đất nước phồn vinh, hạnh phúc."
    }
  },

// ==================== CÂU 5 ====================
  {
    id: 5,
    cat: "c2",
    catLabel: "Chương 2: Khái quát về tư tưởng Hồ Chí Minh",
    question: "Phân tích tư tưởng Hồ Chí Minh về chăm lo bồi dưỡng thế hệ cách mạng cho đời sau? Liên hệ vận dụng của Đảng về chăm lo, bồi dưỡng thế hệ trẻ phục vụ sự nghiệp xây dựng và bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa.",
    formula: "Vai trò tuổi trẻ (2) + Nội dung (2) + Phương pháp theo 5 lứa tuổi & 4 nguyên tắc",
    intro: {
      kw: "Di chúc thiêng liêng của Bác → Dẫn vào TTHCM về thế hệ trẻ",
      detail: ": Bồi dưỡng thế hệ cách mạng cho đời sau là một việc rất quan trọng và rất cần thiết được Chủ tịch Hồ Chí Minh căn dặn sâu sắc. Sau đây tôi xin phân tích tư tưởng của Người về vấn đề này và liên hệ sự vận dụng của Đảng ta hiện nay."
    },
    coreScore: "3.5đ",
    groups: [
      {
        title: "2.1. Vai trò tuổi trẻ & Nội dung giáo dục (4 ý)",
        score: "1.0đ",
        theme: "blue",
        items: [
          { pts: "0.25đ", kw: "Đánh giá cao vai trò tuổi trẻ", detail: ": “Tuổi trẻ là mùa xuân của nhân loại”; thanh niên là người chủ tương lai, nước nhà thịnh hay suy một phần lớn do thanh niên." },
          { pts: "0.25đ", kw: "Đào tạo người vừa “hồng” vừa “chuyên”", detail: ": Đảng, Nhà nước, đoàn thể và thế hệ đi trước phải hiểu sâu sắc vai trò bồi dưỡng thế hệ trẻ vừa có đức vừa có tài." },
          { pts: "0.25đ", kw: "Học đủ các mặt", detail: ": Chú trọng giáo dục và học tập đủ đạo đức cách mạng, văn hóa, kỹ thuật, lao động và sản xuất." },
          { pts: "0.25đ", kw: "Giáo dục toàn diện “Đức, Trí, Thể, Mỹ”", detail: ": Lý tưởng phụng sự Tổ quốc, phục vụ nhân dân; ý chí, đạo đức, chính trị, học vấn, KHKT, quân sự, nếp sống văn hóa và thể chất." }
        ]
      },
      {
        title: "2.2. Phương pháp giáo dục theo đối tượng & 4 Nguyên tắc (10 ý)",
        score: "2.5đ",
        theme: "green",
        items: [
          { pts: "0.25đ", kw: "Giáo dục là một khoa học (phù hợp đối tượng)", detail: ": Phương pháp giáo dục, bồi dưỡng thế hệ trẻ phải phù hợp với từng lứa tuổi, đối tượng." },
          { pts: "0.25đ", kw: "Đại học", detail: ": Cần kết hợp lý luận khoa học với thực hành." },
          { pts: "0.25đ", kw: "Trung học", detail: ": Đảm bảo tri thức phổ thông chắc chắn, thiết thực, thích hợp nhu cầu xây dựng nước nhà." },
          { pts: "0.25đ", kw: "Tiểu học", detail: ": Giáo dục 5 điều (yêu Tổ quốc, nhân dân, lao động, khoa học, trọng của công); dạy nhẹ nhàng, vui vẻ, không gò ép, giữ gìn sức khỏe." },
          { pts: "0.25đ", kw: "Nhi đồng", detail: ": Giữ toàn vẹn tính vui vẻ, hoạt bát, tự nhiên, trẻ trung; không làm các cháu hóa thành người già sớm." },
          { pts: "0.25đ", kw: "Thanh niên", detail: ": Chuyên tâm học hành, công tác nhưng cần vui chơi lành mạnh; trong vui chơi cũng có giáo dục." },
          { pts: "0.25đ", kw: "Nguyên tắc 1: Theo hoàn cảnh, có kế hoạch", detail: ": Không vội vàng, có kế hoạch từng bước; gắn liền xã hội, học đi đôi với hành." },
          { pts: "0.25đ", kw: "Nguyên tắc 2: Phối hợp 3 môi trường", detail: ": Phối hợp chặt chẽ Nhà trường – Xã hội – Gia đình." },
          { pts: "0.25đ", kw: "Nguyên tắc 3: Dân chủ, bình đẳng", detail: ": Thực hiện dân chủ, bình đẳng trong giáo dục." },
          { pts: "0.25đ", kw: "Nguyên tắc 4: Thi đua & Nêu gương", detail: ": Giáo dục gắn liền với thi đua và thực hiện phương pháp nêu gương." }
        ]
      }
    ],
    lienHeScore: "1.0đ",
    lienHeStep1Lead: "Thấm nhuần lời căn dặn của Chủ tịch Hồ Chí Minh, Đảng ta luôn đặt công tác bồi dưỡng thế hệ trẻ ở vị trí chiến lược, thể hiện rõ qua các chỉ thị, nghị quyết lớn:",
    lienHeResolutions: [
      { tag: "Chỉ thị số 07-CT/TW ngày 13/07/2026 của Bộ Chính trị", kw: "về đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh trong giai đoạn phát triển mới", detail: " — Đề cao tính nêu gương, tinh thần dám nghĩ, dám làm, đổi mới sáng tạo của thế hệ trẻ trong giai đoạn mới." },
      { tag: "Nghị quyết số 43-NQ/TW ngày 24/11/2023 của Ban Chấp hành Trung ương khóa XIII", kw: "về tiếp tục phát huy truyền thống, sức mạnh đại đoàn kết toàn dân tộc, xây dựng đất nước ta ngày càng phồn vinh, hạnh phúc", detail: " — Đổi mới giáo dục lý tưởng cách mạng, đạo đức, lối sống, ý thức pháp luật cho thanh niên." },
      { tag: "Nghị quyết số 44-NQ/TW ngày 24/11/2023 của Ban Chấp hành Trung ương khóa XIII", kw: "về Chiến lược bảo vệ Tổ quốc trong tình hình mới", detail: " — Bồi dưỡng ý chí, bản lĩnh, trách nhiệm của thế hệ trẻ trong sự nghiệp xây dựng và bảo vệ Tổ quốc." }
    ],
    lienHeStep2Lead: "Đáp lại sự quan tâm của Đảng và Bác Hồ, là sinh viên ngành Dược, bản thân tôi cần:",
    lienHeStudent: [
      { kw: "Phấn đấu trở thành người vừa “hồng” vừa “chuyên”", detail: ": Vừa có bản lĩnh chính trị, đạo đức nghề dược trong sáng, vừa giỏi chuyên môn nghiệp vụ dược." },
      { kw: "Học đi đôi với hành", detail: ": Tích cực thực hành bào chế, kiểm nghiệm và cấp phát thuốc, tham gia phong trào thi đua học tốt – rèn luyện nghiêm tại nhà trường." },
      { kw: "Sống lành mạnh, xung kích tình nguyện", detail: ": Tham gia hiến máu, cấp phát thuốc miễn phí, tư vấn sức khỏe tình nguyện, sẵn sàng nhận và hoàn thành nhiệm vụ bảo vệ Tổ quốc." }
    ],
    conclusion: {
      kw: "Trách nhiệm kế thừa xứng đáng",
      detail: ": Tư tưởng Hồ Chí Minh về bồi dưỡng thế hệ trẻ mãi là ngọn đuốc soi đường để thanh niên Việt Nam rèn đức, luyện tài, xứng đáng là người chủ tương lai của đất nước."
    }
  },

// ==================== CÂU 6 ====================
  {
    id: 6,
    cat: "c3",
    catLabel: "Chương 3: Những thành tựu của cách mạng Việt Nam dưới sự lãnh đạo của Đảng",
    question: "Trình bày vai trò lãnh đạo của Đảng trong đấu tranh giành chính quyền (1930 - 1945)? Liên hệ trách nhiệm sinh viên.",
    formula: "Timeline 6 ý (0.5đ/ý): Thắng lợi 1945 • Đường lối 1930-1935 • TW 8 (1941) • Lực lượng • Phương pháp • Tuyên truyền",
    intro: {
      kw: "Bước ngoặt lịch sử 1945 → Dẫn vào Vai trò lãnh đạo 1930–1945",
      detail: ": Chỉ 15 năm sau ngày thành lập, Đảng Cộng sản Việt Nam đã lãnh đạo nhân dân làm nên Cách mạng Tháng Tám năm 1945 vĩ đại, lập nên nước Việt Nam Dân chủ Cộng hòa. Sau đây tôi xin trình bày vai trò lãnh đạo của Đảng giai đoạn 1930 – 1945 và liên hệ trách nhiệm sinh viên."
    },
    coreScore: "3.0đ",
    groups: [
      {
        title: "2.1. Vai trò lãnh đạo của Đảng giai đoạn 1930 – 1945 (6 ý)",
        score: "3.0đ",
        theme: "blue",
        items: [
          { pts: "0.5đ", kw: "1. Lãnh đạo CMT8/1945 thắng lợi nhanh chóng", detail: ": Đảng lãnh đạo nhân dân đứng lên làm cuộc Cách mạng Tháng Tám năm 1945 thắng lợi nhanh chóng trên phạm vi toàn quốc và ít đổ máu." },
          { pts: "0.5đ", kw: "2. Đường lối cách mạng đúng đắn (1930 – 1935)", detail: ": Phát triển từ Cương lĩnh chính trị đầu tiên (2/1930), Luận cương chính trị (10/1930)... đến Đại hội lần thứ nhất của Đảng (3/1935)." },
          { pts: "0.5đ", kw: "3. Hội nghị Trung ương 8 (5/1941)", detail: ": Đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, thành lập Mặt trận Việt Minh, mở rộng căn cứ địa cách mạng và thành lập Đội Việt Nam Tuyên truyền giải phóng quân." },
          { pts: "0.5đ", kw: "4. Kiên trì chuẩn bị chu đáo lực lượng", detail: ": Xây dựng khối đoàn kết liên minh công – nông và các tầng lớp nhân dân yêu nước khác trong Mặt trận dân tộc thống nhất." },
          { pts: "0.5đ", kw: "5. Phương pháp cách mạng đúng đắn, khôn khéo", detail: ": Dự báo đúng, bám sát tình hình, chỉ đạo kiên quyết, tạo sức mạnh tổng hợp áp đảo kẻ thù, chớp thời cơ khởi nghĩa giành chính quyền." },
          { pts: "0.5đ", kw: "6. Tuyên truyền vận động quần chúng linh hoạt", detail: ": Công tác tuyên truyền vận động quần chúng bằng nhiều hình thức phong phú, khơi dậy tinh thần yêu nước." }
        ]
      }
    ],
    lienHeScore: "1.5đ",
    lienHeStep1Lead: "Phát huy bài học kinh nghiệm quý báu về sự lãnh đạo đúng đắn của Đảng và sức mạnh đại đoàn kết từ Cách mạng Tháng Tám, trong giai đoạn hiện nay Đảng ta tiếp tục ban hành các nghị quyết chiến lược:",
    lienHeResolutions: [
      { tag: "Nghị quyết số 35-NQ/TW ngày 22/10/2018 của Bộ Chính trị", kw: "về tăng cường bảo vệ nền tảng tư tưởng của Đảng, đấu tranh phản bác các quan điểm sai trái, thù địch trong tình hình mới", detail: " — Đấu tranh phản bác các quan điểm xuyên tạc vai trò lãnh đạo của Đảng và giá trị lịch sử của Cách mạng Tháng Tám." },
      { tag: "Nghị quyết số 43-NQ/TW ngày 24/11/2023 của Ban Chấp hành Trung ương khóa XIII", kw: "về tiếp tục phát huy truyền thống, sức mạnh đại đoàn kết toàn dân tộc, xây dựng đất nước ta ngày càng phồn vinh, hạnh phúc", detail: " — Kế thừa truyền thống Mặt trận Việt Minh trong xây dựng đất nước phồn vinh, hạnh phúc." }
    ],
    lienHeStep2Lead: "Tự hào về truyền thống lịch sử vẻ vang đó, là sinh viên ngành Dược, bản thân tôi xác định trách nhiệm của mình:",
    lienHeStudent: [
      { kw: "Trân trọng lịch sử, tin tưởng sự lãnh đạo của Đảng", detail: ": Chủ động tìm hiểu lịch sử Đảng, lịch sử Quân đội; tự hào và giữ gìn thành quả cách mạng." },
      { kw: "Chủ động chuẩn bị hành trang tri thức", detail: ": Rèn luyện chuyên môn dược học vững vàng, kỷ luật nghiêm minh để sẵn sàng cống hiến cho sự nghiệp chăm sóc sức khỏe bộ đội và nhân dân." },
      { kw: "Tích cực tuyên truyền điều đúng, việc tốt", detail: ": Lan tỏa tinh thần yêu nước, đấu tranh chống các thông tin sai lệch trên mạng xã hội." }
    ],
    conclusion: {
      kw: "Nhân tố hàng đầu quyết định mọi thắng lợi",
      detail: ": Sự lãnh đạo đúng đắn, sáng tạo của Đảng là nhân tố quyết định thắng lợi của Cách mạng Tháng Tám 1945 và mọi thắng lợi của cách mạng Việt Nam."
    }
  },

// ==================== CÂU 7 ====================
  {
    id: 7,
    cat: "c3",
    catLabel: "Chương 3: Những thành tựu của cách mạng Việt Nam dưới sự lãnh đạo của Đảng",
    question: "Trình bày vai trò lãnh đạo Đảng trong cuộc chống Mỹ, thống nhất đất nước (1954 - 1975)? Liên hệ trách nhiệm sinh viên.",
    formula: "Timeline 8 mốc (1954→1960→1961→1968→1972→1975) + 5 Nguyên nhân thắng lợi",
    intro: {
      kw: "Đại thắng mùa Xuân 1975 → Dẫn vào Vai trò lãnh đạo 1954–1975",
      detail: ": Cuộc kháng chiến chống Mỹ, cứu nước (1954 – 1975) là bản anh hùng ca chói lọi nhất trong lịch sử chống ngoại xâm của dân tộc ta, giải phóng hoàn toàn miền Nam, thống nhất đất nước. Sau đây tôi xin trình bày vai trò lãnh đạo của Đảng trong giai đoạn này và liên hệ trách nhiệm sinh viên."
    },
    coreScore: "3.25đ",
    groups: [
      {
        title: "2.1. Diễn biến chỉ đạo chiến lược của Đảng (1954 – 1975) (8 ý)",
        score: "2.0đ",
        theme: "blue",
        items: [
          { pts: "0.25đ", kw: "Bối cảnh sau 1954", detail: ": Đất nước chia 2 miền; miền Bắc quá độ lên CNXH; miền Nam Mỹ phá Hiệp định Giơnevơ, biến thành thuộc địa kiểu mới." },
          { pts: "0.25đ", kw: "Chủ trương 1954 – 1959", detail: ": Khôi phục KT, cải tạo XHCN ở miền Bắc; đấu tranh hòa bình đòi thi hành Hiệp định Giơnevơ, thống nhất nước nhà." },
          { pts: "0.25đ", kw: "Đồng khởi (1/1960) & MTDTGPMN (12/1960)", detail: ": Phong trào Đồng khởi từ Bến Tre lan rộng khắp miền Nam; cách mạng miền Nam chuyển từ thế giữ gìn lực lượng sang thế tiến công." },
          { pts: "0.25đ", kw: "Đại hội III của Đảng (9/1960)", detail: ": Chủ trương tiến hành đồng thời 2 nhiệm vụ chiến lược: xây dựng CNXH ở miền Bắc và đấu tranh thống nhất nước nhà." },
          { pts: "0.25đ", kw: "Từ 1961: Chi viện miền Nam", detail: ": Miền Bắc chi viện mạnh mẽ cho miền Nam qua đường Hồ Chí Minh trên bộ và trên biển." },
          { pts: "0.25đ", kw: "1965 – 1968: Đánh bại Chiến tranh cục bộ", detail: ": Thắng lợi Tổng tiến công và nổi dậy Xuân Mậu Thân 1968 buộc Mỹ chấm dứt ném bom miền Bắc, rút quân và đàm phán tại Pari (11/1968)." },
          { pts: "0.25đ", kw: "1971 – 1972: Điện Biên Phủ trên không", detail: ": Đòn tiến công chiến lược 1972 và chiến thắng “Điện Biên Phủ trên không” buộc Mỹ ký Hiệp định Pari (1/1973)." },
          { pts: "0.25đ", kw: "Xuân 1975: Giải phóng hoàn toàn miền Nam", detail: ": Đảng mở cuộc Tổng tiến công và nổi dậy mùa Xuân 1975, kết thúc thắng lợi cuộc kháng chiến chống Mỹ, cứu nước." }
        ]
      },
      {
        title: "2.2. Năm nhân tố lãnh đạo làm nên thắng lợi",
        score: "1.25đ",
        theme: "green",
        items: [
          { pts: "0.25đ", kw: "1. Đường lối độc lập, tự chủ, sáng tạo", detail: ": Đường lối chính trị, quân sự và phương pháp cách mạng đúng đắn, tổng hợp." },
          { pts: "0.25đ", kw: "2. Công tác tư tưởng đúng đắn", detail: ": Động viên quân dân cả nước tin vào chính nghĩa, vượt qua gian khổ hy sinh, cả nước ra trận." },
          { pts: "0.25đ", kw: "3. Hậu phương lớn miền Bắc vững mạnh", detail: ": Vừa xây dựng, vừa chống chiến tranh phá hoại, vừa chi viện đắc lực cho tiền tuyến lớn." },
          { pts: "0.25đ", kw: "4. Quân đội anh hùng & nghệ thuật quân sự tài giỏi", detail: ": Cùng tấm gương anh dũng chiến đấu của hàng triệu cán bộ, đảng viên và đồng bào cả nước." },
          { pts: "0.25đ", kw: "5. Đoàn kết quốc tế", detail: ": Sức mạnh đoàn kết 3 nước Việt Nam – Lào – Campuchia và sự ủng hộ to lớn của các nước XHCN." }
        ]
      }
    ],
    lienHeScore: "1.25đ",
    lienHeStep1Lead: "Kế thừa bài học kết hợp chặt chẽ giữa xây dựng và bảo vệ Tổ quốc từ cuộc kháng chiến chống Mỹ, ngày nay Đảng ta tiếp tục khẳng định đường lối giữ nước từ sớm, từ xa qua các nghị quyết trọng tâm:",
    lienHeResolutions: [
      { tag: "Nghị quyết số 44-NQ/TW ngày 24/11/2023 của Ban Chấp hành Trung ương khóa XIII", kw: "về Chiến lược bảo vệ Tổ quốc trong tình hình mới", detail: " — Kết hợp chặt chẽ hai nhiệm vụ chiến lược xây dựng CNXH và bảo vệ vững chắc độc lập, chủ quyền, toàn vẹn lãnh thổ." },
      { tag: "Nghị quyết số 35-NQ/TW ngày 22/10/2018 của Bộ Chính trị", kw: "về tăng cường bảo vệ nền tảng tư tưởng của Đảng, đấu tranh phản bác các quan điểm sai trái, thù địch trong tình hình mới", detail: " — Kiên quyết đấu tranh phản bác mọi luận điệu xuyên tạc lịch sử kháng chiến chống Mỹ và ngày thống nhất 30/4." }
    ],
    lienHeStep2Lead: "Sống trong hòa bình hôm nay, là sinh viên ngành Dược, bản thân tôi xác định rõ trách nhiệm:",
    lienHeStudent: [
      { kw: "Biết ơn và phát huy truyền thống anh hùng", detail: ": Trân trọng sự hy sinh của các thế hệ cha anh, học tập tác phong kỷ luật, bản lĩnh của Quân đội nhân dân Việt Nam." },
      { kw: "Rèn luyện giỏi chuyên môn dược quân y – dược phẩm", detail: ": Nâng cao trình độ y học để vừa phục vụ chăm sóc sức khỏe nhân dân, vừa sẵn sàng đáp ứng yêu cầu bảo vệ Tổ quốc khi cần thiết." }
    ],
    conclusion: {
      kw: "Mốc son chói lọi của lịch sử dân tộc",
      detail: ": Thắng lợi của cuộc kháng chiến chống Mỹ (1954 – 1975) một lần nữa khẳng định tài năng, bản lĩnh lãnh đạo kiệt xuất của Đảng Cộng sản Việt Nam."
    }
  },

// ==================== CÂU 8 ====================
  {
    id: 8,
    cat: "c4",
    catLabel: "Chương 4: Đặc trưng và phương hướng xây dựng xã hội chủ nghĩa ở Việt Nam",
    question: "Nêu các đặc trưng của chủ nghĩa xã hội ở Việt Nam theo cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên chủ nghĩa xã hội (bổ sung, phát triển năm 2011)? Phân tích đặc trưng 1? Liên hệ thực tiễn.",
    formula: "8 Đặc trưng Cương lĩnh 2011 (2.0đ) + Phân tích ĐT 1: 5 yếu tố (1.25đ)",
    intro: {
      kw: "Mô hình CNXH Việt Nam → Dẫn vào 8 Đặc trưng & Đặc trưng 1",
      detail: ": Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH (bổ sung, phát triển năm 2011) đã xác định rõ mô hình xã hội mà nhân dân ta xây dựng. Sau đây tôi xin nêu 8 đặc trưng cơ bản, phân tích sâu đặc trưng thứ nhất và liên hệ thực tiễn."
    },
    coreScore: "3.0đ",
    groups: [
      {
        title: "2.1. Tám đặc trưng của CNXH ở Việt Nam (Cương lĩnh 2011)",
        score: "2.0đ",
        theme: "blue",
        items: [
          { pts: "0.25đ", kw: "1. Dân giàu, nước mạnh, dân chủ, công bằng, văn minh", detail: "." },
          { pts: "0.25đ", kw: "2. Do nhân dân làm chủ", detail: "." },
          { pts: "0.25đ", kw: "3. Nền kinh tế phát triển cao", detail: ": Dựa trên lực lượng sản xuất hiện đại và quan hệ sản xuất tiến bộ, phù hợp." },
          { pts: "0.25đ", kw: "4. Nền văn hóa tiên tiến, đậm đà bản sắc dân tộc", detail: "." },
          { pts: "0.25đ", kw: "5. Con người có cuộc sống ấm no, tự do, hạnh phúc", detail: ": Có điều kiện phát triển toàn diện." },
          { pts: "0.25đ", kw: "6. Các dân tộc bình đẳng, đoàn kết", detail: ": Tôn trọng và giúp đỡ nhau cùng phát triển." },
          { pts: "0.25đ", kw: "7. Nhà nước pháp quyền XHCN", detail: ": Của nhân dân, do nhân dân, vì nhân dân do Đảng Cộng sản lãnh đạo." },
          { pts: "0.25đ", kw: "8. Quan hệ hữu nghị và hợp tác quốc tế", detail: ": Với nhân dân các nước trên thế giới." }
        ]
      },
      {
        title: "2.2. Phân tích Đặc trưng 1 (5 thành tố)",
        score: "1.25đ",
        theme: "green",
        items: [
          { pts: "0.25đ", kw: "Dân giàu", detail: ": Đặc trưng tổng quát về bản chất XHCN — giàu về vật chất, tiền bạc; giàu về trí tuệ sáng tạo, văn hóa, tinh thần, uy tín và bè bạn." },
          { pts: "0.25đ", kw: "Nước mạnh", detail: ": Tiềm lực KT lớn, bền vững; ổn định chính trị; mạnh về văn hóa, QPAN vững chắc, uy tín và vị thế quốc tế cao." },
          { pts: "0.25đ", kw: "Dân chủ", detail: ": Vừa là mục tiêu, vừa là động lực và bản chất CNXH; dân là chủ và làm chủ mọi lĩnh vực (dân chủ trực tiếp & qua đại diện)." },
          { pts: "0.25đ", kw: "Xã hội công bằng", detail: ": Mọi người dân đều có quyền làm việc, nghỉ ngơi và có điều kiện bảo đảm hưởng thụ kết quả lao động của mình." },
          { pts: "0.25đ", kw: "Xã hội văn minh", detail: ": Mọi người dân, mọi tổ chức xã hội ứng xử có văn hóa trên mọi lĩnh vực hoạt động." }
        ]
      }
    ],
    lienHeScore: "1.5đ",
    lienHeStep1Lead: "Để hiện thực hóa mục tiêu tổng quát “Dân giàu, nước mạnh, dân chủ, công bằng, văn minh” trong giai đoạn mới, Đảng ta đã ban hành đồng bộ các nghị quyết đột phá trên mọi trụ cột:",
    lienHeResolutions: [
      { tag: "Nghị quyết số 57-NQ/TW (22/12/2024), số 68-NQ/TW (04/05/2025), số 79-NQ/TW (06/01/2026) và số 10-NQ/TW (08/06/2026) của Bộ Chính trị", kw: "về đột phá phát triển KHCN & chuyển đổi số, kinh tế tư nhân, kinh tế nhà nước và kinh tế có vốn đầu tư nước ngoài (FDI)", detail: " — Tạo động lực mạnh mẽ hiện thực hóa mục tiêu dân giàu, nước mạnh." },
      { tag: "Nghị quyết số 27-NQ/TW ngày 09/11/2022 của Ban Chấp hành Trung ương khóa XIII", kw: "về tiếp tục xây dựng và hoàn thiện Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam trong giai đoạn mới", detail: " — Bảo đảm quyền làm chủ của nhân dân và công bằng xã hội." },
      { tag: "Nghị quyết số 80-NQ/TW ngày 07/01/2026 của Bộ Chính trị", kw: "về phát triển văn hóa Việt Nam", detail: " — Xây dựng hệ giá trị văn hóa, con người Việt Nam văn minh, hiện đại." }
    ],
    lienHeStep2Lead: "Là sinh viên ngành Dược, bản thân tôi góp phần thực hiện đặc trưng này bằng việc:",
    lienHeStudent: [
      { kw: "Học tập giỏi để phục vụ nhân dân", detail: ": Nâng cao trình độ y học, góp phần chăm sóc sức khỏe để người dân khỏe mạnh, yên tâm lao động làm giàu." },
      { kw: "Sống văn minh, công bằng, đúng pháp luật", detail: ": Ứng xử có văn hóa trong môi trường bệnh viện, nhà thuốc, nhà trường và cộng đồng; tôn trọng kỷ luật và quyền lợi người bệnh và người sử dụng thuốc." }
    ],
    conclusion: {
      kw: "Mục tiêu tổng quát xuyên suốt",
      detail: ": Đặc trưng “Dân giàu, nước mạnh, dân chủ, công bằng, văn minh” là đích đến cao đẹp, hội tụ khát vọng phát triển phồn vinh, hạnh phúc của toàn dân tộc Việt Nam."
    }
  },

// ==================== CÂU 9 ====================
  {
    id: 9,
    cat: "c4",
    catLabel: "Chương 4: Đặc trưng và phương hướng xây dựng xã hội chủ nghĩa ở Việt Nam",
    question: "Nêu các đặc trưng của chủ nghĩa xã hội ở Việt Nam theo cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên chủ nghĩa xã hội (bổ sung, phát triển năm 2011)? Phân tích đặc trưng 4? Liên hệ thực tiễn.",
    formula: "8 Đặc trưng Cương lĩnh 2011 (2.0đ) + Phân tích ĐT 4: Văn hóa (4 ý - 1.0đ)",
    intro: {
      kw: "Văn hóa soi đường cho quốc dân đi → Dẫn vào 8 Đặc trưng & Đặc trưng 4",
      detail: ": Trong mô hình chủ nghĩa xã hội ở Việt Nam theo Cương lĩnh 2011, xây dựng nền văn hóa tiên tiến, đậm đà bản sắc dân tộc giữ vai trò đặc biệt quan trọng. Sau đây tôi xin nêu 8 đặc trưng của CNXH, phân tích sâu đặc trưng thứ 4 và liên hệ thực tiễn."
    },
    coreScore: "3.0đ",
    groups: [
      {
        title: "2.1. Tám đặc trưng của CNXH ở Việt Nam (Cương lĩnh 2011)",
        score: "2.0đ",
        theme: "blue",
        items: [
          { pts: "0.25đ", kw: "1. Dân giàu, nước mạnh, dân chủ, công bằng, văn minh", detail: "." },
          { pts: "0.25đ", kw: "2. Do nhân dân làm chủ", detail: "." },
          { pts: "0.25đ", kw: "3. Nền kinh tế phát triển cao", detail: ": Dựa trên LLSX hiện đại và QHSX tiến bộ, phù hợp." },
          { pts: "0.25đ", kw: "4. Nền văn hóa tiên tiến, đậm đà bản sắc dân tộc", detail: "." },
          { pts: "0.25đ", kw: "5. Con người có cuộc sống ấm no, tự do, hạnh phúc", detail: ": Có điều kiện phát triển toàn diện." },
          { pts: "0.25đ", kw: "6. Các dân tộc bình đẳng, đoàn kết", detail: ": Tôn trọng và giúp đỡ nhau cùng phát triển." },
          { pts: "0.25đ", kw: "7. Nhà nước pháp quyền XHCN", detail: ": Của nhân dân, do nhân dân, vì nhân dân do Đảng Cộng sản lãnh đạo." },
          { pts: "0.25đ", kw: "8. Quan hệ hữu nghị và hợp tác quốc tế", detail: ": Với nhân dân các nước trên thế giới." }
        ]
      },
      {
        title: "2.2. Phân tích Đặc trưng 4: Nền văn hóa tiên tiến, đậm đà bản sắc dân tộc",
        score: "1.0đ",
        theme: "green",
        items: [
          { pts: "0.25đ", kw: "Vị trí, vai trò của văn hóa", detail: ": Là nền tảng tinh thần của xã hội, vừa là mục tiêu, vừa là động lực thúc đẩy sự phát triển KT-XH." },
          { pts: "0.25đ", kw: "Nội hàm “Tiên tiến”", detail: ": Yêu nước và tiến bộ, cốt lõi là lý tưởng độc lập dân tộc và CNXH theo CN Mác - Lênin, TTHCM; tất cả vì con người, hài hòa cá nhân – cộng đồng – tự nhiên." },
          { pts: "0.25đ", kw: "Nội hàm “Bản sắc dân tộc”", detail: ": Những giá trị truyền thống tốt đẹp, bền vững, tinh hoa của cộng đồng các dân tộc Việt Nam hun đúc qua hàng nghìn năm dựng nước và giữ nước." },
          { pts: "0.25đ", kw: "Bảo vệ bản sắc gắn với giao lưu quốc tế", detail: ": Tiếp thu có chọn lọc cái hay, cái tiến bộ của văn hóa nhân loại; đồng thời chống lạc hậu, lỗi thời trong phong tục, tập quán cũ." }
        ]
      }
    ],
    lienHeScore: "1.5đ",
    lienHeStep1Lead: "Trong bối cảnh hội nhập quốc tế và chuyển đổi số mạnh mẽ hiện nay, Đảng ta đặc biệt coi trọng phát triển văn hóa ngang tầm kinh tế, chính trị, thể hiện qua các nghị quyết chiến lược:",
    lienHeResolutions: [
      { tag: "Nghị quyết số 33-NQ/TW ngày 09/06/2014 của Ban Chấp hành Trung ương khóa XI", kw: "về xây dựng và phát triển văn hóa, con người Việt Nam đáp ứng yêu cầu phát triển bền vững đất nước", detail: " — Xây dựng con người Việt Nam phát triển toàn diện hướng tới chân – thiện – mỹ." },
      { tag: "Nghị quyết số 80-NQ/TW ngày 07/01/2026 của Bộ Chính trị", kw: "về phát triển văn hóa Việt Nam", detail: " — Xác định văn hóa là nguồn lực nội sinh, trụ cột phát triển, xây dựng hệ sinh thái văn hóa số và nâng cao sức mạnh mềm quốc gia." }
    ],
    lienHeStep2Lead: "Liên hệ thực tiễn đối với bản thân sinh viên ngành Dược:",
    lienHeStudent: [
      { kw: "Giữ gìn y đức và văn hóa ứng xử", detail: ": Thực hiện giao tiếp văn minh, tận tình với người bệnh, đồng đội, thầy cô; gìn giữ truyền thống “Lương y như từ mẫu”." },
      { kw: "Hội nhập có chọn lọc, chống hủ tục", detail: ": Tiếp thu tinh hoa khoa học dược phẩm hiện đại thế giới, đồng thời tuyên truyền bài trừ mê tín dị đoan, tập tục lạc hậu trong chăm sóc sức khỏe." }
    ],
    conclusion: {
      kw: "Văn hóa còn thì dân tộc còn",
      detail: ": Xây dựng nền văn hóa tiên tiến, đậm đà bản sắc dân tộc là động lực tinh thần to lớn giúp Việt Nam hội nhập mà không hòa tan, phát triển bền vững."
    }
  },

// ==================== CÂU 10 ====================
  {
    id: 10,
    cat: "c4",
    catLabel: "Chương 4: Đặc trưng và phương hướng xây dựng xã hội chủ nghĩa ở Việt Nam",
    question: "Nêu các đặc trưng của chủ nghĩa xã hội ở Việt Nam theo cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên chủ nghĩa xã hội (bổ sung, phát triển năm 2011)? Phân tích đặc trưng 7? Liên hệ thực tiễn.",
    formula: "8 Đặc trưng Cương lĩnh 2011 (2.0đ) + Phân tích ĐT 7: Nhà nước pháp quyền (3 ý - 1.5đ)",
    intro: {
      kw: "Quản lý xã hội bằng pháp luật → Dẫn vào 8 Đặc trưng & Đặc trưng 7",
      detail: ": Xây dựng Nhà nước pháp quyền xã hội chủ nghĩa là một trong những đặc trưng cốt lõi của mô hình CNXH ở Việt Nam theo Cương lĩnh 2011. Sau đây tôi xin nêu 8 đặc trưng, phân tích sâu đặc trưng thứ 7 và liên hệ thực tiễn."
    },
    coreScore: "3.5đ",
    groups: [
      {
        title: "2.1. Tám đặc trưng của CNXH ở Việt Nam (Cương lĩnh 2011)",
        score: "2.0đ",
        theme: "blue",
        items: [
          { pts: "0.25đ", kw: "1. Dân giàu, nước mạnh, dân chủ, công bằng, văn minh", detail: "." },
          { pts: "0.25đ", kw: "2. Do nhân dân làm chủ", detail: "." },
          { pts: "0.25đ", kw: "3. Nền kinh tế phát triển cao", detail: ": Dựa trên LLSX hiện đại và QHSX tiến bộ, phù hợp." },
          { pts: "0.25đ", kw: "4. Nền văn hóa tiên tiến, đậm đà bản sắc dân tộc", detail: "." },
          { pts: "0.25đ", kw: "5. Con người có cuộc sống ấm no, tự do, hạnh phúc", detail: ": Có điều kiện phát triển toàn diện." },
          { pts: "0.25đ", kw: "6. Các dân tộc bình đẳng, đoàn kết", detail: ": Tôn trọng và giúp đỡ nhau cùng phát triển." },
          { pts: "0.25đ", kw: "7. Nhà nước pháp quyền XHCN", detail: ": Của nhân dân, do nhân dân, vì nhân dân do Đảng Cộng sản lãnh đạo." },
          { pts: "0.25đ", kw: "8. Quan hệ hữu nghị và hợp tác quốc tế", detail: ": Với nhân dân các nước trên thế giới." }
        ]
      },
      {
        title: "2.2. Phân tích Đặc trưng 7: Nhà nước pháp quyền XHCN (3 ý)",
        score: "1.5đ",
        theme: "green",
        items: [
          { pts: "0.5đ", kw: "1. Bản chất & Vị trí tối thượng của Hiến pháp, pháp luật", detail: ": Nhà nước của dân, do dân, vì dân; tổ chức hoạt động trên cơ sở Hiến pháp; quản lý xã hội bằng pháp luật; tôn trọng, bảo vệ quyền con người, quyền công dân; giữ vững mối liên hệ Nhà nước – công dân – xã hội." },
          { pts: "0.5đ", kw: "2. Nhiệm vụ trọng tâm đổi mới hệ thống chính trị", detail: ": Tiếp tục xây dựng, hoàn thiện Nhà nước pháp quyền XHCN do Đảng lãnh đạo là nhiệm vụ trọng tâm của đổi mới hệ thống chính trị." },
          { pts: "0.5đ", kw: "3. Thực hiện dân chủ & Đổi mới đồng bộ", detail: ": Tuân thủ nguyên tắc pháp quyền; xây dựng đồng bộ cả lập pháp, hành pháp, tư pháp; gắn với tinh gọn bộ máy, hiệu lực, hiệu quả và đổi mới KT, văn hóa, xã hội." }
        ]
      }
    ],
    lienHeScore: "1.0đ",
    lienHeStep1Lead: "Để cụ thể hóa đặc trưng thứ 7 trong giai đoạn phát triển mới, Đảng ta đã ban hành nghị quyết chuyên đề rất quan trọng về xây dựng Nhà nước pháp quyền:",
    lienHeResolutions: [
      { tag: "Nghị quyết số 27-NQ/TW ngày 09/11/2022 của Ban Chấp hành Trung ương khóa XIII", kw: "về tiếp tục xây dựng và hoàn thiện Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam trong giai đoạn mới", detail: " — Nâng cao chất lượng lập pháp, cải cách tư pháp, xây dựng hệ thống pháp luật đồng bộ, minh bạch, tinh gọn, hiệu lực, hiệu quả." },
      { tag: "Nghị quyết số 57-NQ/TW ngày 22/12/2024 của Bộ Chính trị", kw: "về đột phá phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số quốc gia", detail: " — Xây dựng chính phủ số, kết nối dữ liệu quốc gia phục vụ người dân và doanh nghiệp minh bạch hơn." }
    ],
    lienHeStep2Lead: "Liên hệ thực tiễn với trách nhiệm của sinh viên ngành Dược:",
    lienHeStudent: [
      { kw: "Sống và làm việc theo Hiến pháp, pháp luật", detail: ": Nghiêm chỉnh chấp hành pháp luật Nhà nước, Luật Dược, quy chế chuyên môn dược, kỷ luật Quân đội và nội quy nhà trường." },
      { kw: "Bảo vệ quyền lợi chính đáng của người bệnh", detail: ": Thực hiện đúng quy trình chuyên môn, tôn trọng quyền con người, quyền công dân trong công tác y tế." }
    ],
    conclusion: {
      kw: "Trụ cột bảo đảm quyền làm chủ của nhân dân",
      detail: ": Hoàn thiện Nhà nước pháp quyền XHCN là bảo đảm vững chắc để phát huy dân chủ, giữ vững kỷ cương và đưa đất nước phát triển bền vững."
    }
  },

// ==================== CÂU 11 ====================
  {
    id: 11,
    cat: "c5",
    catLabel: "Chương 5: Phát triển kinh tế, xã hội, văn hóa, con người ở Việt Nam",
    question: "Trình bày nội dung phát triển kinh tế, xã hội ở Việt Nam hiện nay? Liên hệ trách nhiệm sinh viên.",
    formula: "5 Quan điểm (TW 9 khóa XI - 1.5đ) + 4 Định hướng lớn (2.0đ)",
    intro: {
      kw: "Nhiệm vụ trung tâm → Dẫn vào 5 Quan điểm & 4 Định hướng",
      detail: ": Phát triển kinh tế – xã hội là nhiệm vụ trung tâm, xuyên suốt trong sự nghiệp đổi mới và xây dựng CNXH ở Việt Nam. Để nắm vững đường lối lãnh đạo của Đảng và xác định rõ vai trò của thế hệ trẻ, sau đây tôi xin trình bày các quan điểm, định hướng lớn phát triển kinh tế – xã hội ở Việt Nam hiện nay và liên hệ trách nhiệm sinh viên."
    },
    coreScore: "3.5đ",
    groups: [
      {
        title: "2.1. Năm quan điểm phát triển KT-XH (Hội nghị TW 9 khóa XI - 5/2014)",
        score: "1.5đ",
        theme: "blue",
        items: [
          { pts: "0.25đ", kw: "Mốc văn kiện (TW 9 khóa XI - 5/2014)", detail: ": Hội nghị TW 9 khóa XI (5/2014) nêu ra 5 quan điểm phát triển." },
          { pts: "0.25đ", kw: "1. Nhanh & Bền vững", detail: ": Phát triển nhanh gắn liền với phát triển bền vững." },
          { pts: "0.25đ", kw: "2. Đổi mới đồng bộ KT & Chính trị", detail: ": Vì mục tiêu dân giàu, nước mạnh, dân chủ, công bằng, văn minh." },
          { pts: "0.25đ", kw: "3. Mở rộng dân chủ, nhân tố con người", detail: ": Coi con người là chủ thể, nguồn lực chủ yếu và mục tiêu của sự phát triển." },
          { pts: "0.25đ", kw: "4. Phát triển LLSX & Hoàn thiện QHSX", detail: ": LLSX với trình độ KH-CN ngày càng cao + QHSX trong nền KTTT định hướng XHCN." },
          { pts: "0.25đ", kw: "5. Kinh tế độc lập, tự chủ", detail: ": Ngày càng cao trong điều kiện hội nhập quốc tế sâu rộng." }
        ]
      },
      {
        title: "2.2. Bốn định hướng lớn phát triển KT-XH",
        score: "2.0đ",
        theme: "green",
        items: [
          { pts: "0.5đ", kw: "1. KTTT định hướng XHCN", detail: ": Nhiều hình thức sở hữu, nhiều thành phần kinh tế, nhiều hình thức tổ chức kinh doanh và phân phối." },
          { pts: "0.5đ", kw: "2. Kinh tế là trung tâm (CNH-HĐH + KT tri thức + Môi trường)", detail: ": Thực hiện CNH, HĐH đất nước gắn với phát triển kinh tế tri thức và bảo vệ tài nguyên, môi trường." },
          { pts: "0.5đ", kw: "3. Chính sách xã hội công bằng vì con người", detail: ": Là động lực mạnh mẽ phát huy năng lực sáng tạo của nhân dân." },
          { pts: "0.5đ", kw: "4. Môi trường việc làm & Thu nhập tốt hơn", detail: ": Tạo môi trường và điều kiện để mọi người lao động có việc làm và thu nhập tốt hơn." }
        ]
      }
    ],
    lienHeScore: "1.0đ",
    lienHeStep1Lead: "Trong giai đoạn hiện nay, để hiện thực hóa các quan điểm, định hướng phát triển kinh tế – xã hội nêu trên và đưa đất nước bước vào kỷ nguyên vươn mình, Bộ Chính trị đã ban hành nhiều nghị quyết chiến lược quan trọng, tiêu biểu như:",
    lienHeResolutions: [
      { tag: "Nghị quyết số 57-NQ/TW ngày 22/12/2024 của Bộ Chính trị", kw: "về đột phá phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số quốc gia", detail: " — Đột phá phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số quốc gia." },
      { tag: "Nghị quyết số 68-NQ/TW ngày 04/05/2025 của Bộ Chính trị", kw: "về phát triển kinh tế tư nhân", detail: " — Trở thành một động lực quan trọng của nền kinh tế thị trường định hướng XHCN." },
      { tag: "Nghị quyết số 79-NQ/TW ngày 06/01/2026 của Bộ Chính trị", kw: "về phát triển kinh tế nhà nước", detail: " — Giữ vai trò chủ đạo, tiên phong dẫn dắt và ổn định kinh tế vĩ mô." },
      { tag: "Nghị quyết số 10-NQ/TW ngày 08/06/2026 của Bộ Chính trị", kw: "về phát triển kinh tế có vốn đầu tư nước ngoài (FDI)", detail: " — Gắn kết với tự chủ chiến lược và chuỗi giá trị toàn cầu." }
    ],
    lienHeStep2Lead: "Từ những chủ trương, định hướng lớn của Đảng nêu trên, là sinh viên ngành Dược, bản thân tôi xác định rõ trách nhiệm của mình như sau:",
    lienHeStudent: [
      { kw: "Học tập & Chuyển đổi số", detail: ": Chủ động tiếp cận công nghệ dược phẩm hiện đại, quản lý nhà thuốc điện tử, đơn thuốc điện tử và ứng dụng công nghệ số trong học tập, hành nghề dược." },
      { kw: "Định hướng nghề nghiệp & Y đức", detail: ": Nhận thức đúng vai trò của cả hệ thống dược công lập lẫn doanh nghiệp, nhà thuốc tư nhân; dù công tác ở đơn vị Quân đội, bệnh viện công hay cơ sở kinh doanh dược tư nhân đều giữ vững đạo đức nghề dược, không kinh doanh thuốc giả, thuốc kém chất lượng, tận tâm phục vụ nhân dân." },
      { kw: "Rèn luyện & Kỷ luật", detail: ": Chấp hành nghiêm pháp luật Nhà nước, kỷ luật Quân đội và quy định nhà trường; sống tiết kiệm, bảo vệ môi trường, tích cực tham gia tình nguyện cộng đồng." }
    ],
    conclusion: {
      kw: "Khẳng định ý nghĩa & Trách nhiệm đóng góp",
      detail: ": Nắm vững quan điểm, định hướng phát triển KT-XH và các nghị quyết mới của Đảng giúp mỗi sinh viên xác định rõ trách nhiệm học tập, rèn luyện để đóng góp thiết thực vào sự phát triển của đất nước."
    }
  },

// ==================== CÂU 12 ====================
  {
    id: 12,
    cat: "c6",
    catLabel: "Chương 6: Tăng cường quốc phòng an ninh, mở rộng quan hệ đối ngoại và hội nhập quốc tế",
    question: "Phân tích những định hướng lớn về quốc phòng an ninh? Liên hệ trách nhiệm của sinh viên.",
    formula: "6 Định hướng lớn (0.5đ/ý): Mục tiêu • Nhiệm vụ trọng yếu • KT gắn QPAN • Xây dựng QĐ&CA • Chăm lo CBCS • Đảng lãnh đạo",
    intro: {
      kw: "Hai nhiệm vụ chiến lược → Dẫn vào 6 Định hướng lớn về QPAN",
      detail: ": Xây dựng CNXH và bảo vệ vững chắc Tổ quốc Việt Nam XHCN là hai nhiệm vụ chiến lược có quan hệ mật thiết với nhau. Sau đây tôi xin phân tích những định hướng lớn về quốc phòng, an ninh của Đảng và liên hệ trách nhiệm sinh viên."
    },
    coreScore: "3.0đ",
    groups: [
      {
        title: "2.1. Sáu định hướng lớn về Quốc phòng – An ninh",
        score: "3.0đ",
        theme: "blue",
        items: [
          { pts: "0.5đ", kw: "1. Mục tiêu, nhiệm vụ QPAN", detail: ": Bảo vệ vững chắc độc lập, chủ quyền, thống nhất, toàn vẹn lãnh thổ; bảo vệ Đảng, Nhà nước, nhân dân và chế độ XHCN; giữ vững hòa bình, ổn định chính trị, an ninh quốc gia, trật tự an toàn xã hội." },
          { pts: "0.5đ", kw: "2. Nhiệm vụ trọng yếu, thường xuyên", detail: ": Của Đảng, Nhà nước và toàn dân, trong đó Quân đội nhân dân và Công an nhân dân là lực lượng nòng cốt." },
          { pts: "0.5đ", kw: "3. Kết hợp chặt chẽ Kinh tế với QPAN", detail: ": Ổn định và phát triển bền vững KT-XH là nền tảng vững chắc của QPAN; phát triển KT-XH đi đôi với tăng cường sức mạnh QPAN." },
          { pts: "0.5đ", kw: "4. Xây dựng QĐND & CAND vững mạnh", detail: ": Cách mạng, chính quy, tinh nhuệ, từng bước hiện đại; tuyệt đối trung thành với Tổ quốc, Đảng, Nhà nước, nhân dân; QĐND có số quân thường trực hợp lý, sức chiến đấu cao." },
          { pts: "0.5đ", kw: "5. Chăm lo cán bộ, chiến sĩ LLVT", detail: ": Nâng cao phẩm chất cách mạng, trình độ chính trị, chuyên môn, nghiệp vụ; bảo đảm đời sống vật chất, tinh thần phù hợp tính chất hoạt động mới." },
          { pts: "0.5đ", kw: "6. Sự lãnh đạo tuyệt đối của Đảng & quản lý của Nhà nước", detail: ": Tăng cường sự lãnh đạo tuyệt đối, trực tiếp về mọi mặt của Đảng và sự quản lý tập trung thống nhất của Nhà nước đối với QĐND, CAND và sự nghiệp QPAN." }
        ]
      }
    ],
    lienHeScore: "1.5đ",
    lienHeStep1Lead: "Trước những diễn biến phức tạp của tình hình thế giới và khu vực, Đảng ta đã cụ thể hóa các định hướng lớn về quốc phòng – an ninh bằng nghị quyết chiến lược rất quan trọng:",
    lienHeResolutions: [
      { tag: "Nghị quyết số 44-NQ/TW ngày 24/11/2023 của Ban Chấp hành Trung ương khóa XIII", kw: "về Chiến lược bảo vệ Tổ quốc trong tình hình mới", detail: " — Nâng cao tư duy giữ nước từ sớm, từ xa; xây dựng thế trận quốc phòng toàn dân gắn với thế trận an ninh nhân dân và “thế trận lòng dân” vững chắc." },
      { tag: "Nghị quyết số 35-NQ/TW ngày 22/10/2018 của Bộ Chính trị", kw: "về tăng cường bảo vệ nền tảng tư tưởng của Đảng, đấu tranh phản bác các quan điểm sai trái, thù địch trong tình hình mới", detail: " — Chủ động đấu tranh phòng chống chiến lược “diễn biến hòa bình” trên lĩnh vực tư tưởng, văn hóa." }
    ],
    lienHeStep2Lead: "Là sinh viên ngành Dược Trường Cao đẳng Hậu cần 2, bản thân tôi xác định rõ trách nhiệm của mình:",
    lienHeStudent: [
      { kw: "Chấp hành nghiêm kỷ luật Quân đội & pháp luật", detail: ": Rèn luyện tác phong chính quy, nâng cao ý thức cảnh giác cách mạng, bảo vệ bí mật quân sự và an ninh trường học." },
      { kw: "Giỏi chuyên môn y tế, sẵn sàng phục vụ QPAN", detail: ": Nắm vững kiến thức dược học, bảo quản và cung ứng thuốc để phục vụ tốt công tác bảo đảm dược quân y và chăm sóc sức khỏe nhân dân." },
      { kw: "Tham gia xây dựng “thế trận lòng dân”", detail: ": Tích cực tham gia phong trào toàn dân bảo vệ an ninh Tổ quốc, không chia sẻ thông tin xấu độc trên mạng xã hội." }
    ],
    conclusion: {
      kw: "Giữ vững môi trường hòa bình để phát triển",
      detail: ": Thực hiện tốt 6 định hướng lớn về quốc phòng – an ninh là bảo đảm vững chắc để giữ yên bờ cõi và tạo môi trường hòa bình cho đất nước phát triển."
    }
  },

// ==================== CÂU 13 ====================
  {
    id: 13,
    cat: "c7",
    catLabel: "Chương 7: Xây dựng và hoàn thiện Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam",
    question: "Nêu bản chất của Nhà nước Cộng hòa Xã hội chủ nghĩa Việt Nam? Phân tích nội dung 2 của bản chất? Liên hệ thực tiễn.",
    formula: "Khái quát + 5 Bản chất (1.75đ) + Phân tích ý 2: Điều 5 HP 2013 (6 ý - 1.5đ)",
    intro: {
      kw: "Bản chất của dân, do dân, vì dân → Dẫn vào 5 Bản chất & Nội dung 2",
      detail: ": Hiểu đúng bản chất Nhà nước CHXHCN Việt Nam là cơ sở để củng cố niềm tin của nhân dân và phát huy sức mạnh khối đại đoàn kết toàn dân tộc. Sau đây tôi xin nêu bản chất Nhà nước ta, phân tích nội dung thứ 2 (tính dân tộc) và liên hệ thực tiễn."
    },
    coreScore: "3.25đ",
    groups: [
      {
        title: "2.1. Bản chất Nhà nước CHXHCN Việt Nam (Khái quát + 5 nội dung)",
        score: "1.75đ",
        theme: "blue",
        items: [
          { pts: "0.5đ", kw: "Khái quát chung", detail: ": Nhà nước pháp quyền XHCN của nhân dân, do nhân dân, vì nhân dân; tất cả quyền lực thuộc về nhân dân trên nền tảng liên minh công – nông – trí thức, do Đảng Cộng sản Việt Nam lãnh đạo." },
          { pts: "0.25đ", kw: "1. Nhân dân là chủ thể tối cao", detail: ": Của quyền lực nhà nước." },
          { pts: "0.25đ", kw: "2. Nhà nước của tất cả các dân tộc", detail: ": Trên lãnh thổ Việt Nam, là biểu hiện tập trung của khối đại đoàn kết toàn dân tộc." },
          { pts: "0.25đ", kw: "3. Tôn trọng, bảo vệ quyền con người, quyền công dân", detail: ": Giữ vững mối liên hệ giữa Nhà nước với công dân và xã hội." },
          { pts: "0.25đ", kw: "4. Mang bản chất dân chủ rộng rãi", detail: "." },
          { pts: "0.25đ", kw: "5. Đảng Cộng sản Việt Nam lãnh đạo Nhà nước", detail: "." }
        ]
      },
      {
        title: "2.2. Phân tích Nội dung 2 (Điều 5 Hiến pháp 2013 — 6 ý)",
        score: "1.5đ",
        theme: "green",
        items: [
          { pts: "0.25đ", kw: "1. Quốc gia thống nhất của các dân tộc", detail: ": Cùng sinh sống trên đất nước Việt Nam." },
          { pts: "0.25đ", kw: "2. Bình đẳng, đoàn kết, nghiêm cấm kỳ thị", detail: ": Các dân tộc bình đẳng, đoàn kết, tôn trọng, giúp nhau cùng phát triển; nghiêm cấm mọi hành vi kỳ thị, chia rẽ dân tộc." },
          { pts: "0.25đ", kw: "3. Ngôn ngữ quốc gia & bản sắc riêng", detail: ": Tiếng Việt là ngôn ngữ quốc gia; các dân tộc có quyền dùng tiếng nói, chữ viết, giữ gìn bản sắc, phong tục, văn hóa tốt đẹp." },
          { pts: "0.25đ", kw: "4. Chính sách phát triển toàn diện DTTS", detail: ": Nhà nước tạo điều kiện để các dân tộc thiểu số phát huy nội lực, cùng phát triển với đất nước." },
          { pts: "0.25đ", kw: "5. Cơ sở pháp lý vững chắc", detail: ": Để đường lối của Đảng, chính sách pháp luật của Nhà nước về công tác dân tộc được khẳng định trong thực tiễn." },
          { pts: "0.25đ", kw: "6. Kế thừa truyền thống dân tộc", detail: ": Tính dân tộc trong tổ chức và hoạt động của Nhà nước thể hiện qua sự kế thừa, phát huy truyền thống, bản sắc tốt đẹp của con người Việt Nam." }
        ]
      }
    ],
    lienHeScore: "1.25đ",
    lienHeStep1Lead: "Cụ thể hóa bản chất Nhà nước của tất cả các dân tộc và tinh thần Điều 5 Hiến pháp 2013, Đảng ta đã ban hành các nghị quyết trọng tâm nhằm phát huy sức mạnh cộng đồng 54 dân tộc anh em:",
    lienHeResolutions: [
      { tag: "Nghị quyết số 27-NQ/TW ngày 09/11/2022 của Ban Chấp hành Trung ương khóa XIII", kw: "về tiếp tục xây dựng và hoàn thiện Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam trong giai đoạn mới", detail: " — Bảo đảm bình đẳng trước pháp luật và bảo vệ quyền lợi hợp pháp của mọi dân tộc." },
      { tag: "Nghị quyết số 43-NQ/TW ngày 24/11/2023 của Ban Chấp hành Trung ương khóa XIII", kw: "về tiếp tục phát huy truyền thống, sức mạnh đại đoàn kết toàn dân tộc, xây dựng đất nước ta ngày càng phồn vinh, hạnh phúc", detail: " — Chăm lo phát triển kinh tế – xã hội, nâng cao đời sống vùng đồng bào dân tộc thiểu số và miền núi." }
    ],
    lienHeStep2Lead: "Liên hệ thực tiễn với trách nhiệm của sinh viên ngành Dược:",
    lienHeStudent: [
      { kw: "Đoàn kết, tôn trọng đồng bào các dân tộc", detail: ": Trong học tập và công tác cấp phát, tư vấn thuốc, đối xử bình đẳng, tận tình, tôn trọng phong tục văn hóa của đồng bào các dân tộc thiểu số." },
      { kw: "Sẵn sàng phục vụ vùng sâu, vùng xa", detail: ": Tích cực tham gia các đợt cấp phát thuốc miễn phí, tư vấn sức khỏe tình nguyện, quân dân y kết hợp ở vùng đồng bào dân tộc thiểu số; kiên quyết chống chia rẽ dân tộc." }
    ],
    conclusion: {
      kw: "Sức mạnh từ bản chất dân tộc và nhân dân",
      detail: ": Bản chất của Nhà nước CHXHCN Việt Nam là nền tảng vững chắc để củng cố khối đại đoàn kết 54 dân tộc, xây dựng đất nước thống nhất, giàu mạnh."
    }
  },

// ==================== CÂU 14 ====================
  {
    id: 14,
    cat: "c7",
    catLabel: "Chương 7: Xây dựng và hoàn thiện Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam",
    question: "Nêu các đặc trưng của Nhà nước Pháp quyền xã hội chủ nghĩa Việt Nam? Phân tích đặc trưng 3? Liên hệ thực tiễn.",
    formula: "5 Đặc trưng (2.5đ — 0.5đ/ý) + Phân tích ĐT 3: Quyền lực thống nhất (3 ý - 0.75đ)",
    intro: {
      kw: "Thượng tôn pháp luật → Dẫn vào 5 Đặc trưng NNPQ & Đặc trưng 3",
      detail: ": Xây dựng Nhà nước pháp quyền xã hội chủ nghĩa là yêu cầu tất yếu để quản lý xã hội hiện đại và bảo đảm quyền làm chủ của nhân dân. Sau đây tôi xin nêu 5 đặc trưng của Nhà nước pháp quyền XHCN Việt Nam, phân tích đặc trưng thứ 3 và liên hệ thực tiễn."
    },
    coreScore: "3.25đ",
    groups: [
      {
        title: "2.1. Năm đặc trưng của Nhà nước pháp quyền XHCN Việt Nam",
        score: "2.5đ",
        theme: "blue",
        items: [
          { pts: "0.5đ", kw: "1. Nhà nước của dân, do dân, vì dân", detail: "." },
          { pts: "0.5đ", kw: "2. Hiến pháp, pháp luật giữ vị trí tối thượng", detail: ": Tổ chức và hoạt động trên cơ sở Hiến pháp, pháp luật; điều chỉnh tất cả các quan hệ xã hội." },
          { pts: "0.5đ", kw: "3. Quyền lực thống nhất, có phân công & phối hợp", detail: ": Phân công rành mạch, phối hợp chặt chẽ giữa các cơ quan nhà nước trong thực hiện quyền lập pháp, hành pháp và tư pháp." },
          { pts: "0.5đ", kw: "4. Tôn trọng, bảo đảm quyền con người, quyền công dân", detail: ": Nâng cao trách nhiệm pháp lý giữa Nhà nước và công dân; thực hành dân chủ đi đôi với tăng cường kỷ luật, kỷ cương." },
          { pts: "0.5đ", kw: "5. Do Đảng Cộng sản Việt Nam lãnh đạo", detail: "." }
        ]
      },
      {
        title: "2.2. Phân tích Đặc trưng 3: Quyền lực nhà nước thống nhất (3 ý)",
        score: "0.75đ",
        theme: "green",
        items: [
          { pts: "0.25đ", kw: "Hiến pháp 2013 khẳng định", detail: ": “Quyền lực nhà nước là thống nhất, có sự phân công, phối hợp, kiểm soát giữa các cơ quan nhà nước trong việc thực hiện các quyền lập pháp, hành pháp, tư pháp”." },
          { pts: "0.25đ", kw: "Vì sao quyền lực thống nhất?", detail: ": Vì tất cả quyền lực Nhà nước đều thuộc về nhân dân, biểu hiện tập trung ý chí của nhân dân, bắt nguồn từ nhân dân." },
          { pts: "0.25đ", kw: "Ý nghĩa của phân công & phối hợp", detail: ": Phạm vi hoạt động Nhà nước rộng lớn; phân công rành mạch và phối hợp chặt chẽ giữa 3 quyền giúp bảo đảm tính độc lập, chủ động và trách nhiệm cao." }
        ]
      }
    ],
    lienHeScore: "1.25đ",
    lienHeStep1Lead: "Để hoàn thiện cơ chế phân công, phối hợp và kiểm soát quyền lực nhà nước trong thực tiễn hiện nay, Đảng ta đã đề ra nhiều giải pháp đột phá trong nghị quyết chuyên đề:",
    lienHeResolutions: [
      { tag: "Nghị quyết số 27-NQ/TW ngày 09/11/2022 của Ban Chấp hành Trung ương khóa XIII", kw: "về tiếp tục xây dựng và hoàn thiện Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam trong giai đoạn mới", detail: " — Hoàn thiện cơ chế kiểm soát quyền lực nhà nước, phòng chống tham nhũng, tiêu cực; xây dựng bộ máy tinh gọn, hiệu lực, hiệu quả." },
      { tag: "Nghị quyết số 57-NQ/TW ngày 22/12/2024 của Bộ Chính trị", kw: "về đột phá phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số quốc gia", detail: " — Tăng cường tính công khai, minh bạch và giám sát của nhân dân đối với hoạt động của các cơ quan nhà nước." }
    ],
    lienHeStep2Lead: "Liên hệ thực tiễn với trách nhiệm của bản thân là sinh viên ngành Dược:",
    lienHeStudent: [
      { kw: "Thượng tôn pháp luật & kỷ luật", detail: ": Nghiêm chỉnh chấp hành pháp luật Nhà nước, quy định ngành y và điều lệnh Quân đội; thực hành dân chủ đi đôi với kỷ cương." },
      { kw: "Nâng cao ý thức trách nhiệm công dân", detail: ": Tích cực tham gia góp ý xây dựng tập thể, đấu tranh phòng chống tiêu cực và bảo vệ quyền lợi hợp pháp của nhân dân." }
    ],
    conclusion: {
      kw: "Bảo đảm quyền lực thuộc về nhân dân",
      detail: ": Nguyên tắc quyền lực thống nhất có phân công, phối hợp, kiểm soát là điểm ưu việt giúp Nhà nước pháp quyền XHCN Việt Nam hoạt động hiệu quả và thực sự vì nhân dân."
    }
  },

// ==================== CÂU 15 ====================
  {
    id: 15,
    cat: "c8",
    catLabel: "Chương 8: Phát huy sức mạnh của khối đại đoàn kết toàn dân tộc trong xây dựng, bảo vệ Tổ quốc",
    question: "Phân tích cơ sở lý luận của đường lối, chính sách đại đoàn kết toàn dân tộc trong xây dựng và bảo vệ tổ quốc? Liên hệ trách nhiệm sinh viên.",
    formula: "7 ý (0.5đ/ý): CN Mác-Lênin (1) + Tư tưởng Hồ Chí Minh (6 ý: Tổng quan, Vị trí, Đối tượng, Tổ chức, Nguyên tắc, Phương pháp)",
    intro: {
      kw: "Truyền thống quý báu & Lý luận soi đường → Dẫn vào Cơ sở lý luận ĐĐK",
      detail: ": Đại đoàn kết toàn dân tộc là nguồn sức mạnh vô địch quyết định mọi thắng lợi của cách mạng Việt Nam. Để hiểu rõ nền tảng khoa học của đường lối này, sau đây tôi xin phân tích cơ sở lý luận về đại đoàn kết toàn dân tộc và liên hệ trách nhiệm sinh viên."
    },
    coreScore: "3.5đ",
    groups: [
      {
        title: "2.1. Cơ sở lý luận từ Chủ nghĩa Mác - Lênin & Tư tưởng Hồ Chí Minh (7 ý)",
        score: "3.5đ",
        theme: "blue",
        items: [
          { pts: "0.5đ", kw: "1. Chủ nghĩa Mác - Lênin", detail: ": Khẳng định “quần chúng nhân dân là người sáng tạo ra lịch sử”, “cách mạng là sự nghiệp của quần chúng”, sức mạnh nhân dân là vô địch; đại đoàn kết là nhiệm vụ chiến lược." },
          { pts: "0.5đ", kw: "2. Tổng quan TTHCM về đại đoàn kết", detail: ": Gồm các nội dung chủ yếu: vị trí, vai trò, nội dung, hình thức, nguyên tắc và phương pháp đoàn kết dân tộc." },
          { pts: "0.5đ", kw: "3. Vị trí, vai trò chiến lược", detail: ": Là chiến lược cơ bản, nhất quán, lâu dài; nguồn sức mạnh vô địch, động lực chủ yếu quyết định thành công cách mạng Việt Nam." },
          { pts: "0.5đ", kw: "4. Nội dung đại đoàn kết toàn dân", detail: ": Tập hợp mọi người dân vào một khối; kế thừa truyền thống yêu nước, nhân nghĩa, tinh thần cộng đồng của dân tộc Việt Nam." },
          { pts: "0.5đ", kw: "5. Hình thức tổ chức: Mặt trận dân tộc thống nhất", detail: ": Không chỉ dừng ở tư tưởng mà phải có tổ chức là Mặt trận dân tộc thống nhất, dưới sự lãnh đạo của Đảng." },
          { pts: "0.5đ", kw: "6. Nguyên tắc cơ bản", detail: ": Bảo đảm lợi ích tối cao của dân tộc và quyền lợi cơ bản của nhân dân; hiệp thương dân chủ; đoàn kết rộng rãi, bền vững, lâu dài, chân thành, giúp nhau tiến bộ." },
          { pts: "0.5đ", kw: "7. Phương pháp thực hiện", detail: ": Hồ Chí Minh rất coi trọng việc tuyên truyền, giáo dục và vận động quần chúng." }
        ]
      }
    ],
    lienHeScore: "1.0đ",
    lienHeStep1Lead: "Kế thừa và phát triển cơ sở lý luận của Chủ nghĩa Mác - Lênin và Tư tưởng Hồ Chí Minh, Đảng ta đã cụ thể hóa đường lối đại đoàn kết trong giai đoạn mới qua các văn kiện trọng tâm:",
    lienHeResolutions: [
      { tag: "Nghị quyết số 43-NQ/TW ngày 24/11/2023 của Ban Chấp hành Trung ương khóa XIII", kw: "về tiếp tục phát huy truyền thống, sức mạnh đại đoàn kết toàn dân tộc, xây dựng đất nước ta ngày càng phồn vinh, hạnh phúc", detail: " — Khơi dậy tinh thần yêu nước, ý chí tự cường và khát vọng phát triển đất nước phồn vinh, hạnh phúc." },
      { tag: "Chỉ thị số 07-CT/TW ngày 13/07/2026 của Bộ Chính trị", kw: "về đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh trong giai đoạn phát triển mới", detail: " — Lan tỏa tinh thần nhân ái, đoàn kết, gương mẫu trong cộng đồng và đơn vị." }
    ],
    lienHeStep2Lead: "Là sinh viên ngành Dược, bản thân tôi xác định trách nhiệm góp phần xây dựng khối đại đoàn kết:",
    lienHeStudent: [
      { kw: "Xây dựng tập thể lớp, đơn vị đoàn kết", detail: ": Sống chan hòa, chân thành, giúp đỡ đồng đội và bạn bè cùng tiến bộ trong học tập, rèn luyện." },
      { kw: "Gắn bó mật thiết với nhân dân", detail: ": Tận tâm phục vụ người bệnh, tuyên truyền vận động nhân dân thực hiện tốt chủ trương của Đảng và công tác phòng chống dịch bệnh." }
    ],
    conclusion: {
      kw: "Đoàn kết là sức mạnh vô địch",
      detail: ": Cơ sở lý luận vững chắc từ CN Mác - Lênin và TTHCM là nền tảng để Đảng ta phát huy cao độ sức mạnh toàn dân tộc trong xây dựng và bảo vệ Tổ quốc."
    }
  },

// ==================== CÂU 16 ====================
  {
    id: 16,
    cat: "c8",
    catLabel: "Chương 8: Phát huy sức mạnh của khối đại đoàn kết toàn dân tộc trong xây dựng, bảo vệ Tổ quốc",
    question: "Trình bày quan điểm của Đảng về đại đoàn kết toàn dân tộc trong xây dựng và bảo vệ tổ quốc? Liên hệ trách nhiệm sinh viên.",
    formula: "2 Chính sách cơ bản (Dân tộc, Tôn giáo) + NQ TW 7 khóa IX (3/2003) & 4 Quan điểm (0.5đ/ý)",
    intro: {
      kw: "Đường lối chiến lược nhất quán → Dẫn vào Quan điểm của Đảng về ĐĐK",
      detail: ": Đại đoàn kết toàn dân tộc luôn là đường lối chiến lược nhất quán của Đảng Cộng sản Việt Nam trong suốt tiến trình cách mạng. Sau đây tôi xin trình bày quan điểm của Đảng về đại đoàn kết toàn dân tộc và liên hệ trách nhiệm sinh viên."
    },
    coreScore: "3.0đ",
    groups: [
      {
        title: "2.1. Quan điểm của Đảng về đại đoàn kết toàn dân tộc (7 ý)",
        score: "3.0đ",
        theme: "blue",
        items: [
          { pts: "0.5đ", kw: "Chính sách dân tộc", detail: ": Bình đẳng, đoàn kết, tôn trọng và giúp đỡ nhau giữa các dân tộc; tạo mọi điều kiện cùng phát triển, gắn bó mật thiết với cộng đồng dân tộc Việt Nam." },
          { pts: "0.5đ", kw: "Chính sách tín ngưỡng, tôn giáo", detail: ": Tôn trọng và bảo đảm quyền tự do tín ngưỡng, tôn giáo và không tín ngưỡng, tôn giáo của nhân dân theo quy định pháp luật." },
          { pts: "0.5đ", kw: "Mốc văn kiện: NQ TW 7 khóa IX (3/2003)", detail: ": Về phát huy sức mạnh đại đoàn kết toàn dân tộc vì “Dân giàu, nước mạnh, xã hội công bằng, dân chủ, văn minh” xác định 4 quan điểm:" },
          { pts: "0.5đ", kw: "Quan điểm 1: Đường lối chiến lược", detail: ": Đại đoàn kết trên nền tảng liên minh công – nông – trí thức dưới sự lãnh đạo của Đảng là đường lối chiến lược của cách mạng Việt Nam." },
          { pts: "0.5đ", kw: "Quan điểm 2: Lấy mục tiêu chung làm điểm tương đồng", detail: ": Giữ vững độc lập, thống nhất, vì dân giàu, nước mạnh...; xóa bỏ mặc cảm, định kiến, phân biệt quá khứ, xây dựng tinh thần cởi mở, tin cậy, hướng tới tương lai." },
          { pts: "0.5đ", kw: "Quan điểm 3: Bảo đảm công bằng & hài hòa lợi ích", detail: ": Chăm lo lợi ích thiết thực, chính đáng của nhân dân; kết hợp hài hòa lợi ích cá nhân – tập thể – xã hội; dân chủ gắn với kỷ cương, chống quan liêu, tham nhũng, lãng phí." },
          { pts: "0.5đ", kw: "Quan điểm 4: Sự nghiệp của toàn dân tộc", detail: ": Của cả hệ thống chính trị mà hạt nhân lãnh đạo là các tổ chức đảng; thực hiện bằng nhiều hình thức, trong đó chủ trương của Đảng và chính sách pháp luật Nhà nước có ý nghĩa hàng đầu." }
        ]
      }
    ],
    lienHeScore: "1.0đ",
    lienHeStep1Lead: "Tiếp nối và nâng tầm Nghị quyết Trung ương 7 khóa IX, trong giai đoạn phát triển mới Đảng ta đã ban hành nghị quyết mới nhằm khơi dậy mạnh mẽ hơn nữa khối đại đoàn kết toàn dân tộc:",
    lienHeResolutions: [
      { tag: "Nghị quyết số 43-NQ/TW ngày 24/11/2023 của Ban Chấp hành Trung ương khóa XIII", kw: "về tiếp tục phát huy truyền thống, sức mạnh đại đoàn kết toàn dân tộc, xây dựng đất nước ta ngày càng phồn vinh, hạnh phúc", detail: " — Lấy mục tiêu xây dựng nước Việt Nam phồn vinh, hạnh phúc làm điểm tương đồng, kết nối mọi tầng lớp nhân dân trong và ngoài nước." },
      { tag: "Nghị quyết số 35-NQ/TW ngày 22/10/2018 của Bộ Chính trị", kw: "về tăng cường bảo vệ nền tảng tư tưởng của Đảng, đấu tranh phản bác các quan điểm sai trái, thù địch trong tình hình mới", detail: " — Kiên quyết đấu tranh làm thất bại âm mưu lợi dụng vấn đề dân tộc, tôn giáo để phá hoại khối đại đoàn kết." }
    ],
    lienHeStep2Lead: "Là sinh viên ngành Dược, bản thân tôi xác định rõ trách nhiệm của mình:",
    lienHeStudent: [
      { kw: "Tôn trọng sự đa dạng, xóa bỏ định kiến", detail: ": Đối xử công bằng, cởi mở với bạn bè, đồng đội và người bệnh thuộc mọi dân tộc, tôn giáo, hoàn cảnh." },
      { kw: "Cảnh giác trước luận điệu chia rẽ", detail: ": Không nghe, không tin, không lan truyền các thông tin kích động kỳ thị dân tộc, tôn giáo trên mạng xã hội." },
      { kw: "Kết hợp hài hòa lợi ích cá nhân và tập thể", detail: ": Tích cực đóng góp xây dựng tập thể lớp, nhà trường vững mạnh, chống lối sống ích kỷ, vô cảm." }
    ],
    conclusion: {
      kw: "Động lực phát triển bền vững",
      detail: ": Các quan điểm đúng đắn, nhân văn của Đảng về đại đoàn kết toàn dân tộc đã và đang quy tụ sức mạnh toàn dân vào sự nghiệp xây dựng và bảo vệ Tổ quốc."
    }
  },

// ==================== CÂU 17 ====================
  {
    id: 17,
    cat: "c8",
    catLabel: "Chương 8: Phát huy sức mạnh của khối đại đoàn kết toàn dân tộc trong xây dựng, bảo vệ Tổ quốc",
    question: "Trình bày giải pháp phát huy sức mạnh đại đoàn kết toàn dân tộc? Liên hệ trách nhiệm sinh viên.",
    formula: "12 Giải pháp theo nhóm đối tượng (Cụm 4 - 4 - 3 - 1, mỗi ý 0.25đ)",
    intro: {
      kw: "Quy tụ mọi tầng lớp nhân dân → Dẫn vào 12 Giải pháp phát huy ĐĐK",
      detail: ": Để đại đoàn kết toàn dân tộc thực sự trở thành động lực to lớn xây dựng đất nước, Đảng và Nhà nước ta đã đề ra hệ thống giải pháp đồng bộ hướng tới mọi giai cấp, tầng lớp nhân dân. Sau đây tôi xin trình bày 12 giải pháp cụ thể và liên hệ trách nhiệm sinh viên."
    },
    coreScore: "3.0đ",
    groups: [
      {
        title: "2.1. Nhóm 1: Bốn lực lượng nòng cốt kinh tế – xã hội (1 → 4)",
        score: "1.0đ",
        theme: "blue",
        items: [
          { pts: "0.25đ", kw: "1. Giai cấp công nhân", detail: ": Giáo dục, đào tạo phát triển cả số lượng và chất lượng; nâng cao bản lĩnh chính trị, học vấn, chuyên môn, tác phong công nghiệp, kỷ luật lao động." },
          { pts: "0.25đ", kw: "2. Giai cấp nông dân", detail: ": Xây dựng, phát huy vai trò chủ thể của quá trình phát triển nông nghiệp, xây dựng nông thôn mới." },
          { pts: "0.25đ", kw: "3. Đội ngũ trí thức", detail: ": Xây dựng đội ngũ trí thức ngày càng lớn mạnh, chất lượng cao, đáp ứng yêu cầu phát triển đất nước." },
          { pts: "0.25đ", kw: "4. Đội ngũ doanh nhân", detail: ": Phát triển lớn mạnh cả số lượng và chất lượng, quản lý kinh doanh giỏi, có đạo đức nghề nghiệp và trách nhiệm xã hội cao." }
        ]
      },
      {
        title: "2.2. Nhóm 2: Bốn nhóm lứa tuổi & giới (5 → 8)",
        score: "1.0đ",
        theme: "green",
        items: [
          { pts: "0.25đ", kw: "5. Thế hệ trẻ", detail: ": Đổi mới giáo dục chính trị, tư tưởng, lý tưởng, truyền thống, lòng yêu nước, đạo đức, lối sống lành mạnh và ý thức chấp hành Hiến pháp, pháp luật." },
          { pts: "0.25đ", kw: "6. Phụ nữ", detail: ": Nâng cao trình độ mọi mặt và đời sống vật chất, tinh thần; thực hiện tốt bình đẳng giới, tạo điều kiện phát triển tài năng." },
          { pts: "0.25đ", kw: "7. Cựu chiến binh", detail: ": Có cơ chế, chính sách tạo điều kiện và động viên tích cực tham gia xây dựng, bảo vệ Đảng, Nhà nước, nhân dân và chế độ XHCN." },
          { pts: "0.25đ", kw: "8. Người cao tuổi", detail: ": Quan tâm chăm sóc sức khỏe, tạo điều kiện hưởng thụ văn hóa, tiếp cận thông tin, sống vui, sống khỏe, sống hạnh phúc." }
        ]
      },
      {
        title: "2.3. Nhóm 3: Cộng đồng & Mặt trận Tổ quốc (9 → 12)",
        score: "1.0đ",
        theme: "blue",
        items: [
          { pts: "0.25đ", kw: "9. Các dân tộc", detail: ": Đoàn kết các dân tộc có vị trí chiến lược trong sự nghiệp cách mạng của nước ta." },
          { pts: "0.25đ", kw: "10. Tín ngưỡng, tôn giáo", detail: ": Là nhu cầu tinh thần của một bộ phận nhân dân, đang và sẽ tồn tại cùng dân tộc trong quá trình xây dựng CNXH." },
          { pts: "0.25đ", kw: "11. Người Việt Nam ở nước ngoài", detail: ": Hoàn thiện cơ chế, chính sách hỗ trợ đồng bào ổn định cuộc sống, phát triển kinh tế, tăng cường hợp tác hữu nghị." },
          { pts: "0.25đ", kw: "12. Mặt trận Tổ quốc & các đoàn thể", detail: ": Tăng cường củng cố tổ chức, nâng cao chất lượng cán bộ, đổi mới nội dung và phương thức hoạt động." }
        ]
      }
    ],
    lienHeScore: "1.5đ",
    lienHeStep1Lead: "Các giải pháp đồng bộ trên tiếp tục được Đảng ta khẳng định và cụ thể hóa mạnh mẽ trong giai đoạn phát triển mới thông qua các nghị quyết trọng tâm:",
    lienHeResolutions: [
      { tag: "Nghị quyết số 43-NQ/TW ngày 24/11/2023 của Ban Chấp hành Trung ương khóa XIII", kw: "về tiếp tục phát huy truyền thống, sức mạnh đại đoàn kết toàn dân tộc, xây dựng đất nước ta ngày càng phồn vinh, hạnh phúc", detail: " — Phát huy vai trò của mọi giai tầng, đặc biệt là thế hệ trẻ, đội ngũ trí thức, doanh nhân và Mặt trận Tổ quốc Việt Nam." },
      { tag: "Nghị quyết số 68-NQ/TW ngày 04/05/2025 của Bộ Chính trị", kw: "về phát triển kinh tế tư nhân", detail: " — Tạo môi trường thuận lợi để doanh nhân, người lao động phát huy tài năng đóng góp cho đất nước." }
    ],
    lienHeStep2Lead: "Là đại diện của thế hệ trẻ — sinh viên ngành Dược, bản thân tôi xác định trách nhiệm cụ thể:",
    lienHeStudent: [
      { kw: "Gương mẫu rèn luyện đạo đức, lối sống và pháp luật", detail: ": Sống có lý tưởng, nghiêm chỉnh chấp hành Hiến pháp, pháp luật, kỷ luật nhà trường và Quân đội." },
      { kw: "Tích cực tham gia hoạt động Đoàn – Hội & chăm sóc cộng đồng", detail: ": Tham gia chăm sóc sức khỏe người cao tuổi, gia đình chính sách, đồng bào vùng khó khăn bằng chính chuyên môn dược học của mình." }
    ],
    conclusion: {
      kw: "Hợp lực toàn dân vì Việt Nam hùng cường",
      detail: ": Thực hiện đồng bộ 12 giải pháp đối với mọi tầng lớp nhân dân sẽ khơi dậy mạnh mẽ nguồn lực con người, tạo sức mạnh tổng hợp đưa đất nước phát triển phồn vinh."
    }
  },

// ==================== CÂU 18 ====================
  {
    id: 18,
    cat: "c9",
    catLabel: "Chương 9: Tu dưỡng, rèn luyện để trở thành người công dân tốt, người lao động tốt",
    question: "Trình bày nội dung quan niệm về người công dân tốt, người lao động tốt? Liên hệ ý nghĩa đối với việc xây dựng con người trong xã hội hiện đại.",
    formula: "Người công dân tốt (9 ý - 2.25đ) + Người lao động tốt (5 ý: Khái niệm, Bản thân, Công việc, Mọi người - 1.25đ)",
    intro: {
      kw: "Con người là mục tiêu & động lực → Dẫn vào Công dân tốt & Lao động tốt",
      detail: ": Xây dựng con người Việt Nam phát triển toàn diện, vừa là người công dân tốt vừa là người lao động tốt là yêu cầu cốt lõi của xã hội hiện đại. Sau đây tôi xin trình bày nội dung quan niệm về người công dân tốt, người lao động tốt và liên hệ ý nghĩa thực tiễn."
    },
    coreScore: "3.5đ",
    groups: [
      {
        title: "2.1. Quan niệm về người công dân tốt (9 ý)",
        score: "2.25đ",
        theme: "blue",
        items: [
          { pts: "0.25đ", kw: "1. Khái niệm công dân tốt", detail: ": Công dân CHXHCN Việt Nam là người có quốc tịch Việt Nam; người công dân tốt là người thực hiện tốt quyền và nghĩa vụ cơ bản của công dân." },
          { pts: "0.25đ", kw: "2. Quyền nhân thân & đời sống riêng tư", detail: ": Quyền sống, bất khả xâm phạm thân thể, được pháp luật bảo hộ sức khỏe, danh dự, nhân phẩm, đời sống riêng tư." },
          { pts: "0.25đ", kw: "3. Quyền tự do cư trú, đi lại, tín ngưỡng", detail: ": Có nơi ở hợp pháp; tự do đi lại, cư trú; tự do tín ngưỡng, tôn giáo, theo hoặc không theo tôn giáo nào." },
          { pts: "0.25đ", kw: "4. Lao động là quyền và nghĩa vụ", detail: ": Của mọi công dân." },
          { pts: "0.25đ", kw: "5. Quyền tham gia quản lý nhà nước & xã hội", detail: ": Tham gia thảo luận, kiến nghị với cơ quan nhà nước các vấn đề chung của cơ sở, địa phương và cả nước." },
          { pts: "0.25đ", kw: "6. Vai trò của thanh niên", detail: ": Được tạo điều kiện học tập, lao động, giải trí, phát triển thể lực, trí tuệ, đạo đức; đi đầu trong lao động sáng tạo và bảo vệ Tổ quốc." },
          { pts: "0.25đ", kw: "7. Quyền & nghĩa vụ học tập, sáng tạo", detail: ": Quyền nghiên cứu khoa học, phát minh, sáng chế, sáng tạo văn học, nghệ thuật." },
          { pts: "0.25đ", kw: "8. Quyền khiếu nại, tố cáo", detail: ": Về hành vi trái pháp luật của cơ quan, tổ chức, cá nhân, góp phần thực hiện tiến bộ và công bằng xã hội." },
          { pts: "0.25đ", kw: "9. Yêu cầu với sinh viên đào tạo nghề", detail: ": Thể hiện là người có kiến thức, kỹ năng, hành động đúng quy tắc xử sự văn minh để trở thành công dân tốt." }
        ]
      },
      {
        title: "2.2. Quan niệm về người lao động tốt (5 ý)",
        score: "1.25đ",
        theme: "green",
        items: [
          { pts: "0.25đ", kw: "1. Khái niệm", detail: ": Người lao động tốt là người công dân tốt có khả năng lao động tốt." },
          { pts: "0.25đ", kw: "2. Đối với chính mình (Phẩm chất)", detail: ": Bản lĩnh chính trị vững vàng, trung với nước, hiếu với dân, tự cường; thương yêu con người, đạo đức nghề nghiệp trong sáng; Cần, kiệm, liêm, chính, chí công vô tư." },
          { pts: "0.25đ", kw: "3. Đối với chính mình (Tình yêu nghề)", detail: ": Yêu nghề, giữ đạo đức nghề nghiệp, say mê nghiên cứu sáng tạo, nhiệt tình cống hiến, tự chủ và có trách nhiệm cá nhân với công việc." },
          { pts: "0.25đ", kw: "4. Đối với công việc", detail: ": Là người được đào tạo nghề bài bản thông qua trường lớp hoặc truyền nghề." },
          { pts: "0.25đ", kw: "5. Đối với mọi người", detail: ": Sống có tinh thần tập thể; làm việc nhóm hoặc độc lập nhưng biết quan tâm vì lợi ích chung “mình vì mọi người”." }
        ]
      }
    ],
    lienHeScore: "1.0đ",
    lienHeStep1Lead: "Xây dựng mẫu hình người công dân tốt, người lao động tốt có ý nghĩa đặc biệt quan trọng trong kỷ nguyên số, được Đảng ta cụ thể hóa qua các nghị quyết, chỉ thị lớn:",
    lienHeResolutions: [
      { tag: "Chỉ thị số 07-CT/TW ngày 13/07/2026 của Bộ Chính trị", kw: "về đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh trong giai đoạn phát triển mới", detail: " — Rèn luyện phẩm chất cần, kiệm, liêm, chính, tinh thần dám nghĩ, dám làm, trách nhiệm với công việc." },
      { tag: "Nghị quyết số 80-NQ/TW ngày 07/01/2026 của Bộ Chính trị", kw: "về phát triển văn hóa Việt Nam", detail: " — Phát triển toàn diện nhân cách, văn hóa ứng xử văn minh và năng lực sáng tạo của người lao động." },
      { tag: "Nghị quyết số 57-NQ/TW ngày 22/12/2024 của Bộ Chính trị", kw: "về đột phá phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số quốc gia", detail: " — Nâng cao kỹ năng nghề nghiệp, làm chủ khoa học công nghệ trong xã hội hiện đại." }
    ],
    lienHeStep2Lead: "Liên hệ ý nghĩa đối với bản thân sinh viên ngành Dược:",
    lienHeStudent: [
      { kw: "Trở thành công dân gương mẫu", detail: ": Thực hiện đầy đủ quyền và nghĩa vụ công dân, tuân thủ pháp luật, ứng xử văn minh trong học tập và đời sống." },
      { kw: "Trở thành người lao động ngành dược tận tâm", detail: ": Không ngừng trau dồi kỹ năng nghề dược, giữ gìn đạo đức nghề nghiệp, bảo đảm chất lượng thuốc, có tinh thần làm việc nhóm và phương châm “mình vì mọi người” trong chăm sóc sức khỏe nhân dân." }
    ],
    conclusion: {
      kw: "Nền tảng xây dựng xã hội văn minh, hiện đại",
      detail: ": Phấn đấu trở thành người công dân tốt, người lao động tốt không chỉ khẳng định giá trị bản thân mà còn trực tiếp góp phần xây dựng xã hội Việt Nam hiện đại, nhân văn và phát triển."
    }
  }
];
