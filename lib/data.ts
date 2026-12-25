export type JourneyCategory = "lake" | "coast" | "forest";

export interface JourneyStage {
  label: string;
  title: string;
  description: string;
}

export interface LogisticsCard {
  label: string;
  icon: "bus" | "bike" | "clock" | "mapPin";
  title: string;
  rows: { label: string; value: string }[];
}

export interface Journey {
  slug: string;
  code: string;
  category: JourneyCategory;
  categoryLabel: string;
  badge: string;
  title: string;
  shortTitle: string;
  description: string;
  locationShort: string;
  locationFull: string;
  distance: string;
  distanceNote: string;
  pace: string;
  paceLabel: string;
  timeWindow: string;
  terrain: string;
  terrainNote: string;
  heroImage: string;
  heroAlt: string;
  mapImage: string;
  mapAlt: string;
  mapCaption: string;
  mapTag: string;
  routeIntroTitle: string;
  routeIntroDesc: string;
  stages: JourneyStage[];
  logisticsSectionLabel: string;
  logisticsSectionTitle: string;
  logisticsSectionDesc: string;
  logistics: LogisticsCard[];
  packingList: string[];
}

export const CLUB_INFO = {
  name: "CLB ĐẠP XE THANH BÌNH",
  shortName: "CLB Đạp xe Thanh Bình",
  phoneDisplay: "0901 234 000",
  phoneHref: "tel:0901234000",
  phoneHours: "Hỗ trợ từ 07:00 – 21:00 mỗi ngày",
  email: "lienhe@nklamweb.com",
  emailHref: "mailto:lienhe@nklamweb.com",
  emailNote: "Phản hồi trong vòng 24 giờ",
  meetupPoint: "Công viên Bờ Sông Sài Gòn, P. An Khánh, TP. Hồ Chí Minh",
  meetupNote: "Tập trung 05:15 · Xuất phát 05:30",
  siteUrl: "https://xe-dap.nklamweb.com",
  logo: "/images/club-logo.webp",
  copyright: "© 2026 CLB Đạp xe Thanh Bình.",
  tagline: "Cộng đồng Đạp xe & Khám phá Thiên nhiên",
};

export const HERO_SLIDES = [
  {
    src: "/images/home_hero_aerial_forest_road_3x.webp",
    alt: "Ảnh chụp từ trên cao đoàn xe đạp CLB Thanh Bình đi trên con đường nhỏ giữa rừng xanh và cánh đồng lúa",
    label: "Ảnh 1: Rừng xanh và cánh đồng lúa",
  },
  {
    src: "/images/home_hero_coastal_curve_3x.webp",
    alt: "Đoàn xe đạp CLB Thanh Bình đạp qua khúc cua eo biển với biển xanh bên trái và triền núi xanh bên phải",
    label: "Ảnh 2: Vòng xoay eo biển",
  },
  {
    src: "/images/home_hero_wind_farm_coast_3x.webp",
    alt: "Xe đạp dựng bên lan can đường đèo nhìn ra cánh đồng quạt năng lượng gió ven biển",
    label: "Ảnh 3: Cánh đồng quạt gió",
  },
];

export const STORY_COLUMNS = [
  {
    index: 0,
    code: "01 · HOẠT ĐỘNG",
    title: "Nhịp đạp mỗi sớm mai",
    ariaLabel: "Hoạt động đạp xe",
    image: "/images/home_story_morning_activity_3x.webp",
    alt: "Hoạt động đạp xe cùng nhau dưới ánh nắng sớm",
  },
  {
    index: 1,
    code: "02 · CUNG ĐƯỜNG",
    title: "Thiên nhiên mở ra trước mắt",
    ariaLabel: "Cung đường khám phá",
    image: "/images/shared_story_forest_route_3x.webp",
    alt: "Cung đường uốn lượn qua rừng thông và núi xanh trong sương sớm",
  },
  {
    index: 2,
    code: "03 · CỘNG ĐỒNG",
    title: "Bạn đồng hành trên mọi nẻo",
    ariaLabel: "Cộng đồng gắn kết",
    image: "/images/shared_story_coffee_community_3x.webp",
    alt: "Khoảnh khắc thành viên CLB Thanh Bình trò chuyện bên ly cà phê sáng",
  },
];

export const HOME_UPCOMING_TOURS = [
  {
    badge: "TOUR 01 · SẮP KHỞI HÀNH",
    title: "ĐƯỜNG XANH MIỀN QUÊ",
    slug: "ho-dau-tieng",
    location: "Hồ Dầu Tiếng – Tây Ninh",
    distance: "75 km",
    time: "Chủ Nhật, 05:30 – 11:00",
    difficulty: "Dễ · Ven hồ & đồng lúa",
    images: [
      {
        src: "/images/home_tour_01_countryside_aerial_3x.webp",
        alt: "Góc nhìn từ trên cao con đường nhỏ giữa rừng xanh và đồng lúa",
      },
      {
        src: "/images/journey_01_lake_dawn_3x.webp",
        alt: "Cung đường ven hồ Dầu Tiếng nhìn hướng núi Bà Đen, Tây Ninh",
      },
      {
        src: "/images/home_tour_01_countryside_dawn_3x.webp",
        alt: "Cánh đồng xanh yên bình vùng ngoại ô Đông Nam Bộ lúc bình minh",
      },
    ],
  },
  {
    badge: "TOUR 02 · ĐANG MỞ ĐĂNG KÝ",
    title: "CHINH PHỤC CUNG ĐƯỜNG",
    slug: "deo-nuoc-ngot",
    location: "Hồ Tràm – Đèo Nước Ngọt",
    distance: "92 km",
    time: "Thứ Bảy, 05:00 – 12:00",
    difficulty: "Trung bình · Ven biển",
    images: [
      {
        src: "/images/shared_tour_02_coastal_pass_3x.webp",
        alt: "Cung đường ven biển đèo Nước Ngọt, Bà Rịa - Vũng Tàu",
      },
      {
        src: "/images/home_hero_coastal_curve_3x.webp",
        alt: "Đoàn xe đạp ôm cua eo biển với vách núi xanh",
      },
      {
        src: "/images/home_hero_wind_farm_coast_3x.webp",
        alt: "Xe đạp dừng bên lan can nhìn ra cánh đồng gió ven biển",
      },
    ],
  },
  {
    badge: "TOUR 03 · SẮP KHỞI HÀNH",
    title: "VỀ VỚI RỪNG XANH",
    slug: "rung-ma-da",
    location: "Rừng Mã Đà – Hồ Trị An",
    distance: "68 km",
    time: "Chủ Nhật, 05:15 – 11:30",
    difficulty: "Thư giãn · Xuyên rừng",
    images: [
      {
        src: "/images/shared_tour_03_forest_trail_3x.webp",
        alt: "Cung đường xuyên tán rừng Mã Đà nhìn từ trên cao, Đồng Nai",
      },
      {
        src: "/images/shared_story_forest_route_3x.webp",
        alt: "Đoạn đường uốn lượn giữa rừng cây xanh mát",
      },
      {
        src: "/images/home_story_morning_activity_3x.webp",
        alt: "Nhóm xe đạp CLB Thanh Bình đạp xuyên rừng buổi sớm",
      },
    ],
  },
];

