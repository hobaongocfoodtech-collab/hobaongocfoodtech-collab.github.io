/* ==========================================================================
   Bilingual Dictionary (VI / EN) & Full Interactive Portfolio Functionality
   ========================================================================== */

const translations = {
  vi: {
    'nav.subtitle': 'Food Tech · R&D · AI',
    'nav.pillars': 'Chuyên môn',
    'nav.experience': 'Kinh nghiệm',
    'nav.publications': 'Công bố',
    'nav.credentials': 'Học vấn & Chứng chỉ',
    'nav.gallery': 'Hoạt động',
    'nav.contact': 'Liên hệ',
    'nav.print': 'PDF',
    'nav.cta': 'Liên hệ',

    'hero.badge': 'Nghiên cứu sinh Tiến sĩ Công nghệ Thực phẩm · IUH',
    'hero.taglineAccent': 'Công nghệ Thực phẩm',
    'hero.tagline2': '· Bao bì R&D & Ứng dụng AI',
    'hero.desc': 'Nghiên cứu sinh Công nghệ Thực phẩm và Chuyên viên Bao bì – R&D Thực phẩm với hơn 4 năm kinh nghiệm làm việc trong ngành. Định hướng nghiên cứu tập trung vào chế biến thực phẩm bền vững, vật liệu bao gói thực phẩm và ứng dụng Thị giác máy tính (YOLO) trong đánh giá chất lượng nông sản.',
    'hero.ctaPubs': 'Danh mục Công bố Khoa học',
    'hero.ctaExp': 'Kinh nghiệm Làm việc',
    'hero.photoCaptionPrefix': 'Báo cáo tại',
    'hero.photoCaptionMid': '— Bài báo:',
    'hero.currentRoleLabel': 'Vị trí hiện tại',
    'hero.currentRole': 'Chuyên viên Bao bì · Vietinter Foods',

    'kpi.pubsLabel': 'Công bố Khoa học',
    'kpi.pubsSub': '3 bài tác giả chính · 4 bài tác giả tham gia (5 Tạp chí · 2 Hội nghị)',
    'kpi.expLabel': 'Năm Kinh nghiệm',
    'kpi.expSub': 'Bao bì · R&D Thực phẩm · Tư vấn kỹ thuật B2B',
    'kpi.gpaLabel': 'GPA Thạc sĩ (Loại Giỏi)',
    'kpi.gpaSub': '8.20/10 · Học bổng NCKH Thạc sĩ IUH',
    'kpi.certLabel': 'Chứng chỉ & Đào tạo',
    'kpi.certSub': 'Coursera (UIUC, UPenn) · Google & Gemini · IP Vietnam',

    'pillars.kicker': '01 · LĨNH VỰC CHUYÊN MÔN',
    'pillars.title': 'Các nhóm chuyên môn chính',
    'pillars.lead': 'Ba hướng công việc và nghiên cứu chính trong lĩnh vực Công nghệ Thực phẩm và ứng dụng công nghệ số.',
    'pillars.p1Tag': 'CÔNG NGHIỆP',
    'pillars.p1Title': 'Bao bì & R&D Thực phẩm',
    'pillars.p1Desc': 'Phát triển sản phẩm thực phẩm và quản lý thông số kỹ thuật bao bì từ quy mô phòng thí nghiệm đến sản xuất.',
    'pillars.p1i1': 'Nghiên cứu công thức & cấu trúc sản phẩm',
    'pillars.p1i2': 'Kỹ thuật bao bì & quản lý vật tư (BOM)',
    'pillars.p1i3': 'Thử nghiệm dây chuyền & chuẩn hóa SOP',
    'pillars.p2Tag': 'NGHIÊN CỨU',
    'pillars.p2Title': 'Khoa học Thực phẩm Bền vững',
    'pillars.p2Desc': 'Nghiên cứu ứng dụng nguyên liệu tự nhiên, tận dụng phụ phẩm nông nghiệp và công nghệ bảo quản thực phẩm.',
    'pillars.p2i1': 'Phụ phẩm nông nghiệp & thực phẩm thực vật',
    'pillars.p2i2': 'Phát triển các dòng sản phẩm tự nhiên không sử dụng phụ gia',
    'pillars.p2i3': 'Phân tích cấu trúc, cảm quan & thống kê',
    'pillars.p3Tag': 'CÔNG NGHỆ SỐ',
    'pillars.p3Title': 'AI & Thị giác Máy tính',
    'pillars.p3Desc': 'Ứng dụng học máy và thị giác máy tính trong đánh giá chất lượng nông sản và phân tích dữ liệu thực nghiệm.',
    'pillars.p3i1': 'Thị giác máy tính & phân loại chất lượng',
    'pillars.p3i2': 'Phân tích dữ liệu & học máy',
    'pillars.p3i3': 'Ứng dụng AI trong giảng dạy & nghiên cứu',

    'exp.kicker': '02 · KINH NGHIỆM LÀM VIỆC',
    'exp.title': 'Quá trình công tác trong ngành Thực phẩm',
    'exp.lead': 'Kinh nghiệm thực tế qua các vị trí R&D sản phẩm, kỹ thuật bao bì, phân tích phòng thí nghiệm và tư vấn kỹ thuật nguyên liệu B2B.',
    'exp.fAll': 'Tất cả (6)',
    'exp.fRdPack': 'Bao bì & R&D (4)',
    'exp.fB2b': 'Tư vấn B2B (1)',
    'exp.fLab': 'Phân tích ISO/TCVN (1)',
    'exp.present': 'Hiện tại',
    'exp.currentBadge': 'Hiện tại',
    'exp.tagPackaging': 'Bao bì Thực phẩm',
    'exp.tagRD': 'R&D Sản phẩm',
    'exp.tagB2B': 'Tư vấn Kỹ thuật B2B',
    'exp.tagEnv': 'ISO / TCVN',
    'exp.tagBakery': 'Bakery R&D',
    'exp.e1Role': 'Chuyên viên Bao bì (Packaging Specialist)',
    'exp.e1b1': 'Thiết kế và kiểm soát thông số kỹ thuật bao bì mềm & cứng (màng PVDC, thermoforming, tiệt trùng retort, thùng carton, ...).',
    'exp.e1b2': 'Xử lý sự cố kỹ thuật trên dây chuyền (tách lớp màng, lỗi tạo hình), phối hợp thử nghiệm dây chuyền (line trial) và phê duyệt tiêu chuẩn bao bì.',
    'exp.e1b3': 'Quản lý định mức nguyên vật liệu bao bì (BOM) và tối ưu chi phí vật tư đóng gói.',
    'exp.e2Role': 'Chuyên viên R&D (R&D Specialist)',
    'exp.e2b1': 'Tiếp nhận brief kinh doanh và nghiên cứu dòng sản phẩm xúc xích/lạp xưởng đáp ứng tiêu chí cảm quan và giá thành mục tiêu.',
    'exp.e2b2': 'Ứng dụng hệ nhũ tương thịt kết hợp protein chức năng, phosphate và tinh bột biến tính để ổn định cấu trúc sản phẩm.',
    'exp.e2b3': 'Chuyển giao quy trình từ quy mô phòng thí nghiệm (Lab-scale) sang sản xuất đại trà.',
    'exp.e3Role': 'Nhân viên Kinh doanh (Tư vấn Kỹ thuật B2B)',
    'exp.e3Org': 'Công ty TNHH TM Minh Thái Lộc · TP. Hồ Chí Minh',
    'exp.e3b1': 'Phân tích nhu cầu thị trường và phát triển khách hàng doanh nghiệp (B2B) cho các nhóm nguyên liệu thực phẩm.',
    'exp.e3b2': 'Tư vấn công năng nguyên liệu, đề xuất giải pháp kỹ thuật hỗ trợ quy trình và chất lượng sản phẩm cho khách hàng.',
    'exp.e3b3': 'Đàm phán hợp đồng thương mại, xây dựng chính sách giá và hỗ trợ kỹ thuật sau bán hàng (CRM).',
    'exp.e4Role': 'Nhân viên Kỹ thuật',
    'exp.e4Org': 'Trung tâm Phân tích Môi trường CAE',
    'exp.e4b1': 'Thực hiện quy trình lấy mẫu hiện trường theo tiêu chuẩn ISO/TCVN, đảm bảo tính đại diện của dữ liệu phân tích.',
    'exp.e4b2': 'Phân tích chỉ tiêu hóa – lý tại phòng thí nghiệm và xử lý số liệu đánh giá kỹ thuật tại nhà máy.',
    'exp.e5Role': 'Nhân viên R&D',
    'exp.e5Org': 'Công ty Thực phẩm Huy Tuấn',
    'exp.e5b1': 'Phát triển các dòng thịt chế biến (thịt viên, chả) từ nguyên liệu đông lạnh nhập khẩu (Mỹ, Ấn Độ, Hàn Quốc), đánh giá cấu trúc protein sau cấp/rã đông.',
    'exp.e5b2': 'Xây dựng quy trình sản xuất chuẩn (SOP) cho sản phẩm mới và phối hợp giám sát tuân thủ quy trình công nghệ.',
    'exp.e6Role': 'Nhân viên R&D',
    'exp.e6b1': 'Tạo mẫu và thử nghiệm bánh tươi, bánh trung thu; kiểm soát thông số kỹ thuật trong quá trình nướng.',
    'exp.e6b2': 'Giám sát thông số dây chuyền (In-process Control) nhằm hạn chế sai lệch kỹ thuật và cập nhật tài liệu tiêu chuẩn chất lượng.',

    'pubs.kicker': '03 · CÔNG BỐ KHOA HỌC',
    'pubs.title': 'Danh mục Công bố Khoa học',
    'pubs.lead': 'Tổng cộng 7 bài (3 bài tác giả chính, 4 bài tác giả tham gia), gồm 5 bài báo Tạp chí và 2 bài Kỷ yếu Hội nghị.',
    'pubs.searchPlaceholder': 'Tìm theo từ khóa, năm, tạp chí...',
    'pubs.empty': 'Không tìm thấy bài báo phù hợp với từ khóa hiện tại.',
    'pubs.fAll': 'Tất cả (7)',
    'pubs.fJournal': 'Tạp chí (5)',
    'pubs.fConf': 'Hội nghị (2)',
    'pubs.fFirst': 'Tác giả chính (3)',
    'pubs.gJournalPill': 'TẠP CHÍ KHOA HỌC',
    'pubs.gJournalTitle': 'Bài báo Tạp chí có phản biện (Peer-Reviewed Journal Articles)',
    'pubs.gConfPill': 'HỘI NGHỊ KHOA HỌC',
    'pubs.gConfTitle': 'Bài báo Kỷ yếu Hội nghị (Conference Proceedings)',
    'pubs.bJournal': 'Tạp chí',
    'pubs.bConf': 'Hội nghị',
    'pubs.rCo': 'Tác giả tham gia',
    'pubs.rFirst': 'Tác giả chính',
    'pubs.rFirstCorr': 'Tác giả chính & Liên hệ',
    'pubs.cite': 'Trích dẫn',
    'pubs.vYsc7': 'Kỷ yếu Hội nghị Khoa học Trẻ lần 7 (YSC7), tr. 407, Trường ĐH Công nghiệp TP.HCM',

    'cred.kicker': '04 · HỌC VẤN, GIẢI THƯỞNG & KỸ NĂNG',
    'cred.title': 'Học vấn, Chứng chỉ & Kỹ năng Chuyên môn',
    'cred.eduTitle': 'Học vấn (Education)',
    'cred.phdTitle': 'Nghiên cứu sinh Tiến sĩ ngành Công nghệ Thực phẩm',
    'cred.iuh': 'Trường Đại học Công nghiệp TP.HCM (IUH) · Viện CN Sinh học & Thực phẩm',
    'cred.iuhShort': 'Trường Đại học Công nghiệp TP.HCM (IUH)',
    'cred.phdDesc': 'Hướng nghiên cứu: Chế biến thực phẩm bền vững, cấu trúc gel thực phẩm nhãn sạch và đánh giá chất lượng không phá hủy bằng Computer Vision & Deep Learning.',
    'cred.mscTitle': 'Thạc sĩ Công nghệ Thực phẩm (Định hướng Ứng dụng)',
    'cred.mscGpa': 'Loại Giỏi · GPA 8.20/10 (3.46/4.0) · 60 tín chỉ',
    'cred.mscThesis': 'Luận văn: Ảnh hưởng của nồng độ calcium lactate đến hoạt tính sinh học và tính chất cấu trúc của viên gel alginate chứa dịch nước ép dứa.',
    'cred.bengTitle': 'Kỹ sư Công nghệ Thực phẩm',
    'cred.bengGrade': 'Xếp loại: Khá (Good)',
    'cred.awardsTitle': 'Giải thưởng & Học bổng',
    'cred.a1Title': 'Báo cáo viên tại ICATSD 2026 (IUH, 08–10/10/2026)',
    'cred.a1Desc': 'Trình bày đề tài Energy-Aware Benchmarking of Lightweight YOLO Models for Sustainable Banana Quality Grading (Số: ICATSD2026-A-0488).',
    'cred.a2Title': 'Học bổng NCKH Thạc sĩ — IUH',
    'cred.a2Desc': 'Học viên có thành tích nghiên cứu khoa học (QĐ số 1455/QĐ-ĐHCN).',
    'cred.a3Title': 'Hội thảo Khoa học Quốc tế WVRP 2024 (Ba Lan)',
    'cred.a3Desc': 'Certificate of Participation — AGH University of Krakow & VASTP, Poland.',
    'cred.a4Title': 'Giải thưởng 2024 Global Creative Idea Contest',
    'cred.a4Desc': 'Hoàn thành Global Capstone Design Project — Chương trình LINC 3.0 / IUH.',
    'cred.certTitle': 'Chứng chỉ Chuyên môn & Đào tạo',
    'cred.cGroup1': 'Công nghệ Thực phẩm & Nông nghiệp',
    'cred.cGroup2': 'Sở hữu Trí tuệ, Sư phạm, Công nghệ Giáo dục & Ngoại ngữ',
    'cred.cIpTitle': 'Đào tạo ngắn hạn: Chuyển hóa Kết quả Nghiên cứu thành Tài sản Trí tuệ — Bảo hộ và Khai thác',
    'cred.cIpOrg': 'ĐH Công nghiệp TP.HCM (IUH) & Cục Sở hữu Trí tuệ (IP Vietnam) · 12/2026',
    'cred.cPedagogy': 'Chứng chỉ Nghiệp vụ Sư phạm Cao đẳng, Trung cấp (Loại Giỏi)',
    'cred.cVstep': 'Chứng chỉ Tiếng Anh VSTEP Bậc 4 (B2 — 6.5/10, Viết 7.5)',
    'cred.skillsTitle': 'Kỹ năng Chuyên môn',
    'cred.stAll': 'Tất cả',
    'cred.stFood': 'Food Tech',
    'cred.stAi': 'AI',
    'cred.stRes': 'Nghiên cứu',
    'cred.s1': 'Công nghệ Thực phẩm, R&D & Bao bì',
    'cred.s2': 'Lập trình, AI & Khoa học Dữ liệu',
    'cred.s3': 'Công cụ Nghiên cứu & Thống kê',

    'gal.kicker': '05 · HÌNH ẢNH HOẠT ĐỘNG',
    'gal.title': 'Hội nghị, Bảo vệ Đề cương & Lễ Tốt nghiệp',
    'gal.lead': 'Nhấn vào từng ảnh để xem phóng to và duyệt bằng phím mũi tên.',
    'gal.g1Title': 'Tốt nghiệp Thạc sĩ Công nghệ Thực phẩm (Loại Giỏi)',
    'gal.g1Desc': 'GPA 8.20/10 (3.46/4.0), Trường Đại học Công nghiệp TP.HCM.',
    'gal.g2Title': 'Trình bày Đề cương Nghiên cứu sinh Tiến sĩ',
    'gal.g2Desc': 'Định hướng kết hợp Công nghệ Thực phẩm và Trí tuệ Nhân tạo.',
    'gal.g3Title': 'Hội đồng Tuyển sinh Trình độ Tiến sĩ 2026',
    'gal.g3Desc': 'Viện Công nghệ Sinh học & Thực phẩm, Trường ĐH Công nghiệp TP.HCM.',
    'gal.g4Title': 'Lịch báo cáo Hội nghị Quốc tế ICATSD 2026',
    'gal.g4Desc': 'Phiên Oral Presentation (08–10/10/2026): Energy-Aware Benchmarking of Lightweight YOLO Models.',

    'contact.kicker': '06 · LIÊN HỆ',
    'contact.title': 'Thông tin Liên hệ & Trao đổi Công việc',
    'contact.desc': 'Liên hệ trực tiếp qua email, biểu mẫu soạn thư nhanh bên dưới hoặc các hồ sơ học thuật chính thức.',
    'contact.emailPersonal': 'Email cá nhân',
    'contact.emailAcademic': 'Email nghiên cứu sinh',
    'contact.location': 'Địa điểm',
    'contact.locationVal': 'Thủ Đức, TP. Hồ Chí Minh, Việt Nam',
    'contact.copy': 'Sao chép',
    'contact.tResearch': 'Hợp tác Nghiên cứu (gửi Email IUH)',
    'contact.tIndustry': 'R&D & Bao bì Thực phẩm (gửi Email cá nhân)',
    'contact.tTeaching': 'Giảng dạy & Hội thảo',
    'contact.senderPh': 'Tên của bạn / Đơn vị...',
    'contact.bodyPh': 'Nội dung trao đổi ngắn gọn...',
    'contact.sendBtn': 'Mở Email để Gửi ↗',
    'contact.profilesTitle': 'Hồ sơ Học thuật & Nghề nghiệp',
    'contact.scholarSub': 'Danh mục trích dẫn & 7 bài báo',
    'footer.note': 'Portfolio Công nghệ Thực phẩm, Bao bì R&D & AI',
    'footer.top': 'Lên đầu trang ↑',

    'cite.title': 'Trích dẫn Bài báo (Citation)',
    'cite.copy': 'Sao chép trích dẫn',
    'cite.open': 'Mở liên kết bài báo ↗',
    'toast.copied': 'Đã sao chép: ',
    'toast.citeCopied': 'Đã sao chép trích dẫn!',
    'toast.openingMail': 'Đang mở ứng dụng Email...'
  },

  en: {
    'nav.subtitle': 'Food Tech · R&D · AI',
    'nav.pillars': 'Expertise',
    'nav.experience': 'Experience',
    'nav.publications': 'Publications',
    'nav.credentials': 'Credentials',
    'nav.gallery': 'Activities',
    'nav.contact': 'Contact',
    'nav.print': 'PDF',
    'nav.cta': 'Contact',

    'hero.badge': 'PhD Candidate in Food Technology · IUH',
    'hero.taglineAccent': 'Food Technology',
    'hero.tagline2': '· Packaging R&D & Applied AI',
    'hero.desc': 'PhD Candidate in Food Technology and Packaging & Food R&D Specialist with 4+ years of industry experience. Research focuses on sustainable food processing, food packaging materials, and applying Computer Vision (YOLO) for non-destructive agricultural quality grading.',
    'hero.ctaPubs': 'Scientific Publications',
    'hero.ctaExp': 'Work Experience',
    'hero.photoCaptionPrefix': 'Presented at',
    'hero.photoCaptionMid': '— Paper:',
    'hero.currentRoleLabel': 'Current Role',
    'hero.currentRole': 'Packaging Specialist · Vietinter Foods',

    'kpi.pubsLabel': 'Scientific Publications',
    'kpi.pubsSub': '3 first-author · 4 co-authored (5 Journals · 2 Conferences)',
    'kpi.expLabel': 'Years Experience',
    'kpi.expSub': 'Packaging · Food R&D · B2B Technical Sales',
    'kpi.gpaLabel': 'M.Sc. GPA (Very Good)',
    'kpi.gpaSub': '8.20/10 · IUH Graduate Research Scholarship',
    'kpi.certLabel': 'Certifications & Training',
    'kpi.certSub': 'Coursera (UIUC, UPenn) · Google & Gemini · IP Vietnam',

    'pillars.kicker': '01 · CORE AREAS',
    'pillars.title': 'Main Areas of Focus',
    'pillars.lead': 'Three core areas across Food Technology, industrial operations, and applied machine learning.',
    'pillars.p1Tag': 'INDUSTRY',
    'pillars.p1Title': 'Packaging & Food R&D',
    'pillars.p1Desc': 'Food product development and technical packaging specification control from lab scale to production.',
    'pillars.p1i1': 'Product formulation & texture evaluation',
    'pillars.p1i2': 'Packaging engineering & BOM control',
    'pillars.p1i3': 'Production line trials & SOPs',
    'pillars.p2Tag': 'RESEARCH',
    'pillars.p2Title': 'Sustainable Food Science',
    'pillars.p2Desc': 'Research on natural ingredients, agricultural by-product utilization, and food preservation technologies.',
    'pillars.p2i1': 'Agricultural by-products & plant-based foods',
    'pillars.p2i2': 'Developing natural, additive-free food products',
    'pillars.p2i3': 'Structural, sensory & statistical analysis',
    'pillars.p3Tag': 'DIGITAL TECH',
    'pillars.p3Title': 'AI & Computer Vision',
    'pillars.p3Desc': 'Applying machine learning and computer vision to agricultural quality grading and experimental data analysis.',
    'pillars.p3i1': 'Computer vision & quality classification',
    'pillars.p3i2': 'Data analysis & machine learning',
    'pillars.p3i3': 'AI tools for teaching & research',

    'exp.kicker': '02 · WORK EXPERIENCE',
    'exp.title': 'Industry Track Record in Food Technology',
    'exp.lead': 'Practical experience across product R&D, packaging engineering, laboratory analysis, and B2B technical ingredient consulting.',
    'exp.fAll': 'All (6)',
    'exp.fRdPack': 'Packaging & R&D (4)',
    'exp.fB2b': 'B2B Sales (1)',
    'exp.fLab': 'ISO/TCVN Lab (1)',
    'exp.present': 'Present',
    'exp.currentBadge': 'Current',
    'exp.tagPackaging': 'Food Packaging',
    'exp.tagRD': 'Food R&D',
    'exp.tagB2B': 'B2B Tech Sales',
    'exp.tagEnv': 'ISO / TCVN',
    'exp.tagBakery': 'Bakery R&D',
    'exp.e1Role': 'Packaging Specialist',
    'exp.e1b1': 'Design and control technical specs for flexible & rigid packaging (PVDC films, thermoforming, retort sterilization, cartons, ...).',
    'exp.e1b2': 'Troubleshoot line issues (delamination, forming defects), coordinate production line trials, and review packaging standards.',
    'exp.e1b3': 'Manage packaging Bills of Materials (BOM) and optimize packaging material costs.',
    'exp.e2Role': 'R&D Specialist',
    'exp.e2b1': 'Developed sausage and cured meat formulations based on commercial briefs, meeting target sensory and cost criteria.',
    'exp.e2b2': 'Applied meat emulsion systems with functional proteins, phosphates, and modified starches for texture stability.',
    'exp.e2b3': 'Transferred processes from lab-scale trials to mass production.',
    'exp.e3Role': 'Technical B2B Sales Executive',
    'exp.e3Org': 'Minh Thai Loc Trading Co., Ltd. · Ho Chi Minh City',
    'exp.e3b1': 'Analyzed market demand and developed B2B client accounts for technical food ingredients.',
    'exp.e3b2': 'Advised manufacturers on ingredient functionality and technical adjustments to improve product processes.',
    'exp.e3b3': 'Negotiated commercial contracts, pricing terms, and post-sales technical support (CRM).',
    'exp.e4Role': 'Technical Staff',
    'exp.e4Org': 'CAE – Center for Environmental Analysis',
    'exp.e4b1': 'Conducted field sampling according to ISO/TCVN standards to ensure representative analytical data.',
    'exp.e4b2': 'Performed laboratory physico-chemical analyses and processed technical evaluation data for facilities.',
    'exp.e5Role': 'R&D Executive',
    'exp.e5Org': 'Huy Tuan Foods Company',
    'exp.e5b1': 'Developed processed meat products (meatballs, patties) from imported frozen proteins (US, India, Korea) and evaluated freeze-thaw texture.',
    'exp.e5b2': 'Authored standard operating procedures (SOPs) for new products and supported process compliance monitoring.',
    'exp.e6Role': 'R&D Staff',
    'exp.e6b1': 'Prototyped fresh bakery and mooncake samples and monitored technical baking parameters.',
    'exp.e6b2': 'Monitored production lines (In-process Control) to reduce defects and updated quality documentation.',

    'pubs.kicker': '03 · SCIENTIFIC PUBLICATIONS',
    'pubs.title': 'Publication List',
    'pubs.lead': '7 papers in total (3 first-author, 4 co-authored): 5 Peer-Reviewed Journal Articles and 2 Conference Proceedings.',
    'pubs.searchPlaceholder': 'Search by keyword, year, journal...',
    'pubs.empty': 'No matching publications found for the current query.',
    'pubs.fAll': 'All (7)',
    'pubs.fJournal': 'Journals (5)',
    'pubs.fConf': 'Conferences (2)',
    'pubs.fFirst': 'First Author (3)',
    'pubs.gJournalPill': 'JOURNALS',
    'pubs.gJournalTitle': 'Peer-Reviewed Journal Articles',
    'pubs.gConfPill': 'CONFERENCES',
    'pubs.gConfTitle': 'Conference Proceedings',
    'pubs.bJournal': 'Journal',
    'pubs.bConf': 'Conference',
    'pubs.rCo': 'Co-Author',
    'pubs.rFirst': 'First Author',
    'pubs.rFirstCorr': 'First & Corresponding',
    'pubs.cite': 'Cite',
    'pubs.vYsc7': 'Proceedings of the 7th Young Science Conference (YSC7), p. 407, Industrial University of HCMC',

    'cred.kicker': '04 · EDUCATION, AWARDS & SKILLS',
    'cred.title': 'Education, Certifications & Technical Skills',
    'cred.eduTitle': 'Education',
    'cred.phdTitle': 'PhD Candidate in Food Technology',
    'cred.iuh': 'Industrial University of Ho Chi Minh City (IUH) · Institute of Biotechnology & Food Tech',
    'cred.iuhShort': 'Industrial University of Ho Chi Minh City (IUH)',
    'cred.phdDesc': 'Research focus: Sustainable food processing, clean-label food gel structures, and non-destructive food quality assessment via Computer Vision & Deep Learning.',
    'cred.mscTitle': 'Master of Science in Food Technology (Applied Track)',
    'cred.mscGpa': 'Very Good · GPA 8.20/10 (3.46/4.0) · 60 Credits',
    'cred.mscThesis': 'Thesis: Effect of Calcium Lactate Concentration on Biological Activity and Structural Properties of Alginate Gel Capsules Containing Pineapple Juice.',
    'cred.bengTitle': 'Bachelor of Engineering in Food Technology',
    'cred.bengGrade': 'Classification: Good',
    'cred.awardsTitle': 'Awards & Honors',
    'cred.a1Title': 'Presenter — ICATSD 2026 (IUH, Oct 8–10, 2026)',
    'cred.a1Desc': 'Presented Energy-Aware Benchmarking of Lightweight YOLO Models for Sustainable Banana Quality Grading (Ref: ICATSD2026-A-0488).',
    'cred.a2Title': 'Master’s Research Scholarship — IUH',
    'cred.a2Desc': 'Awarded for graduate scientific research achievements (Decision No. 1455/QD-DHCN).',
    'cred.a3Title': 'WVRP 2024 International Workshop (Poland)',
    'cred.a3Desc': 'Certificate of Participation — AGH University of Krakow & VASTP, Poland.',
    'cred.a4Title': '2024 Global Creative Idea Contest Award',
    'cred.a4Desc': 'Completed Global Capstone Design Project — LINC 3.0 / IUH.',
    'cred.certTitle': 'Certifications & Training',
    'cred.cGroup1': 'Food Technology & Agriculture',
    'cred.cGroup2': 'Intellectual Property, Pedagogy, EdTech & Language',
    'cred.cIpTitle': 'Short-Term Training: Transforming Research Outcomes into Intellectual Property — Protection & Commercialization',
    'cred.cIpOrg': 'Industrial University of HCMC (IUH) & Intellectual Property Office of Vietnam (IP Vietnam) · 12/2026',
    'cred.cPedagogy': 'College & Vocational Teaching Pedagogy Certificate (Very Good)',
    'cred.cVstep': 'VSTEP English Level 4 (CEFR B2 — 6.5/10, Writing 7.5)',
    'cred.skillsTitle': 'Technical Skills',
    'cred.stAll': 'All',
    'cred.stFood': 'Food Tech',
    'cred.stAi': 'AI',
    'cred.stRes': 'Research',
    'cred.s1': 'Food Technology, R&D & Packaging',
    'cred.s2': 'Programming, AI & Data Science',
    'cred.s3': 'Research & Statistical Tools',

    'gal.kicker': '05 · ACTIVITIES & EVENTS',
    'gal.title': 'Conferences, Proposal Defense & Graduation',
    'gal.lead': 'Click any photo to zoom and navigate using arrow keys.',
    'gal.g1Title': 'M.Sc. in Food Technology Graduation (Very Good)',
    'gal.g1Desc': 'GPA 8.20/10 (3.46/4.0), Industrial University of Ho Chi Minh City.',
    'gal.g2Title': 'PhD Research Proposal Presentation',
    'gal.g2Desc': 'Combining Food Technology foundations with Artificial Intelligence methods.',
    'gal.g3Title': '2026 PhD Admissions Committee (IUH)',
    'gal.g3Desc': 'Institute of Biotechnology & Food Technology, Industrial University of HCMC.',
    'gal.g4Title': 'ICATSD 2026 International Conference Program',
    'gal.g4Desc': 'Oral Presentation session (Oct 8–10, 2026): Energy-Aware Benchmarking of Lightweight YOLO Models.',

    'contact.kicker': '06 · CONTACT',
    'contact.title': 'Contact Information',
    'contact.desc': 'Reach out via email, the quick composer below, or official academic profiles.',
    'contact.emailPersonal': 'Personal Email',
    'contact.emailAcademic': 'Academic / PhD Email',
    'contact.location': 'Location',
    'contact.locationVal': 'Thu Duc, Ho Chi Minh City, Vietnam',
    'contact.copy': 'Copy',
    'contact.tResearch': 'Research Collaboration (IUH Email)',
    'contact.tIndustry': 'Food R&D & Packaging (Personal Email)',
    'contact.tTeaching': 'Teaching & Seminars',
    'contact.senderPh': 'Your Name / Organization...',
    'contact.bodyPh': 'Brief message...',
    'contact.sendBtn': 'Open Email Client ↗',
    'contact.profilesTitle': 'Academic & Professional Profiles',
    'contact.scholarSub': 'Citations & 7 publications',
    'footer.note': 'Food Technology, Packaging R&D & AI Portfolio',
    'footer.top': 'Back to top ↑',

    'cite.title': 'Cite Publication',
    'cite.copy': 'Copy Citation',
    'cite.open': 'Open Paper Link ↗',
    'toast.copied': 'Copied: ',
    'toast.citeCopied': 'Citation copied to clipboard!',
    'toast.openingMail': 'Opening email client...'
  }
};

