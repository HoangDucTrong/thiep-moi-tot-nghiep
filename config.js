/**
 * CẤU HÌNH THIỆP MỜI TỐT NGHIỆP
 * Bạn có thể dễ dàng chỉnh sửa thông tin, ảnh đại diện hoặc nhạc nền tại đây.
 */
window.INVITATION_CONFIG = {
  graduate: {
    fullName: "Hoàng Đức Trọng",
    shortName: "Trọng",
    titleBadge: "Lễ Tốt Nghiệp Đại Học · Khóa 2022 – 2026",
    university: "Trường Đại học Công nghệ Kỹ thuật TP.HCM",
    universityShort: "HCMUTE",
    faculty: "Khoa Điện - Điện tử",
    major: "Ngành Công nghệ Kỹ thuật Điện tử - Viễn thông",
    cohort: "2022 – 2026",
    // Thay bằng ảnh chân dung của bạn nếu muốn (vd: "assets/anh-cua-trong.jpg")
    heroImage: "assets/anh-truong-hcmute.png",
    heroCaption: "Thanh xuân HCMUTE · 2022 – 2026",
    keepsakeImage: "assets/campus-memory.jpg"
  },

  ceremony: {
    // Thời gian buổi lễ (ISO 8601, múi giờ Việt Nam +07:00)
    isoDateTime: "2027-01-08T09:00:00+07:00",
    isoEndDateTime: "2027-01-08T11:30:00+07:00",
    dayOfWeek: "Thứ Sáu",
    dateDisplay: "08.01.2027",
    dateFull: "Thứ Sáu, ngày 08 tháng 01 năm 2027",
    timeDisplay: "09:00 Sáng",
    venueName: "Hội trường lớn Khu A — Trường ĐH Công nghệ Kỹ thuật TP.HCM",
    campusNote: "Cơ sở chính · 01 Võ Văn Ngân",
    address: "01 Võ Văn Ngân, Phường Linh Chiểu, TP. Thủ Đức, TP. Hồ Chí Minh",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Tr%C6%B0%E1%BB%9Dng+%C4%90%E1%BA%A1i+h%E1%BB%8Dc+C%C3%B4ng+ngh%E1%BB%87+K%E1%BB%B9+thu%E1%BA%ADt+TP.HCM+01+V%C3%B5+V%C4%83n+Ng%C3%A2n",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Tr%C6%B0%E1%BB%9Dng%20%C4%90%E1%BA%A1i%20h%E1%BB%8Dc%20C%C3%B4ng%20ngh%E1%BB%87%20K%E1%BB%B9%20thu%E1%BA%ADt%20TP.HCM%2001%20V%C3%B5%20V%C4%83n%20Ng%C3%A2n&t=&z=16&ie=UTF8&iwloc=&output=embed"
  },

  letter: {
    greeting: "Gửi những người thương yêu,",
    paragraphs: [
      "Hành trình bốn năm gắn bó với giảng đường đại học cuối cùng cũng khép lại. Mỗi cột mốc đáng nhớ trong đời đều trở nên rực rỡ hơn khi có những người thân yêu đứng cạnh sẻ chia. Khép lại những năm tháng nhiều kỷ niệm ấy, mình trân trọng mời bạn đến dự buổi lễ tốt nghiệp của mình. Rất mong bạn sẽ dành chút thời gian ghé chung vui và cùng mình ghi lại một khoảnh khắc thật ấm áp trong ngày này nhé!",
      "Bởi mình tin rằng: “Tốt nghiệp không phải là kết thúc, mà là khởi đầu cho một hành trình rực rỡ hơn!”",
      "Sự hiện diện của bạn là món quà ý nghĩa nhất với mình. Hẹn gặp bạn nhé!"
    ],
    closing: "Hẹn gặp bạn tại sân trường HCMUTE nhé,",
    signature: "Hoàng Đức Trọng"
  },

  // Sơ đồ trường: toạ độ marker tính theo % trên ảnh (x: trái→phải, y: trên→dưới)
  campusMap: {
    image: "assets/so-do-truong.jpg",
    alt: "Sơ đồ hiện trạng Trường Đại học Công nghệ Kỹ thuật TP.HCM",
    markers: [
      { label: "Cổng chính", sub: "Võ Văn Ngân", x: 48.3, y: 94.5, type: "gate" },
      { label: "Hội trường lớn", sub: "Nơi diễn ra buổi lễ", x: 55.3, y: 54.5, type: "hall" }
    ],
    steps: [
      "Vào bằng Cổng chính Võ Văn Ngân (phía dưới sơ đồ).",
      "Đi thẳng theo trục đường chính, qua khu vực Khối A.1 – A.5 (toà nhà trung tâm).",
      "Hội trường lớn nằm ngay phía sau (hướng Bắc) Khối A.1, cạnh Sân mái vòm."
    ]
  },

  // Lưu ý: các mục gửi xe dưới đây là gợi ý chung, hãy sửa lại cho đúng thực tế trước khi gửi thiệp
  parkingTips: [
    {
      title: "Đến sớm 30–45 phút",
      detail: "Ngày lễ thường rất đông, bạn nên đến sớm để có chỗ gửi xe và tìm hội trường thong thả."
    },
    {
      title: "Gửi xe trong khuôn viên trường",
      detail: "Bạn gửi xe máy tại bãi xe của trường (cổng 01 Võ Văn Ngân) và đi bộ vào hội trường."
    },
    {
      title: "Đi taxi hoặc xe công nghệ",
      detail: "Nếu đi ô tô, bạn nên đi xe công nghệ hoặc nhờ người thân chở để tránh kẹt xe quanh cổng trường."
    }
  ],

  contact: {
    phoneDisplay: "0865 430 129",
    phoneRaw: "0865430129",
    zaloUrl: "https://zalo.me/0865430129",
    note: "Khi đến cổng trường hoặc cần chỉ đường vào khu vực làm lễ, bạn cứ gọi điện hoặc nhắn Zalo cho Trọng nhé!"
  },

  music: {
    trackTitle: "Khúc Nhạc Thanh Xuân",
    // File nhạc nền của bạn. Để trống "" nếu muốn dùng nhạc piano tự tạo.
    customAudioUrl: "assets/nhac-nen.mp3"
  }
};
