/**
 * Dữ liệu mẫu phục vụ bản Demo giao diện Cổng thông tin điện tử
 * Trung tâm GDNN - GDTX Dầu Tiếng (Trực thuộc Sở GD&ĐT TP. Hồ Chí Minh)
 * Ghi chú: Dữ liệu mang tính minh họa cho khảo sát, tư vấn và báo giá.
 */

window.PORTAL_DATA = {
  unit: {
    parentOrg: "SỞ GIÁO DỤC VÀ ĐÀO TẠO THÀNH PHỐ HỒ CHÍ MINH",
    name: "TRUNG TÂM GDNN – GDTX DẦU TIẾNG",
    fullName: "Trung tâm Giáo dục nghề nghiệp – Giáo dục thường xuyên Dầu Tiếng",
    slogan: "Giáo dục thường xuyên · Đào tạo nghề · Kết nối doanh nghiệp · Chuyển đổi số",
    address: "Khu trung tâm hành chính, xã Dầu Tiếng, Thành phố Hồ Chí Minh (địa chỉ mẫu)",
    phone: "0941 570 222",
    email: "nguyengiapgdtxdt2024@gmail.com",
    director: "Ông Nguyễn Văn Giáp — Phó Giám đốc phụ trách, kiêm Trưởng Ban Chuyển đổi số",
    techLead: "Ông Lưu Văn Dân — Phụ trách kỹ thuật, Ban Chuyển đổi số",
    domainNote: "Dự kiến tương thích chuẩn tên miền .hcm.edu.vn / .edu.vn theo TT 37/2020/TT-BGDĐT"
  },

  roles: [
    {
      id: "to_cm",
      label: "Tổ KHXH / Tổ KHTN",
      userName: "GV. Nguyễn Minh Tuấn (Tổ KHTN)",
      short: "Tổ chuyên môn",
      color: "blue",
      perms: "Soạn thảo & gửi học liệu, bài chuyên môn ở trạng thái Chờ duyệt."
    },
    {
      id: "hcth_tt",
      label: "Tổ HC-TH & CLB Truyền thông",
      userName: "BTV. Trần Thị Mai (Tổ HC-TH)",
      short: "Biên tập viên",
      color: "teal",
      perms: "Biên tập tin bài, rà soát văn bản & nội dung công khai, trình Lãnh đạo."
    },
    {
      id: "lanh_dao",
      label: "Lãnh đạo Trung tâm",
      userName: "Ông Nguyễn Văn Giáp (PGĐ phụ trách)",
      short: "Phê duyệt",
      color: "gold",
      perms: "Phê duyệt nội dung, yêu cầu chỉnh sửa hoặc xuất bản lên Cổng thông tin."
    },
    {
      id: "ban_cds",
      label: "Ban Chuyển đổi số",
      userName: "Ông Lưu Văn Dân (Ban CĐS)",
      short: "Quản trị kỹ thuật",
      color: "navy",
      perms: "Quản trị hệ thống, duyệt góp ý công khai, xem Audit Log, sao lưu & xuất dữ liệu."
    }
  ],

  externalLinks: [
    {
      id: "so_gddt",
      title: "Cổng thông tin Sở GD&ĐT TP.HCM",
      desc: "Văn bản chỉ đạo, kế hoạch và thông báo ngành",
      url: "https://edu.hochiminhcity.gov.vn/homehcm",
      group: "Cơ quan chủ quản",
      icon: "building"
    },
    {
      id: "giao_bai",
      title: "Hệ thống Giao bài & Học trực tuyến",
      desc: "Liên kết an toàn tới nền tảng giao bài hiện có",
      url: "https://edu.hochiminhcity.gov.vn/homehcm",
      group: "Học tập",
      icon: "book"
    },
    {
      id: "to_chuc_thi",
      title: "Hệ thống Tổ chức thi & Đánh giá",
      desc: "Không gian làm bài kiểm tra, khảo sát học viên",
      url: "https://edu.hochiminhcity.gov.vn/homehcm",
      group: "Học tập",
      icon: "check"
    },
    {
      id: "trao_doi",
      title: "Kênh Trao đổi công việc nội bộ",
      desc: "Kết nối giáo viên, cán bộ và các tổ chuyên môn",
      url: "https://edu.hochiminhcity.gov.vn/homehcm",
      group: "Điều hành",
      icon: "users"
    },
    {
      id: "chia_se_tl",
      title: "Kho Chia sẻ tài liệu dùng chung",
      desc: "Lưu trữ biểu mẫu, kế hoạch và hồ sơ chuyên môn",
      url: "https://edu.hochiminhcity.gov.vn/homehcm",
      group: "Điều hành",
      icon: "folder"
    },
    {
      id: "bieu_mau_online",
      title: "Biểu mẫu Thu thập thông tin",
      desc: "Khảo sát ý kiến, đăng ký nhu cầu học nghề trực tuyến",
      url: "https://edu.hochiminhcity.gov.vn/homehcm",
      group: "Tương tác",
      icon: "form"
    }
  ],

  categories: [
    { id: "tin-tuc", label: "Tin tức & Sự kiện" },
    { id: "thong-bao", label: "Thông báo" },
    { id: "day-va-hoc", label: "Hoạt động dạy và học" },
    { id: "tuyen-sinh", label: "Tuyển sinh & Hướng nghiệp" },
    { id: "chuyen-doi-so", label: "CĐS & Bình dân học vụ số" },
    { id: "cchc", label: "Cải cách hành chính" }
  ],

  initialArticles: [
    {
      id: "art-1",
      title: "Triển khai kế hoạch tuyển sinh GDTX cấp THPT và đào tạo nghề năm học 2026–2027",
      category: "tuyen-sinh",
      author: "Tổ HC-TH & CLB Truyền thông",
      status: "published",
      featured: true,
      isNotice: true,
      isNew: true,
      date: "2026-12-26",
      views: 1284,
      image: "assets/hero-campus.jpg",
      summary: "Trung tâm GDNN-GDTX Dầu Tiếng thông báo định hướng chỉ tiêu, quy trình tư vấn hướng nghiệp kết hợp học văn hóa và trung cấp nghề cho học viên trên địa bàn và các xã lân cận.",
      content: [
        "Nhằm tạo điều kiện thuận lợi cho học sinh tốt nghiệp THCS và người lao động có nhu cầu học tập suốt đời, Trung tâm Giáo dục nghề nghiệp – Giáo dục thường xuyên Dầu Tiếng xây dựng kế hoạch tuyển sinh năm học 2026–2027 theo hướng linh hoạt, gắn đào tạo với nhu cầu nhân lực thực tế.",
        "Học viên theo học hệ GDTX cấp THPT có thể đồng thời đăng ký học nghề trình độ sơ cấp và trung cấp (điện công nghiệp, công nghệ thông tin, kế toán doanh nghiệp, bảo trì thiết bị...) ngay tại Trung tâm thông qua mô hình liên kết với các trường cao đẳng, trung cấp và doanh nghiệp đối tác.",
        "Thông tin chi tiết về hồ sơ, mốc thời gian xét tuyển và đường dẫn biểu mẫu đăng ký trực tuyến sẽ được cập nhật công khai trên chuyên mục Tuyển sinh & Hướng nghiệp, không thu phí qua trung gian và không hiển thị quảng cáo."
      ]
    },
    {
      id: "art-2",
      title: "Hội nghị tập huấn 'Bình dân học vụ số' và ứng dụng công nghệ an toàn cho học viên, người dân",
      category: "chuyen-doi-so",
      author: "Ban Chuyển đổi số",
      status: "published",
      featured: true,
      isNotice: false,
      isNew: true,
      date: "2026-12-23",
      views: 946,
      image: "assets/news-digital.jpg",
      summary: "Chuyên đề trang bị kỹ năng sử dụng dịch vụ công trực tuyến, nhận diện lừa đảo mạng và khai thác học liệu số thiết yếu trên điện thoại thông minh.",
      content: [
        "Thực hiện phong trào Bình dân học vụ số theo định hướng của ngành Giáo dục và địa phương, Ban Chuyển đổi số Trung tâm phối hợp với các tổ chuyên môn tổ chức chuỗi buổi hướng dẫn thực hành trực tiếp tại phòng máy tính.",
        "Nội dung tập trung vào các kỹ năng sát sườn: sử dụng định danh điện tử, nộp hồ sơ hành chính trực tuyến, bảo mật mật khẩu hai lớp, tra cứu văn bản điện tử và khai thác tài nguyên học tập số an toàn.",
        "Toàn bộ tài liệu trình chiếu và sổ tay hướng dẫn ngắn gọn được đăng tải miễn phí tại chuyên mục Chuyển đổi số & Bình dân học vụ số để học viên, phụ huynh dễ tải về trên mạng 4G."
      ]
    },
    {
      id: "art-3",
      title: "Giờ thực hành nghề Điện – Kỹ thuật số gắn với tiêu chuẩn an toàn tại doanh nghiệp",
      category: "day-va-hoc",
      author: "Tổ KHTN",
      status: "published",
      featured: true,
      isNotice: false,
      isNew: false,
      date: "2026-12-19",
      views: 712,
      image: "assets/news-vocational.jpg",
      summary: "Học viên được hướng dẫn trực tiếp quy trình đấu nối, đo kiểm thiết bị và tác phong an toàn lao động theo sát yêu cầu tuyển dụng tại khu vực.",
      content: [
        "Trong học kỳ I năm học 2026–2027, Trung tâm tăng cường thời lượng thực hành chuyên sâu nhằm rút ngắn khoảng cách giữa kiến thức trên lớp và môi trường làm việc thực tế.",
        "Giáo viên phụ trách cùng kỹ thuật viên doanh nghiệp đối tác đánh giá trực tiếp từng thao tác kiểm tra an toàn điện, đọc sơ đồ mạch và xử lý tình huống sự cố cơ bản.",
        "Các sản phẩm thực hành tiêu biểu được ghi nhận làm tư liệu học tập chung và chia sẻ trong Thư viện & Học liệu số của Trung tâm."
      ]
    },
    {
      id: "art-4",
      title: "Ngày hội Tư vấn Hướng nghiệp và Kết nối Doanh nghiệp năm học 2026–2027",
      category: "tuyen-sinh",
      author: "Tổ HC-TH & CLB Truyền thông",
      status: "published",
      featured: false,
      isNotice: false,
      isNew: true,
      date: "2026-12-15",
      views: 685,
      image: "assets/news-career.jpg",
      summary: "Hơn 300 học viên tham gia lắng nghe chia sẻ về lộ trình học nghề song song văn hóa, nhu cầu tuyển dụng và kỹ năng phỏng vấn cơ bản.",
      content: [
        "Chương trình mang đến góc nhìn thực tế về thị trường lao động địa phương, giúp học viên lớp 10, 11, 12 sớm xác định thế mạnh bản thân và lựa chọn ngành nghề phù hợp.",
        "Đại diện các đơn vị tuyển dụng đã trực tiếp giải đáp thắc mắc về chế độ thực tập, chứng chỉ nghề và cơ hội việc làm ngay sau tốt nghiệp."
      ]
    },
    {
      id: "art-5",
      title: "Thông báo công khai các báo cáo giáo dục định kỳ theo Thông tư 09/2024/TT-BGDĐT",
      category: "thong-bao",
      author: "Tổ HC-TH & CLB Truyền thông",
      status: "published",
      featured: false,
      isNotice: true,
      isNew: true,
      date: "2026-12-12",
      views: 1054,
      image: "assets/news-cchc.jpg",
      summary: "Cổng thông tin lưu trữ và cho phép phụ huynh, học viên, xã hội tra cứu đầy đủ báo cáo thường niên và dữ liệu công khai trong ít nhất 05 năm học liên tiếp.",
      content: [
        "Thực hiện quy chế công khai đối với cơ sở giáo dục theo Thông tư số 09/2024/TT-BGDĐT, Trung tâm thiết lập chuyên mục Công khai giáo dục cho phép tra cứu nhanh theo từng năm học từ 2022–2023 đến 2026–2027.",
        "Mọi văn bản công khai đều kèm số ký hiệu, ngày ban hành, tệp PDF gốc để xem trực tiếp trên trình duyệt hoặc tải về lưu trữ."
      ]
    },
    {
      id: "art-6",
      title: "Tổ KHXH sinh hoạt chuyên môn đổi mới phương pháp ôn tập và kiểm tra đánh giá",
      category: "day-va-hoc",
      author: "Tổ KHXH",
      status: "published",
      featured: false,
      isNotice: false,
      date: "2026-12-08",
      views: 534,
      image: "assets/news-classroom.jpg",
      summary: "Các giáo viên Ngữ văn, Lịch sử, Địa lý thống nhất bộ câu hỏi định hướng phát triển năng lực và ngân hàng học liệu số dùng chung.",
      content: [
        "Buổi sinh hoạt chuyên môn tập trung chia sẻ kinh nghiệm thiết kế bài giảng trực quan, dễ theo dõi trên thiết bị di động cho học viên hệ GDTX.",
        "Bộ đề cương ôn tập sau khi được rà soát sẽ gửi qua quy trình phê duyệt 4 bước trước khi xuất bản lên Thư viện & Học liệu số."
      ]
    },
    {
      id: "art-7",
      title: "Công khai quy trình tiếp nhận, giải quyết thủ tục hành chính và lịch tiếp công dân",
      category: "cchc",
      author: "Tổ HC-TH & CLB Truyền thông",
      status: "published",
      featured: false,
      isNotice: true,
      date: "2026-12-04",
      views: 492,
      image: "assets/news-cchc.jpg",
      summary: "Niêm yết rõ thành phần hồ sơ, thời gian xử lý và đầu mối phụ trách đối với các thủ tục chuyển trường, xác nhận học viên và cấp bản sao văn bằng.",
      content: [
        "Nhằm nâng cao mức độ hài lòng của học viên và phụ huynh, Trung tâm rà soát chuẩn hóa các biểu mẫu hành chính dưới định dạng PDF/DOCX gọn nhẹ, dễ điền.",
        "Mọi vướng mắc về hồ sơ có thể gửi trực tiếp tại mục Liên hệ & Góp ý (được kiểm duyệt trước khi hiển thị công khai) hoặc gọi điện đến đầu mối phụ trách."
      ]
    },
    {
      id: "art-8",
      title: "Dự thảo bài viết chuyên đề: Hướng dẫn ôn tập Toán thực tế học kỳ I khối 12",
      category: "day-va-hoc",
      author: "Tổ KHTN",
      status: "pending_edit",
      featured: false,
      isNotice: false,
      date: "2026-12-27",
      views: 0,
      image: "assets/news-classroom.jpg",
      summary: "Bài chuyên môn do Tổ KHTN gửi lên hệ thống ở trạng thái Chờ biên tập — minh họa quy trình duyệt bài 4 bước.",
      content: [
        "Bài viết tổng hợp 12 dạng bài toán ứng dụng thường gặp trong đề kiểm tra cuối kỳ I khối 12 hệ GDTX, kèm hướng dẫn giải ngắn gọn từng bước.",
        "Đề nghị Tổ Hành chính – Tổng hợp & CLB Truyền thông rà soát thể thức trình bày trước khi trình Lãnh đạo Trung tâm phê duyệt xuất bản."
      ]
    },
    {
      id: "art-9",
      title: "Tổng kết hoạt động CLB Truyền thông và kế hoạch đưa tin Tết Nguyên đán 2027",
      category: "tin-tuc",
      author: "Tổ HC-TH & CLB Truyền thông",
      status: "pending_approval",
      featured: false,
      isNotice: false,
      date: "2026-12-28",
      views: 0,
      image: "assets/news-campus-life.jpg",
      summary: "Bản tin đã biên tập xong thể thức, đang chờ Lãnh đạo Trung tâm (Ông Nguyễn Văn Giáp) phê duyệt để xuất bản lên Trang chủ.",
      content: [
        "CLB Truyền thông/Sự kiện báo cáo kết quả sản xuất 24 tin ảnh, 06 infographic tuyên truyền tuyển sinh và an toàn giao thông trong học kỳ I.",
        "Dự kiến trong tháng 01/2027 sẽ phối hợp Ban Chuyển đổi số đăng tải bộ lịch công tác nghỉ Tết và hướng dẫn tự học trực tuyến."
      ]
    }
  ],

  documents: [
    {
      id: "doc-1",
      code: "145/TB-GDNNGDTX",
      type: "Thông báo",
      date: "2026-12-24",
      issuer: "Ban Giám đốc",
      title: "Thông báo kế hoạch kiểm tra cuối học kỳ I và lịch nghỉ Tết Dương lịch năm 2027",
      summary: "Hướng dẫn lịch kiểm tra tập trung các khối 10, 11, 12 hệ GDTX cấp THPT và công tác trực bảo đảm an toàn cơ sở vật chất.",
      size: "420 KB",
      pages: 2
    },
    {
      id: "doc-2",
      code: "88/KH-GDNNGDTX",
      type: "Kế hoạch",
      date: "2026-12-18",
      issuer: "Ban Chuyển đổi số",
      title: "Kế hoạch triển khai phong trào 'Bình dân học vụ số' giai đoạn 2026–2027",
      summary: "Lộ trình tổ chức các lớp phổ cập kỹ năng số cơ bản cho học viên, cán bộ và người dân khu vực xã Dầu Tiếng.",
      size: "685 KB",
      pages: 4
    },
    {
      id: "doc-3",
      code: "62/QĐ-GDNNGDTX",
      type: "Quyết định",
      date: "2026-12-10",
      issuer: "Ban Giám đốc",
      title: "Quyết định ban hành Quy chế hoạt động và phân quyền quản trị Cổng thông tin điện tử",
      summary: "Quy định rõ trách nhiệm gửi bài, biên tập, phê duyệt nội dung, quản trị kỹ thuật và bảo đảm an toàn thông tin.",
      size: "510 KB",
      pages: 5
    },
    {
      id: "doc-4",
      code: "312/CV-GDNNGDTX",
      type: "Công văn",
      date: "2026-11-28",
      issuer: "Tổ HC-TH",
      title: "V/v phối hợp tổ chức tư vấn hướng nghiệp và kết nối doanh nghiệp tuyển dụng năm học 2026–2027",
      summary: "Gửi các cơ sở giáo dục nghề nghiệp liên kết và doanh nghiệp đối tác về chương trình hội thảo hướng nghiệp.",
      size: "310 KB",
      pages: 2
    },
    {
      id: "doc-5",
      code: "BM-01/HC",
      type: "Biểu mẫu",
      date: "2026-11-15",
      issuer: "Tổ HC-TH",
      title: "Đơn đăng ký xét tuyển học văn hóa GDTX cấp THPT kết hợp học nghề (Mẫu cập nhật)",
      summary: "Biểu mẫu dành cho thí sinh nộp trực tiếp tại bộ phận tiếp nhận hồ sơ hoặc tham khảo điền trực tuyến.",
      size: "190 KB",
      pages: 1
    },
    {
      id: "doc-6",
      code: "BM-04/ĐT",
      type: "Biểu mẫu",
      date: "2026-10-22",
      issuer: "Tổ HC-TH",
      title: "Phiếu đề nghị xác nhận đang theo học / cấp bản sao giấy chứng nhận hoàn thành chương trình",
      summary: "Thủ tục hành chính giải quyết trong ngày làm việc đối với học viên đang học và cựu học viên.",
      size: "165 KB",
      pages: 1
    },
    {
      id: "doc-7",
      code: "14/QC-GDNNGDTX",
      type: "Quy chế",
      date: "2026-09-12",
      issuer: "Ban Giám đốc",
      title: "Quy chế thực hiện công khai giáo dục theo Thông tư số 09/2024/TT-BGDĐT",
      summary: "Xác định danh mục thông tin, biểu mẫu công khai, thời điểm cập nhật và lưu trữ tối thiểu 05 năm học.",
      size: "740 KB",
      pages: 6
    }
  ],

  disclosures: [
    // 5 năm học liên tiếp theo Thông tư 09/2024/TT-BGDĐT
    { id: "ck-1", schoolYear: "2026–2027", group: "Báo cáo thường niên", code: "BC-01/2026", title: "Báo cáo thường niên năm học 2026–2027 (Cập nhật giữa kỳ)", date: "2026-12-10", size: "1.2 MB" },
    { id: "ck-2", schoolYear: "2026–2027", group: "Thông tin chung & Tổ chức", code: "CK-02/2026", title: "Công khai thông tin chung, sứ mệnh, cơ cấu tổ chức và bộ máy lãnh đạo", date: "2026-09-05", size: "540 KB" },
    { id: "ck-3", schoolYear: "2026–2027", group: "Điều kiện đảm bảo chất lượng", code: "CK-03/2026", title: "Công khai đội ngũ giáo viên, nhân viên và cơ sở vật chất phòng thực hành", date: "2026-09-08", size: "690 KB" },
    { id: "ck-4", schoolYear: "2026–2027", group: "Thu – chi tài chính", code: "CK-04/2026", title: "Công khai dự toán thu – chi và mức thu học phí, dịch vụ hỗ trợ năm học 2026–2027", date: "2026-09-15", size: "480 KB" },

    { id: "ck-5", schoolYear: "2025–2026", group: "Báo cáo thường niên", code: "BC-01/2025", title: "Báo cáo thường niên kết quả hoạt động giáo dục năm học 2025–2026", date: "2026-06-20", size: "1.4 MB" },
    { id: "ck-6", schoolYear: "2025–2026", group: "Chất lượng giáo dục", code: "CK-05/2025", title: "Công khai kết quả tốt nghiệp THPT GDTX và tỷ lệ cấp chứng chỉ nghề 2025–2026", date: "2026-07-15", size: "510 KB" },
    { id: "ck-7", schoolYear: "2025–2026", group: "Thu – chi tài chính", code: "CK-04/2025", title: "Công khai quyết toán thu – chi tài chính năm học 2025–2026", date: "2026-06-30", size: "620 KB" },

    { id: "ck-8", schoolYear: "2024–2025", group: "Báo cáo thường niên", code: "BC-01/2024", title: "Báo cáo thường niên và kế hoạch cải tiến chất lượng 5 năm (giai đoạn 2024–2029)", date: "2025-06-18", size: "1.1 MB" },
    { id: "ck-9", schoolYear: "2024–2025", group: "Điều kiện đảm bảo chất lượng", code: "CK-03/2024", title: "Công khai thiết bị dạy nghề, thư viện và hạ tầng CNTT năm học 2024–2025", date: "2024-09-20", size: "460 KB" },

    { id: "ck-10", schoolYear: "2023–2024", group: "Báo cáo thường niên", code: "BC-01/2023", title: "Báo cáo công khai tổng kết năm học 2023–2024 (Lưu trữ hồ sơ)", date: "2024-06-14", size: "980 KB" },
    { id: "ck-11", schoolYear: "2023–2024", group: "Thu – chi tài chính", code: "CK-04/2023", title: "Công khai tài chính và sử dụng ngân sách năm học 2023–2024", date: "2024-06-28", size: "410 KB" },

    { id: "ck-12", schoolYear: "2022–2023", group: "Báo cáo thường niên", code: "BC-01/2022", title: "Báo cáo công khai chất lượng giáo dục và đội ngũ năm học 2022–2023", date: "2023-06-16", size: "920 KB" },
    { id: "ck-13", schoolYear: "2022–2023", group: "Chất lượng giáo dục", code: "CK-05/2022", title: "Công khai kết quả học tập, rèn luyện và đào tạo nghề năm học 2022–2023", date: "2023-07-10", size: "390 KB" }
  ],

  libraryItems: [
    { id: "lib-1", title: "Bài giảng điện tử: Dòng điện xoay chiều và an toàn điện dân dụng", dept: "Tổ KHTN", type: "Bài giảng", format: "PDF / PPTX", grade: "Khối 12 · Nghề Điện", date: "2026-12-20", downloads: 218, image: "assets/news-vocational.jpg" },
    { id: "lib-2", title: "Đề cương ôn tập học kỳ I môn Ngữ văn GDTX cấp THPT", dept: "Tổ KHXH", type: "Đề cương", format: "PDF", grade: "Khối 10–12", date: "2026-12-16", downloads: 342, image: "assets/lib-library.jpg" },
    { id: "lib-3", title: "Sổ tay thực hành: Nhận diện lừa đảo trực tuyến & bảo mật 2 lớp", dept: "Ban CĐS", type: "Học liệu số", format: "PDF", grade: "Cộng đồng / Học viên", date: "2026-12-14", downloads: 405, image: "assets/news-digital.jpg" },
    { id: "lib-4", title: "Video ngắn: Quy trình nộp hồ sơ dịch vụ công trực tuyến trên điện thoại", dept: "Ban CĐS", type: "Video", format: "MP4 (4 phút)", grade: "Bình dân học vụ số", date: "2026-12-11", downloads: 294, image: "assets/news-cchc.jpg" },
    { id: "lib-5", title: "Tài liệu chuyên đề: Ứng dụng bảng tính cơ bản trong quản lý kinh doanh nhỏ", dept: "Tổ KHTN", type: "Học liệu nghề", format: "PDF / XLSX", grade: "Tin học ứng dụng", date: "2026-12-07", downloads: 176, image: "assets/news-classroom.jpg" },
    { id: "lib-6", title: "Tư liệu Lịch sử địa phương: Dầu Tiếng trong tiến trình xây dựng và phát triển", dept: "Tổ KHXH", type: "Học liệu số", format: "PDF", grade: "Khối 10–12", date: "2026-11-30", downloads: 263, image: "assets/news-campus-life.jpg" }
  ],

  gallery: [
    { id: "gal-1", title: "Khuôn viên Trung tâm xanh, sạch, hiện đại", cat: "Cơ sở vật chất", date: "2026-12", image: "assets/hero-campus.jpg" },
    { id: "gal-2", title: "Giờ thực hành nghề Điện & kỹ thuật an toàn", cat: "Đào tạo nghề", date: "2026-12", image: "assets/news-vocational.jpg" },
    { id: "gal-3", title: "Lớp tập huấn Bình dân học vụ số tại phòng máy", cat: "Chuyển đổi số", date: "2026-12", image: "assets/news-digital.jpg" },
    { id: "gal-4", title: "Ngày hội Tư vấn Hướng nghiệp & Kết nối doanh nghiệp", cat: "Hướng nghiệp", date: "2026-12", image: "assets/news-career.jpg" },
    { id: "gal-5", title: "Không gian Thư viện & Học liệu số thân thiện", cat: "Học liệu số", date: "2026-11", image: "assets/lib-library.jpg" },
    { id: "gal-6", title: "Giờ học tương tác trên lớp hệ GDTX cấp THPT", cat: "Dạy và học", date: "2026-11", image: "assets/news-classroom.jpg" },
    { id: "gal-7", title: "Bộ phận tiếp nhận & hỗ trợ thủ tục hành chính", cat: "Cải cách HC", date: "2026-11", image: "assets/news-cchc.jpg" },
    { id: "gal-8", title: "Hoạt động ngoại khóa & gắn kết thầy trò", cat: "Đời sống học viên", date: "2026-11", image: "assets/news-campus-life.jpg" }
  ],

  initialSchedule: [
    { id: "sch-1", date: "2026-12-28", time: "07:30 – 09:00", title: "Họp giao ban đầu tuần Ban Giám đốc và các tổ trưởng chuyên môn", owner: "Ban Giám đốc", location: "Phòng họp số 1", note: "Rà soát tiến độ kiểm tra HK I" },
    { id: "sch-2", date: "2026-12-28", time: "14:00 – 16:30", title: "Rà soát dữ liệu Công khai giáo dục theo Thông tư 09/2024/TT-BGDĐT", owner: "Tổ HC-TH", location: "Phòng Hành chính", note: "Chuẩn hóa tệp PDF 5 năm học" },
    { id: "sch-3", date: "2026-12-29", time: "08:00 – 11:00", title: "Thực hành chuyên đề 'Bình dân học vụ số' cho học viên khóa mới", owner: "Ban CĐS", location: "Phòng máy tính 02", note: "Ông Lưu Văn Dân phụ trách" },
    { id: "sch-4", date: "2026-12-30", time: "09:00 – 11:30", title: "Sinh hoạt chuyên môn liên tổ KHXH – KHTN về học liệu số", owner: "Tổ KHTN & KHXH", location: "Hội trường nhỏ", note: "Báo cáo đề cương HK I" },
    { id: "sch-5", date: "2026-12-31", time: "13:30 – 15:30", title: "Kiểm tra hệ thống phòng thực hành điện và an toàn PCCC trước kỳ nghỉ", owner: "Tổ HC-TH", location: "Xưởng thực hành", note: "Lập biên bản kiểm tra" },
    { id: "sch-6", date: "2027-01-04", time: "07:30 – 08:30", title: "Chào cờ đầu năm và phổ biến lịch công tác tháng 01/2027", owner: "Ban Giám đốc", location: "Sân Trung tâm", note: "Toàn thể CB-GV-HV" },
    { id: "sch-7", date: "2027-01-07", time: "14:00 – 16:00", title: "Làm việc với doanh nghiệp đối tác về chương trình thực tập nghề", owner: "Ban Giám đốc", location: "Phòng họp số 1", note: "Ký biên bản phối hợp" },
    { id: "sch-8", date: "2027-01-12", time: "08:00 – 10:30", title: "Tập huấn vận hành quy trình duyệt tin 4 bước trên Cổng thông tin", owner: "Ban CĐS", location: "Phòng máy tính 01", note: "CLB Truyền thông & các tổ" },
    { id: "sch-9", date: "2027-01-18", time: "14:00 – 16:30", title: "Hội nghị sơ kết học kỳ I năm học 2026–2027", owner: "Ban Giám đốc", location: "Hội trường lớn", note: "Toàn thể viên chức" },
    { id: "sch-10", date: "2027-01-25", time: "08:30 – 11:00", title: "Kiểm tra định kỳ công tác sao lưu dữ liệu và bảo mật website", owner: "Ban CĐS", location: "Trực tuyến / Phòng CĐS", note: "Báo cáo định kỳ tháng" }
  ],

  initialFeedback: [
    {
      id: "fb-1",
      sender: "Phụ huynh học viên Nguyễn Thị H.",
      email: "phuhuynh.***@gmail.com",
      topic: "Tuyển sinh & Hướng nghiệp",
      question: "Học viên học GDTX cấp THPT có thể đăng ký học thêm chứng chỉ nghề Điện hoặc Tin học cùng lúc không?",
      reply: "Có. Trung tâm tổ chức mô hình học văn hóa kết hợp đào tạo nghề phù hợp thời khóa biểu, giúp học viên tiết kiệm thời gian và có cơ hội nhận đồng thời bằng THPT và chứng chỉ/bằng nghề.",
      status: "approved",
      date: "2026-12-20"
    },
    {
      id: "fb-2",
      sender: "Trần Minh Quân (xã Dầu Tiếng)",
      email: "quan.***@gmail.com",
      topic: "Công khai & Văn bản",
      question: "Em muốn tải lại báo cáo công khai năm học 2023–2024 thì tìm ở mục nào trên website?",
      reply: "Anh/chị vào mục 'Công khai giáo dục' trên thanh truy cập nhanh, chọn bộ lọc Năm học '2023–2024' để xem trực tiếp hoặc tải tệp PDF. Hệ thống lưu trữ tối thiểu 05 năm học liên tiếp.",
      status: "approved",
      date: "2026-12-18"
    },
    {
      id: "fb-3",
      sender: "Lê Hoàng Nam",
      email: "nam.***@gmail.com",
      topic: "Lịch công tác",
      question: "Cổng thông tin có cho phép in lịch công tác tuần ra giấy A4 để dán bảng tin không?",
      reply: "",
      status: "pending",
      date: "2026-12-27"
    }
  ],

  initialAuditLogs: [
    {
      id: "log-1",
      time: "28/12/2026 09:42",
      actor: "BTV. Trần Thị Mai",
      role: "Tổ HC-TH & CLB Truyền thông",
      action: "Trình phê duyệt",
      target: "Tổng kết hoạt động CLB Truyền thông và kế hoạch đưa tin Tết Nguyên đán 2027",
      note: "Đã rà soát thể thức, chính tả và ảnh minh họa."
    },
    {
      id: "log-2",
      time: "27/12/2026 16:15",
      actor: "GV. Nguyễn Minh Tuấn",
      role: "Tổ KHXH / Tổ KHTN",
      action: "Gửi bài chờ duyệt",
      target: "Dự thảo bài viết chuyên đề: Hướng dẫn ôn tập Toán thực tế học kỳ I khối 12",
      note: "Tải kèm đề cương ôn tập từ Tổ KHTN."
    },
    {
      id: "log-3",
      time: "26/12/2026 10:08",
      actor: "Ông Nguyễn Văn Giáp",
      role: "Lãnh đạo Trung tâm",
      action: "Phê duyệt & Xuất bản",
      target: "Triển khai kế hoạch tuyển sinh GDTX cấp THPT và đào tạo nghề năm học 2026–2027",
      note: "Hiển thị tin nổi bật trên Trang chủ."
    },
    {
      id: "log-4",
      time: "24/12/2026 08:30",
      actor: "Ông Lưu Văn Dân",
      role: "Ban Chuyển đổi số",
      action: "Sao lưu hệ thống",
      target: "CSDL + Kho tệp đính kèm PDF",
      note: "Bản sao tự động lưu tách biệt máy chủ chính tại Việt Nam."
    }
  ],

  staff: [
    {
      group: "Lãnh đạo Trung tâm",
      members: [
        { name: "Ông Nguyễn Văn Giáp", role: "Phó Giám đốc phụ trách, kiêm Trưởng Ban Chuyển đổi số", responsibility: "Chỉ đạo chung, phê duyệt nội dung xuất bản và đầu mối triển khai Cổng thông tin." }
      ]
    },
    {
      group: "Ban Chuyển đổi số",
      members: [
        { name: "Ông Lưu Văn Dân", role: "Thành viên phụ trách kỹ thuật", responsibility: "Quản trị kỹ thuật, phân quyền tài khoản, theo dõi nhật ký Audit Log, an toàn thông tin và sao lưu." }
      ]
    },
    {
      group: "Tổ Hành chính – Tổng hợp & CLB Truyền thông/Sự kiện",
      members: [
        { name: "Bộ phận Biên tập & Văn thư", role: "Biên tập viên & Quản lý văn bản", responsibility: "Biên tập tin bài, đăng tải văn bản – biểu mẫu, cập nhật lịch công tác và nội dung công khai TT 09/2024." }
      ]
    },
    {
      group: "Tổ KHXH & Tổ KHTN",
      members: [
        { name: "Giáo viên các tổ chuyên môn", role: "Cộng tác viên chuyên môn", responsibility: "Gửi học liệu số, bài viết hoạt động dạy và học ở trạng thái chờ duyệt." }
      ]
    }
  ]
};