/* Structured Citations (APA 7th + BibTeX + Verified Links) */
const citations = {
  jst2026: {
    url: 'https://jst.iuh.edu.vn/index.php/jst-iuh/article/view/6201',
    apa: 'Ho, N. B., & Nguyen, N. T. M. (2026). Energy-Aware Benchmarking of Lightweight YOLO Models for Sustainable Banana Quality Grading. IUH Journal of Science and Technology. https://jst.iuh.edu.vn/index.php/jst-iuh/article/view/6201',
    bibtex: `@article{ho2026yolo,\n  author  = {Ho, Ngoc Bao and Nguyen, Nguyen Thi Minh},\n  title   = {Energy-Aware Benchmarking of Lightweight YOLO Models for Sustainable Banana Quality Grading},\n  journal = {IUH Journal of Science and Technology},\n  year    = {2026},\n  url     = {https://jst.iuh.edu.vn/index.php/jst-iuh/article/view/6201}\n}`
  },
  jfmc2026: {
    url: 'https://doi.org/10.1007/s11694-026-04231-y',
    apa: 'Dang, T. T., Ca, T. K., Ho, B. N., Pham, L. D. P., Vo, V. T., & Nguyen, T. M. N. (2026). Enhancing structural and sensory properties of HMMA using Thai jackfruit fiber: A sustainable by-product application. Journal of Food Measurement and Characterization. https://doi.org/10.1007/s11694-026-04231-y',
    bibtex: `@article{dang2026jackfruit,\n  author  = {Dang, T. T. and Ca, T. K. and Ho, B. N. and Pham, L. D. P. and Vo, V. T. and Nguyen, T. M. N.},\n  title   = {Enhancing structural and sensory properties of HMMA using Thai jackfruit fiber: A sustainable by-product application},\n  journal = {Journal of Food Measurement and Characterization},\n  year    = {2026},\n  doi     = {10.1007/s11694-026-04231-y}\n}`
  },
  tjnpr2025: {
    url: 'https://www.researchgate.net/profile/Ho-Bao-Ngoc-2',
    apa: 'Ho, B. N., Vo, V. T., Ho, T. H., & Nguyen, T. M. N. (2025). Effect of Calcium Lactate Concentration on Biological Activity and Structural Properties of Alginate Gel Capsules Containing Pineapple Juice. Tropical Journal of Natural Product Research, 9(4), 1882–1888.',
    bibtex: `@article{ho2025alginate,\n  author  = {Ho, B. N. and Vo, V. T. and Ho, T. H. and Nguyen, T. M. N.},\n  title   = {Effect of Calcium Lactate Concentration on Biological Activity and Structural Properties of Alginate Gel Capsules Containing Pineapple Juice},\n  journal = {Tropical Journal of Natural Product Research},\n  volume  = {9},\n  number  = {4},\n  pages   = {1882--1888},\n  year    = {2025}\n}`
  },
  cet2025tofu: {
    url: 'https://doi.org/10.3303/CET25122010',
    apa: 'Vo Van, T., Ho Bao, N., Tran Nguyen Ngoc, B., Ngo Thanh Truc, M., Luu Minh, P., & Nguyen Thi Minh, N. (2025). Sustainable Tofu Production Using Lime Juice and Tamarind Extract: Natural, Low-Carbon Alternatives to Synthetic Coagulant. Chemical Engineering Transactions, 122, 55–60. https://doi.org/10.3303/CET25122010',
    bibtex: `@article{vovan2025tofu,\n  author  = {Vo Van, T. and Ho Bao, N. and Tran Nguyen Ngoc, B. and Ngo Thanh Truc, M. and Luu Minh, P. and Nguyen Thi Minh, N.},\n  title   = {Sustainable Tofu Production Using Lime Juice and Tamarind Extract: Natural, Low-Carbon Alternatives to Synthetic Coagulant},\n  journal = {Chemical Engineering Transactions},\n  volume  = {122},\n  pages   = {55--60},\n  year    = {2025},\n  doi     = {10.3303/CET25122010}\n}`
  },
  cet2025juice: {
    url: 'https://doi.org/10.3303/CET25118069',
    apa: 'Le Hoai, N., Ho Bao, N., Nguyen Thi, N., Vo Van, T., & Nguyen Thi Minh, N. (2025). Effect of Thermal and Non-Thermal Treatments on Bell Pepper–Pineapple Juice during Cold Storage. Chemical Engineering Transactions, 118, 409–414. https://doi.org/10.3303/CET25118069',
    bibtex: `@article{lehoai2025juice,\n  author  = {Le Hoai, N. and Ho Bao, N. and Nguyen Thi, N. and Vo Van, T. and Nguyen Thi Minh, N.},\n  title   = {Effect of Thermal and Non-Thermal Treatments on Bell Pepper--Pineapple Juice during Cold Storage},\n  journal = {Chemical Engineering Transactions},\n  volume  = {118},\n  pages   = {409--414},\n  year    = {2025},\n  doi     = {10.3303/CET25118069}\n}`
  },
  ysc2025: {
    url: 'https://scholar.google.com/citations?user=W6YKAywAAAAJ&hl=en',
    apa: 'Phạm, C. T. D., Hồ, D. X. D., Nguyễn, N. L., Hồ, B. N., Võ, V. T., & Nguyễn, T. M. N. (2025). Mối liên hệ của giai đoạn mãn kinh đến mức độ căng thẳng và chất lượng cuộc sống của phụ nữ từ 45 đến 65 tuổi tại Thành phố Hồ Chí Minh. Kỷ yếu Hội nghị Khoa học Trẻ lần 7 (YSC7), tr. 407, Trường ĐH Công nghiệp TP.HCM.',
    bibtex: `@inproceedings{pham2025ysc7,\n  author    = {Pham, C. T. D. and Ho, D. X. D. and Nguyen, N. L. and Ho, B. N. and Vo, V. T. and Nguyen, T. M. N.},\n  title     = {Moi lien he cua giai doan man kinh den muc do cang thang va chat luong cuoc song cua phu nu tu 45 den 65 tuoi tai TP.HCM},\n  booktitle = {Proceedings of the 7th Young Science Conference (YSC7), IUH},\n  pages     = {407},\n  year      = {2025}\n}`
  },
  wvrp2024: {
    url: 'https://www.researchgate.net/profile/Ho-Bao-Ngoc-2',
    apa: 'Ho, N. B., Vo Van, T., & Nguyen, N. T. M. (2024). Effect of Calcium Ion Concentration on the Total Polyphenol Content in Alginate Gel Capsules Containing Pineapple Juice. Proceedings of the 9th Workshop of Vietnamese Researchers in Poland (WVRP2024), p. 63, AGH University of Krakow, Poland.',
    bibtex: `@inproceedings{ho2024wvrp,\n  author    = {Ho, N. B. and Vo Van, T. and Nguyen, N. T. M.},\n  title     = {Effect of Calcium Ion Concentration on the Total Polyphenol Content in Alginate Gel Capsules Containing Pineapple Juice},\n  booktitle = {Proceedings of the 9th Workshop of Vietnamese Researchers in Poland (WVRP2024)},\n  address   = {AGH University of Krakow, Poland},\n  pages     = {63},\n  year      = {2024}\n}`
  }
};

