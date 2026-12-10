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
    keepsakeImage: ""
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
      "Hành trình bốn năm gắn bó với mái trường Công nghệ Kỹ thuật cuối cùng cũng khép lại thật đáng nhớ. Từ những ngày làm quen mạch điện, hàn linh kiện đến những đêm thức trắng chạy đồ án, mình đã đi qua rất nhiều khoảnh khắc mà có lẽ cả đời cũng không quên được.",
      "Mình có thể đến được ngày hôm nay là nhờ gia đình, thầy cô và những người bạn đã luôn ở bên cạnh. Vì vậy, mình rất mong bạn đến chung vui, cùng mình chụp một tấm ảnh thật đẹp trong ngày đặc biệt này.",
      "Bởi vì với mình, “tốt nghiệp không phải là kết thúc, mà là khởi đầu cho một hành trình rực rỡ hơn!”",
      "Sự hiện diện của bạn là món quà ý nghĩa nhất với mình. Hẹn gặp bạn nhé!"
    ],
    closing: "Hẹn gặp bạn tại sân trường HCMUTE nhé,",
    signature: "Hoàng Đức Trọng"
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