export const PAST_JOURNEYS = [
  {
    tabCode: "01 · 2026",
    tabTitle: "Núi Bà Đen",
    tabSub: "Tây Ninh · 68 km",
    src: "/images/home_past_journey_mountain_road_3x.webp",
    alt: "Đoàn xe đạp Thanh Bình trên cung đường rợp bóng cao su hướng về Núi Bà Đen, Tây Ninh",
    meta: "2026 · NÚI BÀ ĐEN, TÂY NINH",
    title: "Chinh phục cung đường quanh Núi Bà Đen",
    desc: "Hành trình đầu năm băng qua những con đường rợp bóng cao su và ruộng mía xanh mướt dưới chân núi Bà Đen trong tiết trời dịu mát.",
    stats: "68 km · 42 thành viên",
  },
  {
    tabCode: "02 · 2025",
    tabTitle: "Gió biển Long Hải",
    tabSub: "Bà Rịa – VT · 85 km",
    src: "/images/home_past_journey_coastal_road_3x.webp",
    alt: "Đoàn xe đạp Thanh Bình đạp xe dọc cung đường ven biển Long Hải – Bình Châu",
    meta: "2025 · LONG HẢI – BÌNH CHÂU",
    title: "Hành trình gió biển Long Hải",
    desc: "Chuyến đi dọc theo dải đường ven biển xanh ngát, nơi những hàng dương rì rào hòa cùng nhịp đạp đều đặn của cả đoàn.",
    stats: "85 km · 36 thành viên",
  },
  {
    tabCode: "03 · 2024",
    tabTitle: "Sông Sài Gòn",
    tabSub: "Củ Chi · 52 km",
    src: "/images/home_past_journey_riverside_3x.webp",
    alt: "Đoàn xe đạp Thanh Bình trên cung đường xanh ven sông Sài Gòn qua Củ Chi – Bến Cát",
    meta: "2024 · CỦ CHI – BẾN CÁT",
    title: "Về miền xanh sông Sài Gòn",
    desc: "Cung đường nhẹ nhàng qua những rặng tre, vườn cây ăn trái và con đường làng yên bình ven sông Sài Gòn.",
    stats: "52 km · 28 thành viên",
  },
];