const LANG_STORAGE_KEY = 'hbn_portfolio_lang_v2';
let currentLang = localStorage.getItem(LANG_STORAGE_KEY) || 'en';

/* Toast Notification */
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

/* Bilingual Switching */
function applyLanguage(lang) {
  currentLang = translations[lang] ? lang : 'en';
  localStorage.setItem(LANG_STORAGE_KEY, currentLang);
  document.documentElement.lang = currentLang;
  document.title = currentLang === 'en'
    ? 'Ho Bao Ngoc — Food Technology Portfolio | R&D, Packaging & AI'
    : 'Hồ Bảo Ngọc — Portfolio Công nghệ Thực phẩm | R&D, Bao bì & AI';

  const dict = translations[currentLang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) el.setAttribute('placeholder', dict[key]);
  });
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

/* Print / Save PDF (ensure all images are decoded before opening print dialog) */
const printBtn = document.getElementById('printBtn');
if (printBtn) {
  printBtn.addEventListener('click', async () => {
    const imgs = Array.from(document.querySelectorAll('img')).filter((img) => img.getAttribute('src'));
    imgs.forEach((img) => { img.loading = 'eager'; });
    await Promise.all(
      imgs.map((img) => {
        if (img.complete && img.naturalWidth > 0) return Promise.resolve();
        return new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
          setTimeout(resolve, 1500);
        });
      })
    );
    window.print();
  });
}

/* Mobile Menu Toggle */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* Scroll Progress, ScrollSpy & Back-to-Top FAB */
const scrollProgress = document.getElementById('scrollProgress');
const fabTop = document.getElementById('fabTop');
const navSectionLinks = document.querySelectorAll('.nav-links a[data-section]');
const trackedSections = Array.from(navSectionLinks)
  .map((a) => document.getElementById(a.dataset.section))
  .filter(Boolean);

function onScroll() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollProgress && docHeight > 0) {
    scrollProgress.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
  }
  if (fabTop) {
    fabTop.classList.toggle('visible', scrollTop > 420);
  }
  let currentId = '';
  for (const sec of trackedSections) {
    if (sec.offsetTop - 130 <= scrollTop) currentId = sec.id;
  }
  navSectionLinks.forEach((a) => {
    a.classList.toggle('active', a.dataset.section === currentId);
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
if (fabTop) {
  fabTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* Experience Domain Filter */
const expFilterBtns = document.querySelectorAll('.exp-filter-btn');
const timelineItems = document.querySelectorAll('.timeline-item');
expFilterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.expFilter;
    expFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
    timelineItems.forEach((item) => {
      const match = target === 'all' || item.dataset.domain === target;
      item.classList.toggle('hidden', !match);
    });
  });
});