export const JOURNEYS: Journey[] = [
  {
    slug: "ho-dau-tieng",
    code: "01",
    category: "lake",
    categoryLabel: "Hồ & Ngoại ô",
    badge: "HÀNH TRÌNH 01 · HỒ & NGOẠI Ô",
    title: "Đường xanh miền quê — Hồ Dầu Tiếng",
    shortTitle: "Hồ Dầu Tiếng",
    description:
      "Cung đường phẳng thoáng men theo triền hồ Dầu Tiếng, ngắm bóng núi Bà Đen ẩn hiện trong sương sớm và dừng nghỉ thưởng thức cà phê ven hồ.",
    locationShort: "Tây Ninh",
    locationFull: "Huyện Dương Minh Châu — Ven hồ",
    distance: "75 km",
    distanceNote: "Vòng khép kín, độ dốc nhẹ",
    pace: "22–25 km/h",
    paceLabel: "Cự ly vừa",
    timeWindow: "Chủ Nhật, 05:30 – 11:00",
    terrain: "95% đường nhựa",
    terrainNote: "Mặt đường êm, ít xe lớn sáng sớm",
    heroImage: "/images/journey_01_lake_dawn_3x.webp",
    heroAlt: "Hai thành viên đạp xe dọc bờ hồ Dầu Tiếng hướng về núi Bà Đen trong sương sớm",
    mapImage: "/images/journey_01_lake_2d_route_map_3x.webp",
    mapAlt: "Bản đồ 2D minh họa cung đường đạp xe 75 km quanh hồ Dầu Tiếng và núi Bà Đen qua 4 chặng",
    mapCaption: "Sơ đồ 2D tuyến vòng 75 km · 4 chặng chính",
    mapTag: "HỒ DẦU TIẾNG",
    routeIntroTitle: "Bốn chặng nhẹ nhàng từ bình minh đến trưa.",
    routeIntroDesc:
      "Cung đường được chia thành bốn chặng cân đối, ưu tiên xuất phát sớm khi không khí mát dịu và kết thúc gọn trước buổi trưa.",
    stages: [
      {
        label: "CHẶNG 01 · 0–18 KM",
        title: "Tập trung & khởi hành ven hồ",
        description:
          "Tập kết tại trung tâm Dương Minh Châu lúc 05:30, kiểm tra áp suất lốp, phanh và đèn tín hiệu. Đạp làm nóng nhẹ nhàng dọc tuyến đê thoáng gió đón ánh bình minh đầu ngày.",
      },
      {
        label: "CHẶNG 02 · 18–42 KM",
        title: "Đón nắng sớm dưới chân núi Bà Đen",
        description:
          "Rẽ vào tuyến đường quê rợp bóng cây xanh, tầm nhìn mở rộng hướng về núi Bà Đen trong sương sớm. Cả đoàn giữ đội hình hàng đôi, nhịp độ ổn định 22–25 km/h.",
      },
      {
        label: "CHẶNG 03 · 42–55 KM",
        title: "Trạm dừng cà phê & tiếp nước ven hồ",
        description:
          "Nghỉ chân 30 phút tại quán cà phê mộc ven triền hồ để bổ sung nước điện giải, ăn nhẹ, kiểm tra xe và trò chuyện cùng thành viên mới trước chặng cuối.",
      },
      {
        label: "CHẶNG 04 · 55–75 KM",
        title: "Khép vòng & về lại điểm tập kết",
        description:
          "Đạp thả lỏng qua những rặng cao su mát rượi, quay về điểm tập kết ban đầu khoảng 10:30–11:00 để nghỉ ngơi, ăn trưa và thu xếp xe trở về.",
      },
    ],
    logisticsSectionLabel: "HƯỚNG DẪN DI CHUYỂN & BỐ TRÍ · TUYẾN TÂY NINH",
    logisticsSectionTitle: "Cách đi, về và sắp xếp xe cho cung Hồ Dầu Tiếng.",
    logisticsSectionDesc:
      "Mỗi hành trình có phương án hậu cần riêng tùy khoảng cách. Với tuyến Tây Ninh cách TP.HCM khoảng 85 km, CLB bố trí xe trung chuyển và xe chở xe đi – về gọn trong ngày.",
    logistics: [
      {
        label: "01 · LƯỢT ĐI TỪ TP.HCM",
        icon: "bus",
        title: "Xe trung chuyển đến điểm xuất phát",
        rows: [
          { label: "Giờ tập trung", value: "04:00 sáng (đến hồ lúc 05:30)" },
          { label: "Điểm đón đoàn", value: "Công viên Bờ Sông Sài Gòn, P. An Khánh" },
          { label: "Phương tiện", value: "Xe 16–29 chỗ máy lạnh" },
        ],
      },
      {
        label: "02 · BỐ TRÍ VẬN CHUYỂN XE ĐẠP",
        icon: "bike",
        title: "Xe tải nhỏ kèm giá đỡ chống trầy",
        rows: [
          { label: "Cách xếp xe", value: "Tháo bánh trước, bọc xốp khung" },
          { label: "Cố định xe", value: "Dựng đứng trên giá riêng biệt" },
          { label: "Hành lý cá nhân", value: "Xếp gọn trong khoang xe khách" },
        ],
      },
      {
        label: "03 · LƯỢT VỀ TRONG NGÀY",
        icon: "clock",
        title: "Nghỉ trưa tại hồ & quay về buổi chiều",
        rows: [
          { label: "Kết thúc vòng đạp", value: "10:30 – 11:00 tại Dương Minh Châu" },
          { label: "Sinh hoạt trưa", value: "Vệ sinh cá nhân & ăn trưa địa phương" },
          { label: "Về lại TP.HCM", value: "14:30 – 15:00 tại điểm hẹn đầu" },
        ],
      },
      {
        label: "04 · TỰ TÚC & CHI PHÍ",
        icon: "mapPin",
        title: "Đi xe riêng hoặc đi cùng xe CLB",
        rows: [
          { label: "Điểm tập kết", value: "Quán cà phê trung tâm Dương Minh Châu" },
          { label: "Định vị GPS", value: "Gửi nhóm Zalo trước 48 giờ" },
          { label: "Chi phí xe CLB", value: "Gói Tháng/Năm: 0đ · Theo buổi: phụ thu" },
        ],
      },
    ],
    packingList: [
      "Mũ bảo hiểm đạt chuẩn & đèn trước/sau",
      "Hai bình nước cá nhân & gói điện giải",
      "Một bộ đồ sạch thay sau khi hoàn tất chặng",
      "Ruột xe dự phòng đúng kích cỡ lốp cá nhân",
    ],
  },
  {
    slug: "deo-nuoc-ngot",
    code: "02",
    category: "coast",
    categoryLabel: "Ven biển",
    badge: "HÀNH TRÌNH 02 · VEN BIỂN",
    title: "Đón gió biển Đông — Đèo Nước Ngọt",
    shortTitle: "Đèo Nước Ngọt",
    description:
      "Hành trình ven biển từ Long Hải qua đèo Nước Ngọt hướng về Hồ Tràm, nơi con đường uốn lượn bên hàng dương và mặt biển êm dịu buổi sáng.",
    locationShort: "Bà Rịa – VT",
    locationFull: "Long Hải – Đèo Nước Ngọt – Hồ Tràm",
    distance: "92 km",
    distanceNote: "Cung ven biển thoáng gió, dốc nhẹ qua đèo",
    pace: "24–27 km/h",
    paceLabel: "Trung bình",
    timeWindow: "Thứ Bảy, 05:00 – 12:00",
    terrain: "100% đường nhựa",
    terrainNote: "Mặt đường rộng, gió biển mát buổi sáng",
    heroImage: "/images/journey_02_coastal_pass_3x.webp",
    heroAlt: "Nhóm đạp xe CLB Thanh Bình dọc cung đường ven biển hàng dương xanh mát",
    mapImage: "/images/journey_02_coastal_pass_2d_route_map_3x.webp",
    mapAlt: "Bản đồ 2D lộ trình đạp xe Long Hải — Đèo Nước Ngọt — Hồ Tràm",
    mapCaption: "Sơ đồ 2D tuyến ven biển 92 km · 4 chặng chính",
    mapTag: "ĐÈO NƯỚC NGỌT",
    routeIntroTitle: "Bốn chặng lộng gió dọc dải biển Đông.",
    routeIntroDesc:
      "Từ Long Hải phẳng rộng đến những khúc cua thoai thoải trên triền đèo Nước Ngọt, hành trình mang lại cảm giác khoáng đạt suốt buổi sáng.",
    stages: [
      {
        label: "CHẶNG 01 · 0–20 KM",
        title: "Xuất phát Long Hải & đón gió sớm",
        description:
          "Đạp làm nóng dọc tuyến ven biển Long Hải với mặt đường nhựa phẳng rộng và làn gió biển mát lành.",
      },
      {
        label: "CHẶNG 02 · 20–48 KM",
        title: "Chinh phục Đèo Nước Ngọt & Phước Hải",
        description:
          "Ôm cua nhẹ qua triền đèo Nước Ngọt nhìn xuống biển Đông, giữ nhịp đều qua làng chài Phước Hải.",
      },
      {
        label: "CHẶNG 03 · 48–68 KM",
        title: "Dừng chân Hồ Tràm & tiếp nước",
        description:
          "Nghỉ 30 phút dưới rặng phi lao ven biển Hồ Tràm, bổ sung nước điện giải, trái cây và kiểm tra áp suất lốp.",
      },
      {
        label: "CHẶNG 04 · 68–92 KM",
        title: "Quay đầu đường ven biển về điểm hẹn",
        description:
          "Đạp đội hình 2 hàng dọc theo cung đường ven biển lộng gió, kết thúc hành trình trước 12:00 để ăn trưa hải sản nhẹ.",
      },
    ],
    logisticsSectionLabel: "HƯỚNG DẪN DI CHUYỂN & BỐ TRÍ · TUYẾN VŨNG TÀU",
    logisticsSectionTitle: "Cách đi, về và sắp xếp xe cho cung Đèo Nước Ngọt.",
    logisticsSectionDesc:
      "CLB bố trí xe trung chuyển máy lạnh cùng xe tải chở xe đạp chuyên dụng đi cao tốc Long Thành – Dầu Giây để tiết kiệm sức cho đoàn.",
    logistics: [
      {
        label: "01 · LƯỢT ĐI TỪ TP.HCM",
        icon: "bus",
        title: "Đón đoàn lúc sáng sớm tại TP.HCM",
        rows: [
          { label: "Giờ tập trung", value: "04:00 sáng (đến Long Hải lúc 05:20)" },
          { label: "Điểm đón đoàn", value: "Công viên Bờ Sông Sài Gòn, P. An Khánh" },
          { label: "Lộ trình xe", value: "Cao tốc Long Thành – Dầu Giây" },
        ],
      },
      {
        label: "02 · VẬN CHUYỂN XE ĐẠP",
        icon: "bike",
        title: "Xe tải thùng kín có giá đỡ riêng",
        rows: [
          { label: "Cách xếp xe", value: "Tháo bánh trước, bọc xốp chống trầy" },
          { label: "An toàn khung", value: "Giá đỡ tách rời từng xe" },
          { label: "Hỗ trợ", value: "Chạy hậu cần khóa đuôi theo đoàn" },
        ],
      },
      {
        label: "03 · LƯỢT VỀ TRONG NGÀY",
        icon: "clock",
        title: "Ăn trưa hải sản nhẹ & về chiều",
        rows: [
          { label: "Kết thúc vòng đạp", value: "12:00 tại khu vực Long Hải" },
          { label: "Nghỉ ngơi", value: "12:15 – 13:15 ăn trưa & tắm tráng" },
          { label: "Về lại TP.HCM", value: "Dự kiến 15:00 tại điểm hẹn đầu" },
        ],
      },
      {
        label: "04 · CHI PHÍ & LƯU Ý",
        icon: "mapPin",
        title: "Chính sách trung chuyển minh bạch",
        rows: [
          { label: "Gói Tháng / Năm", value: "0đ — đã bao gồm xe trung chuyển" },
          { label: "Gói Theo buổi", value: "Phụ thu xe trung chuyển theo chuyến" },
          { label: "Định vị GPS", value: "Cập nhật trong nhóm Zalo trước 48 giờ" },
        ],
      },
    ],
    packingList: [
      "Mũ bảo hiểm, kính râm chống chói & kem chống nắng",
      "Hai bình nước cá nhân & gói điện giải",
      "Đèn trước – đèn hậu khi xuất phát sáng sớm",
      "Bộ đồ sạch & dép nhẹ thay sau khi ăn trưa",
    ],
  },
  {
    slug: "rung-ma-da",
    code: "03",
    category: "forest",
    categoryLabel: "Rừng xanh",
    badge: "HÀNH TRÌNH 03 · RỪNG XANH",
    title: "Xuyên rừng Mã Đà — Hồ Trị An",
    shortTitle: "Rừng Mã Đà",
    description:
      "Cung đường rợp bóng cây cổ thụ trong khu bảo tồn Mã Đà, không khí mát dịu quanh năm, phù hợp cho cả thành viên mới muốn trải nghiệm cự ly thư giãn.",
    locationShort: "Đồng Nai",
    locationFull: "Vĩnh Cửu – Chiến khu Đ – Hồ Trị An",
    distance: "68 km",
    distanceNote: "Bóng râm dày, cung đường yên tĩnh",
    pace: "20–23 km/h",
    paceLabel: "Thư giãn",
    timeWindow: "Chủ Nhật, 05:15 – 11:30",
    terrain: "Đường nhựa & đất đỏ nén",
    terrainNote: "Ưu tiên lốp từ 28c trở lên",
    heroImage: "/images/journey_03_forest_canopy_3x.webp",
    heroAlt: "Hai thành viên đạp xe xuyên qua tán rừng Mã Đà phủ sương nhẹ buổi sáng",
    mapImage: "/images/journey_03_forest_canopy_2d_route_map_3x.webp",
    mapAlt: "Bản đồ 2D lộ trình đạp xe Xuyên rừng Mã Đà — Hồ Trị An",
    mapCaption: "Sơ đồ 2D tuyến xuyên rừng 68 km · 4 chặng chính",
    mapTag: "RỪNG MÃ ĐÀ",
    routeIntroTitle: "Bốn chặng êm ả dưới tán rừng cổ thụ.",
    routeIntroDesc:
      "Không khí mát dịu của khu bảo tồn Mã Đà và mặt hồ Trị An rộng mở tạo nên một buổi sáng tách biệt khỏi khói bụi thành phố.",
    stages: [
      {
        label: "CHẶNG 01 · 0–16 KM",
        title: "Khởi hành từ bìa rừng Mã Đà",
        description:
          "Bắt đầu từ thị trấn Vĩnh An, đạp qua những đoạn đường đất đỏ nén và nhựa xuyên tán rừng xanh rì.",
      },
      {
        label: "CHẶNG 02 · 16–36 KM",
        title: "Xuyên lõi rừng cổ thụ Chiến khu Đ",
        description:
          "Trải nghiệm đoạn đường yên tĩnh bậc nhất không có xe cơ giới lớn, nghe tiếng chim rừng và hơi ẩm lá cây.",
      },
      {
        label: "CHẶNG 03 · 36–50 KM",
        title: "Bến đò & cà phê ven Hồ Trị An",
        description:
          "Dừng chân ven hồ Trị An ngắm mặt nước mênh mông, nghỉ 35 phút uống cà phê và ăn bánh mì kẹp.",
      },
      {
        label: "CHẶNG 04 · 50–68 KM",
        title: "Đạp ven đập Trị An về điểm tập kết",
        description:
          "Vòng qua thân đập Trị An lộng gió, kết thúc hành trình lúc 11:30.",
      },
    ],
    logisticsSectionLabel: "HƯỚNG DẪN DI CHUYỂN & BỐ TRÍ · TUYẾN ĐỒNG NAI",
    logisticsSectionTitle: "Cách đi, về và sắp xếp xe cho cung Rừng Mã Đà.",
    logisticsSectionDesc:
      "Thành viên có thể linh hoạt tự di chuyển đến thị trấn Vĩnh An hoặc đi cùng xe trung chuyển của CLB xuất phát sớm từ TP.HCM.",
    logistics: [
      {
        label: "01 · LƯỢT ĐI LINH HOẠT",
        icon: "bus",
        title: "Hai phương án tập trung sáng sớm",
        rows: [
          { label: "Phương án A (tự túc)", value: "Có mặt tại Vĩnh An lúc 05:00" },
          { label: "Phương án B (xe CLB)", value: "Xuất phát 04:15 từ P. An Khánh, TP.HCM" },
          { label: "Định vị tập kết", value: "Gửi nhóm Zalo trước 48 giờ" },
        ],
      },
      {
        label: "02 · VẬN CHUYỂN XE ĐẠP",
        icon: "bike",
        title: "Chở xe an toàn theo đoàn",
        rows: [
          { label: "Phương tiện", value: "Xe bán tải / tải nhỏ theo nhóm CLB" },
          { label: "Sức chứa", value: "Tối đa 15 xe đạp, chằng dây cố định" },
          { label: "Khóa đuôi", value: "Có bộ vá lốp & dụng cụ sửa chữa cơ bản" },
        ],
      },
      {
        label: "03 · LƯỢT VỀ TRONG NGÀY",
        icon: "clock",
        title: "Ăn trưa ven đập Trị An",
        rows: [
          { label: "Kết thúc hành trình", value: "11:30 tại khu vực đập Trị An" },
          { label: "Ăn trưa nhẹ", value: "12:30 nghỉ ngơi cùng đoàn" },
          { label: "Về lại TP.HCM", value: "Khoảng 14:00 tại điểm đón ban đầu" },
        ],
      },
      {
        label: "04 · LƯU Ý ĐỊA HÌNH",
        icon: "mapPin",
        title: "Khuyến nghị dòng xe & lốp",
        rows: [
          { label: "Cỡ lốp phù hợp", value: "Ưu tiên lốp từ 28c trở lên" },
          { label: "Dòng xe khuyến nghị", value: "Road endurance, Gravel, Touring, MTB" },
          { label: "Tín hiệu di động", value: "Một số đoạn lõi rừng sóng yếu" },
        ],
      },
    ],
    packingList: [
      "Mũ bảo hiểm đạt chuẩn & găng tay đạp xe",
      "Hai bình nước cá nhân & đồ ăn nhẹ bỏ túi",
      "Ruột xe dự phòng đúng kích thước lốp 28c+",
      "Chai xịt chống côn trùng khi dừng chân trong rừng",
    ],
  },
  {
    slug: "ho-tram",
    code: "04",
    category: "coast",
    categoryLabel: "Ven biển",
    badge: "HÀNH TRÌNH 04 · VEN BIỂN",
    title: "Nắng sớm cung đường biển — Hồ Tràm",
    shortTitle: "Hồ Tràm",
    description:
      "Cung đường ven biển thoáng đãng nối Hồ Tràm đến Bình Châu với những khúc cua dịu nhẹ, một bên là rừng dương xanh và một bên là sóng biển êm.",
    locationShort: "Bà Rịa – VT",
    locationFull: "Hồ Tràm – Hồ Cốc – Bình Châu",
    distance: "84 km",
    distanceNote: "Khúc cua mềm mại, tầm nhìn thoáng",
    pace: "23–26 km/h",
    paceLabel: "Trung bình",
    timeWindow: "Chủ Nhật, 05:00 – 11:30",
    terrain: "100% đường nhựa",
    terrainNote: "Sạch đẹp, xen kẽ rừng tràm – phi lao",
    heroImage: "/images/journey_04_coastal_curve_3x.webp",
    heroAlt: "Hai thành viên đạp xe trên cung đường ven biển uốn lượn Hồ Tràm – Bình Châu",
    mapImage: "/images/journey_04_coastal_curve_2d_route_map_3x.webp",
    mapAlt: "Bản đồ 2D lộ trình đạp xe Hồ Tràm — Hồ Cốc — Bình Châu",
    mapCaption: "Sơ đồ 2D tuyến ven biển 84 km · 4 chặng chính",
    mapTag: "HỒ TRÀM",
    routeIntroTitle: "Bốn chặng nắng sớm qua Hồ Cốc và Bình Châu.",
    routeIntroDesc:
      "Một trong những tuyến ven biển đẹp nhất miền Đông Nam Bộ với sắc xanh dịu mắt của rừng dương, đồi cát trắng và mặt biển sớm mai.",
    stages: [
      {
        label: "CHẶNG 01 · 0–22 KM",
        title: "Hồ Tràm – Rừng nguyên sinh Bình Châu",
        description:
          "Đạp dọc tuyến ven biển thẳng tắp, đón ánh nắng bình minh đầu tiên trên mặt biển.",
      },
      {
        label: "CHẶNG 02 · 22–44 KM",
        title: "Khúc cua Hồ Cốc & đồi cát trắng",
        description:
          "Đoạn đường uốn lượn đẹp nhất cung, bên trái là rừng tràm – phi lao, bên phải là bãi đá Hồ Cốc.",
      },
      {
        label: "CHẶNG 03 · 44–62 KM",
        title: "Trạm nghỉ Bình Châu & cà phê sáng",
        description:
          "Nghỉ ngơi 30 phút tại trạm dừng Bình Châu, bổ sung nước dừa tươi và kiểm tra phanh trước lượt về.",
      },
      {
        label: "CHẶNG 04 · 62–84 KM",
        title: "Đường về xuyên rừng dương Hồ Tràm",
        description:
          "Giữ tốc độ đều 24 km/h theo đội hình 1 hàng khi có gió ngang, về đích lúc 11:30.",
      },
    ],
    logisticsSectionLabel: "HƯỚNG DẪN DI CHUYỂN & BỐ TRÍ · TUYẾN HỒ TRÀM",
    logisticsSectionTitle: "Cách đi, về và sắp xếp xe cho cung Hồ Tràm.",
    logisticsSectionDesc:
      "CLB tổ chức xe khách và xe tải chở xe đạp hỗ trợ toàn tuyến từ TP.HCM đi Hồ Tràm và về trong ngày.",
    logistics: [
      {
        label: "01 · LƯỢT ĐI TỪ TP.HCM",
        icon: "bus",
        title: "Xe 16–29 chỗ đón đoàn sớm",
        rows: [
          { label: "Giờ tập trung", value: "04:00 tại Công viên Bờ Sông Sài Gòn" },
          { label: "Đến Hồ Tràm", value: "Khoảng 05:45 để kịp xuất phát" },
          { label: "Tiện nghi", value: "Xe máy lạnh, khoang hành lý rộng" },
        ],
      },
      {
        label: "02 · VẬN CHUYỂN XE ĐẠP",
        icon: "bike",
        title: "Xe tải chuyên dụng khóa đuôi",
        rows: [
          { label: "Cách xếp xe", value: "Giá đỡ riêng, bọc xốp chống va chạm" },
          { label: "Hỗ trợ tuyến", value: "Theo sát hỗ trợ kỹ thuật suốt 84 km" },
          { label: "Dụng cụ sẵn có", value: "Bơm đứng, bộ lục giác & săm dự phòng" },
        ],
      },
      {
        label: "03 · LƯỢT VỀ TRONG NGÀY",
        icon: "clock",
        title: "Bữa trưa ven biển & quay về TP.HCM",
        rows: [
          { label: "Hoàn thành cung", value: "11:30 tại điểm tập kết Hồ Tràm" },
          { label: "Lên xe về", value: "13:00 sau khi nghỉ ngơi & ăn trưa" },
          { label: "Về đến TP.HCM", value: "Khoảng 15:15 tại điểm hẹn đầu" },
        ],
      },
      {
        label: "04 · CHI PHÍ TRUNG CHUYỂN",
        icon: "mapPin",
        title: "Quyền lợi rõ ràng theo gói thành viên",
        rows: [
          { label: "Gói Tháng / Năm", value: "Không đóng thêm bất kỳ phụ phí nào" },
          { label: "Gói Theo buổi", value: "Đóng phụ phí trung chuyển theo chuyến" },
          { label: "Chốt danh sách", value: "Trước giờ chạy 48 giờ qua Zalo" },
        ],
      },
    ],
    packingList: [
      "Mũ bảo hiểm, kính mát & áo dài tay chống nắng",
      "Hai bình nước cá nhân & gói điện giải",
      "Đèn hậu chớp sáng khi di chuyển qua đoạn có gió ngang",
      "Quần áo sạch thay sau khi hoàn thành chặng",
    ],
  },
  {
    slug: "cu-chi",
    code: "05",
    category: "lake",
    categoryLabel: "Hồ & Ngoại ô",
    badge: "HÀNH TRÌNH 05 · HỒ & NGOẠI Ô",
    title: "Rừng cao su sớm mai — Củ Chi",
    shortTitle: "Củ Chi",
    description:
      "Tuyến đường ngoại ô yên tĩnh xuyên qua những lô cao su thẳng tắp vùng Củ Chi – Bến Cát, lý tưởng để hít thở không khí trong lành mỗi cuối tuần.",
    locationShort: "Củ Chi",
    locationFull: "TP. Hồ Chí Minh (Củ Chi – Bến Súc)",
    distance: "62 km",
    distanceNote: "Phẳng thoáng, ít xe cơ giới",
    pace: "20–24 km/h",
    paceLabel: "Thư giãn",
    timeWindow: "Chủ Nhật, 05:30 – 10:00",
    terrain: "Đường nhựa & đường đê bao",
    terrainNote: "Rợp bóng cao su, mát dịu",
    heroImage: "/images/journey_05_rubber_forest_3x.webp",
    heroAlt: "Ba thành viên đạp xe giữa hàng cây cao su thẳng tắp trong sương sớm Củ Chi",
    mapImage: "/images/journey_05_rubber_forest_2d_route_map_3x.webp",
    mapAlt: "Bản đồ 2D lộ trình đạp xe Rừng cao su sớm mai — Củ Chi",
    mapCaption: "Sơ đồ 2D tuyến ngoại ô 62 km · 4 chặng chính",
    mapTag: "CỦ CHI",
    routeIntroTitle: "Bốn chặng sớm mai xuyên lô cao su xanh.",
    routeIntroDesc:
      "Không cần xe trung chuyển đường dài, đây là tuyến đạp buổi sáng lý tưởng để kết thúc sớm lúc 10:00 và dành trọn phần còn lại của Chủ Nhật bên gia đình.",
    stages: [
      {
        label: "CHẶNG 01 · 0–15 KM",
        title: "Tập trung ngã tư An Sương / Tỉnh lộ 15",
        description:
          "Làm nóng nhẹ qua vùng ven đô trước khi rẽ vào tuyến đường làng rợp bóng cây.",
      },
      {
        label: "CHẶNG 02 · 15–32 KM",
        title: "Xuyên lô cao su Bến Súc",
        description:
          "Đạp dưới tán cao su thẳng tắp mát rượi, không khí buổi sớm dịu nhẹ và ít xe cộ.",
      },
      {
        label: "CHẶNG 03 · 32–46 KM",
        title: "Quán cà phê vườn ven sông Sài Gòn",
        description:
          "Nghỉ 30 phút bên bờ sông, thưởng thức cà phê phin và trò chuyện cùng thành viên mới.",
      },
      {
        label: "CHẶNG 04 · 46–62 KM",
        title: "Vòng đê bao về lại điểm xuất phát",
        description:
          "Đạp thả lỏng dọc đê bao xanh mát, kết thúc sớm lúc 10:00.",
      },
    ],
    logisticsSectionLabel: "HƯỚNG DẪN DI CHUYỂN & BỐ TRÍ · TUYẾN NGOẠI Ô",
    logisticsSectionTitle: "Cách tham gia thuận tiện cho cung Củ Chi.",
    logisticsSectionDesc:
      "Vì cung đường nằm ngay cửa ngõ Tây Bắc TP.HCM, đoàn tự đạp từ điểm hẹn hoặc gửi xe máy cá nhân để xuất phát nhanh gọn.",
    logistics: [
      {
        label: "01 · LƯỢT ĐI (KHÔNG CẦN XE TRUNG CHUYỂN)",
        icon: "bus",
        title: "Tập trung trực tiếp tại cửa ngõ Củ Chi",
        rows: [
          { label: "Thời gian", value: "05:15 tập trung · 05:30 xuất phát" },
          { label: "Điểm hẹn", value: "Đầu tuyến Tỉnh lộ 15, Củ Chi" },
          { label: "Gửi xe máy", value: "Có bãi giữ xe gần điểm tập kết" },
        ],
      },
      {
        label: "02 · HỖ TRỢ KỸ THUẬT",
        icon: "bike",
        title: "Dẫn đoàn & khóa đuôi xuyên suốt",
        rows: [
          { label: "Nhân sự", value: "01 dẫn đoàn + 01 khóa đuôi giữ nhịp" },
          { label: "Đồ nghề mang theo", value: "Bộ vá săm, bơm mini, bộ lục giác" },
          { label: "Đội hình", value: "Thân thiện với người mới nhập môn" },
        ],
      },
      {
        label: "03 · LƯỢT VỀ",
        icon: "clock",
        title: "Kết thúc gọn trong buổi sáng",
        rows: [
          { label: "Giờ về đích", value: "10:00 tại điểm xuất phát ban đầu" },
          { label: "Giao lưu", value: "Ăn sáng tự chọn cùng đoàn" },
          { label: "Di chuyển về", value: "Thành viên tự đạp về hoặc lấy xe máy" },
        ],
      },
      {
        label: "04 · CHI PHÍ",
        icon: "mapPin",
        title: "Miễn phụ phí trung chuyển",
        rows: [
          { label: "Phụ phí xe CLB", value: "0đ cho tất cả thành viên" },
          { label: "Gói Theo buổi", value: "Chỉ đóng phí sinh hoạt buổi 150.000đ" },
          { label: "Liên hệ nhóm", value: "Gửi vị trí qua Zalo tối Thứ Bảy" },
        ],
      },
    ],
    packingList: [
      "Mũ bảo hiểm đạt chuẩn & đèn trước/sau sáng sớm",
      "Hai bình nước cá nhân (có thể bổ sung thêm tại trạm)",
      "Ruột xe dự phòng phù hợp với dòng xe cá nhân",
      "Khăn thấm mồ hôi nhỏ gọn & tiền mặt ăn sáng",
    ],
  },
  {
    slug: "bao-loc",
    code: "06",
    category: "forest",
    categoryLabel: "Rừng xanh",
    badge: "HÀNH TRÌNH 06 · RỪNG XANH",
    title: "Chạm mây đồi thông — Bảo Lộc",
    shortTitle: "Bảo Lộc",
    description:
      "Cung đường cao nguyên với những con dốc thoai thoải xuyên qua đồi chè và rừng thông phủ sương, khép lại bằng tách trà ấm giữa phố núi.",
    locationShort: "Lâm Đồng",
    locationFull: "Bảo Lộc – Đamb'ri – Đồi chè Tâm Châu",
    distance: "88 km",
    distanceNote: "Dốc thoai thoải 4–6%, tiết trời 18°C",
    pace: "Trung bình – Thử thách",
    paceLabel: "Trung bình",
    timeWindow: "Cuối tuần (2 ngày 1 đêm)",
    terrain: "Đường nhựa cao nguyên",
    terrainNote: "Khí hậu mát lạnh, có sương mù sáng sớm",
    heroImage: "/images/journey_06_pine_hills_3x.webp",
    heroAlt: "Hai thành viên đạp xe lên con dốc nhẹ giữa rừng thông mù sương Bảo Lộc",
    mapImage: "/images/journey_06_pine_hills_2d_route_map_3x.webp",
    mapAlt: "Bản đồ 2D lộ trình đạp xe Bảo Lộc — Đamb'ri — Đồi chè Tâm Châu",
    mapCaption: "Sơ đồ 2D tuyến cao nguyên 88 km · 4 chặng chính",
    mapTag: "BẢO LỘC",
    routeIntroTitle: "Bốn chặng cao nguyên qua đồi chè và rừng thông.",
    routeIntroDesc:
      "Hành trình cuối tuần đặc biệt giúp thành viên thay đổi không khí, tận hưởng những con dốc êm giữa làn sương sớm phố núi Bảo Lộc.",
    stages: [
      {
        label: "CHẶNG 01 · 0–22 KM",
        title: "Phố núi Bảo Lộc – Đồi chè Tâm Châu",
        description:
          "Khởi hành lúc 05:30 trong tiết trời 18°C, đạp qua những triền chè xanh mướt phủ sương sớm.",
      },
      {
        label: "CHẶNG 02 · 22–48 KM",
        title: "Rừng thông & thác Đamb'ri",
        description:
          "Leo các con dốc thoai thoải 4–6% giữa rừng thông vi vu, mỗi người tự giữ nhịp thở và vòng tua riêng.",
      },
      {
        label: "CHẶNG 03 · 48–66 KM",
        title: "Dừng trà nóng & bánh mì phố núi",
        description:
          "Nghỉ 40 phút tại quán gỗ ven đồi, uống trà ô long nóng và kiểm tra má phanh trước khi đổ dốc.",
      },
      {
        label: "CHẶNG 04 · 66–88 KM",
        title: "Đổ dốc nhẹ & khép vòng Bảo Lộc",
        description:
          "Trở về trung tâm Bảo Lộc lúc 11:30, ăn trưa ấm bụng và nghỉ ngơi.",
      },
    ],
    logisticsSectionLabel: "HƯỚNG DẪN DI CHUYỂN & BỐ TRÍ · TUYẾN CAO NGUYÊN",
    logisticsSectionTitle: "Cách đi, về và bảo quản xe cho cung Bảo Lộc.",
    logisticsSectionDesc:
      "Do cự ly xa, đoàn di chuyển từ tối Thứ Sáu bằng xe giường nằm/limousine và gửi xe đạp qua xe tải chuyên dụng bọc xốp 2 lớp.",
    logistics: [
      {
        label: "01 · LƯỢT ĐI TỪ TP.HCM",
        icon: "bus",
        title: "Khởi hành tối Thứ Sáu",
        rows: [
          { label: "Giờ xuất phát", value: "22:30 tối Thứ Sáu từ P. An Khánh" },
          { label: "Phương tiện", value: "Xe giường nằm / limousine cao cấp" },
          { label: "Đến Bảo Lộc", value: "04:30 sáng Thứ Bảy (nhận phòng/vệ sinh)" },
        ],
      },
      {
        label: "02 · VẬN CHUYỂN XE ĐẠP",
        icon: "bike",
        title: "Bọc kỹ 2 lớp xốp chống va đập",
        rows: [
          { label: "Nhận xe", value: "Từ chiều Thứ Sáu tại điểm hẹn TP.HCM" },
          { label: "Đóng gói", value: "Bọc xốp 2 lớp, cố định khung chắc chắn" },
          { label: "An toàn đổ dốc", value: "Kiểm tra kỹ má phanh trước khi chạy" },
        ],
      },
      {
        label: "03 · LƯỢT VỀ CHIỀU CHỦ NHẬT",
        icon: "clock",
        title: "Nghỉ ngơi trọn vẹn trước khi về",
        rows: [
          { label: "Lên xe về", value: "14:00 chiều Chủ Nhật từ trung tâm Bảo Lộc" },
          { label: "Về đến TP.HCM", value: "Khoảng 19:30 tại P. An Khánh" },
          { label: "Nhận lại xe đạp", value: "Ngay tại điểm trả khách TP.HCM" },
        ],
      },
      {
        label: "04 · TRANG BỊ BẮT BUỘC",
        icon: "mapPin",
        title: "Chuẩn bị cho thời tiết sương lạnh",
        rows: [
          { label: "Giữ ấm", value: "Áo gió mỏng cho buổi sáng 18°C" },
          { label: "Tầm nhìn", value: "Đèn hậu chớp sáng khi có sương mù" },
          { label: "Kỹ thuật", value: "Kiểm tra lốp & hệ thống phanh kỹ lưỡng" },
        ],
      },
    ],
    packingList: [
      "Áo gió mỏng giữ ấm & găng tay dài ngón",
      "Đèn trước & đèn hậu chớp sáng mạnh xuyên sương",
      "Má phanh còn tốt & bộ ruột xe dự phòng",
      "Trang phục ấm cho buổi tối tại phố núi",
    ],
  },
  {
    slug: "ben-tre",
    code: "07",
    category: "lake",
    categoryLabel: "Hồ & Ngoại ô",
    badge: "HÀNH TRÌNH 07 · HỒ & NGOẠI Ô",
    title: "Vòng quanh cù lao xanh — Bến Tre",
    shortTitle: "Bến Tre",
    description:
      "Hành trình qua những cây cầu nhỏ và đường đê rợp bóng dừa ven sông Tiền, nhịp đạp thong thả hòa vào đời sống bình dị miền sông nước.",
    locationShort: "Bến Tre",
    locationFull: "Cù lao An Hóa – Cồn Phụng – Đường dừa",
    distance: "70 km",
    distanceNote: "Đường đê phẳng, rợp bóng dừa xanh",
    pace: "20–22 km/h",
    paceLabel: "Thư giãn",
    timeWindow: "Chủ Nhật, 05:30 – 11:30",
    terrain: "Đường đan & đường làng",
    terrainNote: "Nhiều cầu nhỏ và 1 chuyến phà ngang sông",
    heroImage: "/images/journey_07_mekong_palms_3x.webp",
    heroAlt: "Hai thành viên đạp xe trên đường làng ven sông rợp bóng dừa miền Tây",
    mapImage: "/images/journey_07_mekong_palms_2d_route_map_3x.webp",
    mapAlt: "Bản đồ 2D lộ trình đạp xe Cù lao An Hóa — Cồn Phụng — Bến Tre",
    mapCaption: "Sơ đồ 2D tuyến cù lao 70 km · 4 chặng chính",
    mapTag: "BẾN TRE",
    routeIntroTitle: "Bốn chặng thong thả giữa xứ dừa sông nước.",
    routeIntroDesc:
      "Tốc độ chậm rãi để cảm nhận trọn vẹn hương dừa xiêm, làn gió mát ven sông Tiền và những nụ cười thân thiện bên đường đan cù lao.",
    stages: [
      {
        label: "CHẶNG 01 · 0–18 KM",
        title: "Qua cầu & rẽ vào đường dừa cù lao",
        description:
          "Khởi hành từ TP. Bến Tre, băng qua những con đường đan nhỏ rợp bóng dừa xanh mát.",
      },
      {
        label: "CHẶNG 02 · 18–38 KM",
        title: "Đường đê ven sông Tiền & cầu nhỏ bê tông",
        description:
          "Chạy dọc bờ sông lộng gió, đi qua những xóm làm kẹo dừa và vườn cây ăn trái.",
      },
      {
        label: "CHẶNG 03 · 38–52 KM",
        title: "Trạm nghỉ vườn dừa & nước dừa tươi",
        description:
          "Nghỉ 35 phút tại nhà vườn ven sông, uống nước dừa xiêm lạnh và thưởng thức trái cây theo mùa.",
      },
      {
        label: "CHẶNG 04 · 52–70 KM",
        title: "Qua phà nhỏ về điểm tập kết",
        description:
          "Trải nghiệm đi phà ngang sông đặc trưng miền Tây, quay lại điểm tập kết lúc 11:30.",
      },
    ],
    logisticsSectionLabel: "HƯỚNG DẪN DI CHUYỂN & BỐ TRÍ · TUYẾN MIỀN TÂY",
    logisticsSectionTitle: "Cách đi, về và sắp xếp xe cho cung Bến Tre.",
    logisticsSectionDesc:
      "Xe 29 chỗ xuất phát theo cao tốc Trung Lương giúp đoàn đến Bến Tre đúng giờ bình minh mà vẫn giữ nguyên năng lượng.",
    logistics: [
      {
        label: "01 · LƯỢT ĐI TỪ TP.HCM",
        icon: "bus",
        title: "Di chuyển qua cao tốc Trung Lương",
        rows: [
          { label: "Giờ đón đoàn", value: "04:00 tại Công viên Bờ Sông Sài Gòn" },
          { label: "Tuyến đường", value: "Cao tốc TP.HCM – Trung Lương" },
          { label: "Đến Bến Tre", value: "05:30 sáng để bắt đầu đạp" },
        ],
      },
      {
        label: "02 · VẬN CHUYỂN XE ĐẠP",
        icon: "bike",
        title: "Xếp đứng trên giá đỡ riêng",
        rows: [
          { label: "Phương tiện", value: "Xe tải nhỏ đi cùng đoàn" },
          { label: "Quy cách", value: "Tháo bánh trước, xếp đứng gọn gàng" },
          { label: "Phù hợp xe", value: "Tất cả dòng xe Touring, MTB, Gravel, Road" },
        ],
      },
      {
        label: "03 · LƯỢT VỀ TRONG NGÀY",
        icon: "clock",
        title: "Bữa trưa đặc sản miền Tây",
        rows: [
          { label: "Kết thúc đạp", value: "11:30 tại TP. Bến Tre" },
          { label: "Ăn trưa", value: "12:00 thưởng thức món địa phương" },
          { label: "Về lại TP.HCM", value: "Lên xe 13:30, tới nơi khoảng 15:30" },
        ],
      },
      {
        label: "04 · CHI PHÍ",
        icon: "mapPin",
        title: "Minh bạch chi phí xe & phà",
        rows: [
          { label: "Gói Tháng / Năm", value: "Không đóng thêm phí xe trung chuyển" },
          { label: "Gói Theo buổi", value: "Phụ phí trung chuyển theo chuyến" },
          { label: "Vé phà nhỏ", value: "CLB bố trí gọn gàng cho cả đoàn" },
        ],
      },
    ],
    packingList: [
      "Mũ bảo hiểm đạt chuẩn & găng tay thoáng khí",
      "Hai bình nước cá nhân (đoàn sẽ ghé vườn dừa)",
      "Giày thể thao/cá dễ bước lên xuống phà",
      "Một bộ quần áo sạch thay trước bữa trưa",
    ],
  },
];

export interface ScheduleItem {
  id: string;
  date: string;
  pickupBadge: string;
  hasShuttle: boolean;
  title: string;
  slug: string;
  summary: string;
  image: string;
  alt: string;
  total: number;
  booked: number;
  distance: string;
  pickup: string;
  fee: string;
}

export const SCHEDULE_ITEMS: ScheduleItem[] = [
  {
    id: "s1",
    date: "CN · 04/01/2027",
    pickupBadge: "04:00 · XE TRUNG CHUYỂN",
    hasShuttle: true,
    title: "Đường xanh miền quê — Hồ Dầu Tiếng",
    slug: "ho-dau-tieng",
    summary:
      "Tây Ninh · 75 km · Nhịp độ 22–25 km/h · Đã bao gồm xe trung chuyển cho Gói Tháng & Năm",
    image: "/images/journey_01_lake_dawn_3x.webp",
    alt: "Cung đường xanh hồ Dầu Tiếng lúc bình minh",
    total: 20,
    booked: 13,
    distance: "75 km · 22–25 km/h",
    pickup: "04:00 · Xe trung chuyển TP.HCM",
    fee: "Gói Tháng/Năm: 0đ · Theo buổi: có phụ thu",
  },
  {
    id: "s2",
    date: "CN · 11/01/2027",
    pickupBadge: "05:30 · TỰ ĐẠP TỪ ĐIỂM HẸN",
    hasShuttle: false,
    title: "Rừng cao su sớm mai — Củ Chi",
    slug: "cu-chi",
    summary: "Củ Chi · 62 km · Nhịp độ thư giãn · Xuất phát trực tiếp từ điểm hẹn CLB",
    image: "/images/journey_05_rubber_forest_3x.webp",
    alt: "Cung đường rừng cao su sớm mai tại Củ Chi",
    total: 25,
    booked: 14,
    distance: "62 km · Thư giãn",
    pickup: "05:30 · Tự đạp từ điểm hẹn CLB",
    fee: "Không phụ thu xe trung chuyển",
  },
  {
    id: "s3",
    date: "CN · 18/01/2027",
    pickupBadge: "04:00 · XE TRUNG CHUYỂN",
    hasShuttle: true,
    title: "Đón gió biển Đông — Đèo Nước Ngọt",
    slug: "deo-nuoc-ngot",
    summary: "Bà Rịa – VT · 92 km · Nhịp độ trung bình · Có xe chở xe đạp chuyên dụng",
    image: "/images/shared_tour_02_coastal_pass_3x.webp",
    alt: "Cung đường ven biển đèo Nước Ngọt",
    total: 20,
    booked: 17,
    distance: "92 km · Trung bình",
    pickup: "04:00 · Xe trung chuyển + xe chở xe",
    fee: "Gói Tháng/Năm: 0đ · Theo buổi: có phụ thu",
  },
  {
    id: "s4",
    date: "CN · 25/01/2027",
    pickupBadge: "05:15 · TỰ ĐẠP TỪ ĐIỂM HẸN",
    hasShuttle: false,
    title: "Xuyên rừng Mã Đà — Hồ Trị An",
    slug: "rung-ma-da",
    summary: "Đồng Nai · 68 km · Nhịp độ thư giãn · Đã đủ sĩ số tối đa",
    image: "/images/shared_tour_03_forest_trail_3x.webp",
    alt: "Cung đường xuyên rừng Mã Đà hướng hồ Trị An",
    total: 20,
    booked: 20,
    distance: "68 km · Thư giãn",
    pickup: "05:15 · Tự đạp từ thị trấn Vĩnh An",
    fee: "Không phụ thu xe trung chuyển",
  },
  {
    id: "s5",
    date: "CN · 01/02/2027",
    pickupBadge: "04:00 · XE TRUNG CHUYỂN",
    hasShuttle: true,
    title: "Nắng sớm cung đường biển — Hồ Tràm",
    slug: "ho-tram",
    summary: "Bà Rịa – VT · 84 km · Nhịp độ trung bình · Có xe trung chuyển & xe chở xe",
    image: "/images/journey_04_coastal_curve_3x.webp",
    alt: "Cung đường biển Hồ Tràm buổi sớm",
    total: 20,
    booked: 11,
    distance: "84 km · Trung bình",
    pickup: "04:00 · Xe trung chuyển + xe chở xe",
    fee: "Gói Tháng/Năm: 0đ · Theo buổi: có phụ thu",
  },
];