/* Publications Live Search + Category Filter */
const filterBtns = document.querySelectorAll('.filter-btn');
const pubCards = document.querySelectorAll('.pub-card');
const pubGroups = document.querySelectorAll('.pub-group');
const pubSearch = document.getElementById('pubSearch');
const pubEmpty = document.getElementById('pubEmpty');
let activePubFilter = 'all';

function filterPublications() {
  const q = (pubSearch?.value || '').trim().toLowerCase();
  let totalVisible = 0;

  pubCards.forEach((card) => {
    const typeMatch =
      activePubFilter === 'all' ||
      (activePubFilter === 'first' && card.dataset.first === 'true') ||
      card.dataset.type === activePubFilter;
    const textMatch = !q || card.textContent.toLowerCase().includes(q);
    const visible = typeMatch && textMatch;
    card.classList.toggle('hidden', !visible);
    if (visible) totalVisible++;
  });

  pubGroups.forEach((group) => {
    const visibleCards = group.querySelectorAll('.pub-card:not(.hidden)').length;
    group.classList.toggle('hidden', visibleCards === 0);
  });

  if (pubEmpty) {
    pubEmpty.classList.toggle('hidden', totalVisible > 0);
  }
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    activePubFilter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
    filterPublications();
  });
});

if (pubSearch) {
  pubSearch.addEventListener('input', filterPublications);
}