export const PRICING_PLANS = [
  {
    id: "session",
    label: "GÓI 01 · TRẢI NGHIỆM",
    tag: "LINH HOẠT",
    name: "Thành viên Theo buổi",
    price: "150.000đ",
    period: "/ buổi cuối tuần",
    selectValue: "Gói Trải nghiệm — 150.000đ / buổi",
    description:
      "Phù hợp cho người mới muốn trải nghiệm không khí và nhịp độ của CLB trước khi đăng ký chính thức.",
    features: [
      { text: "Tham gia 01 buổi đạp Chủ Nhật nội thành hoặc ngoại ô gần", isNote: false },
      { text: "Nước uống, điện giải và 01 phần cà phê tại trạm dừng", isNote: false },
      { text: "Có nhóm dẫn đoàn, khóa đuôi và hỗ trợ vá lốp cơ bản", isNote: false },
      {
        text: "Hành trình ở xa ngoại tỉnh sẽ cần đóng thêm phụ phí xe trung chuyển theo chuyến",
        isNote: true,
      },
    ],
    cta: "ĐĂNG KÝ ĐẠP THỬ",
    highlighted: false,
  },
  {
    id: "monthly",
    label: "GÓI 02 · PHỔ BIẾN NHẤT",
    tag: "TIẾT KIỆM 25%",
    name: "Thành viên Tháng",
    price: "450.000đ",
    period: "/ tháng (4 buổi)",
    selectValue: "Gói Thành viên Tháng — 450.000đ / tháng",
    description:
      "Dành cho thành viên duy trì thói quen rèn luyện đều đặn mỗi sáng Chủ Nhật cùng cộng đồng.",
    features: [
      { text: "Tham gia trọn vẹn các buổi đạp cuối tuần trong tháng", isNote: false },
      { text: "Nước uống, điện giải và cà phê sáng tại mọi trạm dừng", isNote: false },
      { text: "Kiểm tra an toàn lốp, phanh và xích trước mỗi chuyến", isNote: false },
      {
        text: "Bao gồm xe trung chuyển các hành trình ở xa, không đóng thêm phí",
        isNote: false,
      },
    ],
    cta: "ĐĂNG KÝ GÓI THÁNG",
    highlighted: true,
  },
  {
    id: "yearly",
    label: "GÓI 03 · ĐỒNG HÀNH",
    tag: "12 THÁNG",
    name: "Thành viên Năm",
    price: "4.500.000đ",
    period: "/ năm (tặng 2 tháng)",
    selectValue: "Gói Thành viên Năm — 4.500.000đ / năm",
    description:
      "Gắn bó lâu dài cùng CLB với đầy đủ quyền lợi kỹ thuật, đồng phục và ưu đãi các hành trình lớn.",
    features: [
      { text: "Toàn bộ quyền lợi Gói Thành viên Tháng suốt 12 tháng", isNote: false },
      { text: "Tặng 01 áo jersey chính thức CLB Đạp xe Thanh Bình", isNote: false },
      { text: "Miễn phí công cân chỉnh bộ truyền động định kỳ mỗi quý", isNote: false },
      { text: "Trọn gói hành trình xa trong năm, không phát sinh phụ phí", isNote: false },
    ],
    cta: "ĐĂNG KÝ GÓI NĂM",
    highlighted: false,
  },
];

export const BIKE_OPTIONS = [
  "Xe đạp Road / Đua",
  "Xe đạp Gravel / Touring",
  "Xe đạp MTB / Địa hình",
  "Chưa có xe — cần CLB tư vấn",
];

export const SCHEDULE_BIKE_OPTIONS = [
  "Xe đạp đường trường (Road)",
  "Xe đạp địa hình (MTB)",
  "Xe đạp Touring / Hybrid",
  "Cần tư vấn / hỗ trợ thuê xe",
];

export const PLAN_SELECT_OPTIONS = [
  "Gói Thành viên Tháng — 450.000đ / tháng",
  "Gói Trải nghiệm — 150.000đ / buổi",
  "Gói Thành viên Năm — 4.500.000đ / năm",
  "Tư vấn thêm trước khi đăng ký",
];

export function getJourneyBySlug(slug: string): Journey | undefined {
  return JOURNEYS.find((j) => j.slug === slug);
}