/* Citation Modal (APA 7th & BibTeX) */
const citeModal = document.getElementById('citeModal');
const citeCode = document.getElementById('citeCode');
const citeClose = document.getElementById('citeClose');
const citeCopyBtn = document.getElementById('citeCopyBtn');
const citeOpenLink = document.getElementById('citeOpenLink');
const citeTabs = document.querySelectorAll('.cite-tab');
let currentCiteId = null;
let currentCiteFmt = 'apa';

function renderCitation() {
  if (!currentCiteId || !citations[currentCiteId]) return;
  const entry = citations[currentCiteId];
  citeCode.textContent = entry[currentCiteFmt] || entry.apa;
  if (citeOpenLink) citeOpenLink.href = entry.url;
  citeTabs.forEach((t) => t.classList.toggle('active', t.dataset.citeFmt === currentCiteFmt));
}

function openCiteModal(id) {
  if (!citations[id]) return;
  currentCiteId = id;
  currentCiteFmt = 'apa';
  renderCitation();
  citeModal.classList.add('open');
  citeModal.setAttribute('aria-hidden', 'false');
}

function closeCiteModal() {
  citeModal.classList.remove('open');
  citeModal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.cite-btn').forEach((btn) => {
  btn.addEventListener('click', () => openCiteModal(btn.dataset.cite));
});

citeTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    currentCiteFmt = tab.dataset.citeFmt;
    renderCitation();
  });
});

if (citeCopyBtn) {
  citeCopyBtn.addEventListener('click', async () => {
    const text = citeCode.textContent;
    try {
      await navigator.clipboard.writeText(text);
      showToast(translations[currentLang]['toast.citeCopied'] || 'Copied!');
    } catch {
      showToast(translations[currentLang]['toast.citeCopied'] || 'Copied!');
    }
  });
}

if (citeClose) citeClose.addEventListener('click', closeCiteModal);
if (citeModal) {
  citeModal.addEventListener('click', (e) => {
    if (e.target === citeModal) closeCiteModal();
  });
}

/* Skills Category Tabs */
const skillTabs = document.querySelectorAll('.skill-tab');
const skillBlocks = document.querySelectorAll('.skill-block');
skillTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.skillTab;
    skillTabs.forEach((t) => t.classList.toggle('active', t === tab));
    skillBlocks.forEach((block) => {
      const match = target === 'all' || block.dataset.skillGroup === target;
      block.classList.toggle('hidden', !match);
    });
  });
});

/* Enhanced Gallery Lightbox (Prev / Next / Keyboard) */
const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
let currentGalleryIdx = 0;

function showGalleryAt(idx) {
  if (!galleryCards.length) return;
  currentGalleryIdx = (idx + galleryCards.length) % galleryCards.length;
  const card = galleryCards[currentGalleryIdx];
  const src = card.getAttribute('data-full');
  const title = card.querySelector('strong')?.textContent || '';
  const desc = card.querySelector('figcaption > span:last-child')?.textContent || '';
  lightboxImg.src = src;
  lightboxImg.alt = title;
  lightboxCaption.textContent = desc ? `${title} — ${desc}` : title;
  if (lightboxCounter) {
    lightboxCounter.textContent = `${currentGalleryIdx + 1} / ${galleryCards.length}`;
  }
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
}

galleryCards.forEach((card, i) => {
  card.addEventListener('click', () => showGalleryAt(i));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      showGalleryAt(i);
    }
  });
});

if (lightboxPrev) lightboxPrev.addEventListener('click', () => showGalleryAt(currentGalleryIdx - 1));
if (lightboxNext) lightboxNext.addEventListener('click', () => showGalleryAt(currentGalleryIdx + 1));
if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}

document.addEventListener('keydown', (e) => {
  if (lightbox?.classList.contains('open')) {
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') showGalleryAt(currentGalleryIdx - 1);
    else if (e.key === 'ArrowRight') showGalleryAt(currentGalleryIdx + 1);
  } else if (citeModal?.classList.contains('open') && e.key === 'Escape') {
    closeCiteModal();
  }
});

/* Copy Email Buttons */
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.getAttribute('data-copy');
    try {
      await navigator.clipboard.writeText(text);
      showToast((translations[currentLang]['toast.copied'] || 'Copied: ') + text);
    } catch {
      showToast(text);
    }
  });
});

/* Interactive Quick Mail Form (opens mailto with pre-filled recipient, subject & body) */
const quickMailForm = document.getElementById('quickMailForm');
if (quickMailForm) {
  quickMailForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const topic = document.getElementById('mailTopic')?.value || 'research';
    const sender = document.getElementById('mailSender')?.value.trim() || '';
    const body = document.getElementById('mailBody')?.value.trim() || '';

    const recipient = topic === 'industry' ? 'hobaongoc.foodtech@gmail.com' : 'ngochb26091@pgr.iuh.edu.vn';
    const subjectMap = {
      research: `[Research Collaboration] From ${sender}`,
      industry: `[Food R&D / Packaging] From ${sender}`,
      teaching: `[Teaching / Seminar] From ${sender}`
    };
    const subject = encodeURIComponent(subjectMap[topic] || `Contact from ${sender}`);
    const mailBody = encodeURIComponent(`From: ${sender}\n\n${body}`);

    showToast(translations[currentLang]['toast.openingMail'] || 'Opening email...');
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${mailBody}`;
  });
}

/* Initialize */
applyLanguage(currentLang);
onScroll();
