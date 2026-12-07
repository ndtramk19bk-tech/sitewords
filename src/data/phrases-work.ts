import type { Scenario } from './types';

// Tình huống cho Giai đoạn 2 và 3 của lộ trình. A = người kia (app đọc), B = bạn.
export const WORK_SCENARIOS: Scenario[] = [
  {
    id: 'clarify',
    title: 'Hỏi lại khi chưa hiểu',
    en: 'Clarifying',
    aName: 'Kỹ sư',
    phrases: [
      { en: 'Sorry, could you repeat that last part?', vi: 'Xin lỗi, anh/chị nhắc lại phần cuối được không?', kw: ['repeat that last part'] },
      { en: 'Just to make sure I understand, you want the beam moved to grid D?', vi: 'Để chắc là em hiểu đúng, anh muốn dời dầm sang trục D phải không?', kw: ['Just to make sure I understand'] },
      { en: 'What do you mean by "fully coordinated"?', vi: '"Phối hợp hoàn chỉnh" ý anh là sao ạ?', kw: ['What do you mean by…'] },
      { en: 'Could you give me an example?', vi: 'Anh/chị cho em một ví dụ được không?', kw: ['give me an example'] },
      { en: "So, if I've got this right, the deadline is now Friday.", vi: 'Vậy nếu em hiểu đúng thì hạn chót giờ là thứ Sáu.', kw: ["if I've got this right"] },
      { en: 'Could you put that in the chat, so I have the numbers?', vi: 'Anh/chị gõ vào khung chat giúp em để em có số liệu nhé?', kw: ['put that in the chat'] }
    ],
    dialog: [
      { who: 'A', en: 'We need the openings sized for the new AHU before the issue.', vi: 'Mình cần định kích thước các lỗ mở cho AHU mới trước đợt phát hành.' },
      { who: 'B', en: 'Sorry, just to make sure I understand, which level is the new AHU on?', vi: 'Xin lỗi, để chắc là em hiểu đúng, AHU mới nằm ở tầng nào ạ?' },
      { who: 'A', en: 'Level 5, on the east side. The mechanical team sent a sketch yesterday.', vi: 'Tầng 5, phía đông. Bên cơ điện gửi phác thảo hôm qua.' },
      { who: 'B', en: "Got it. Could you forward me the sketch? I'll check it against the beam depths.", vi: 'Em hiểu rồi. Anh chuyển giúp em bản phác thảo nhé? Em sẽ đối chiếu với chiều cao dầm.' },
      { who: 'A', en: 'Sure, sending it now.', vi: 'Được, anh gửi ngay.' },
      { who: 'B', en: "Thanks. So, if I've got this right, you need it before Thursday's issue?", vi: 'Cảm ơn anh. Vậy nếu em hiểu đúng, anh cần trước đợt phát hành thứ Năm phải không?' }
    ]
  },
  {
    id: 'disagree',
    title: 'Phản biện lịch sự',
    en: 'Disagreeing politely',
    aName: 'Kiến trúc sư',
    phrases: [
      { en: 'I see your point, but I have a slightly different view.', vi: 'Em hiểu ý anh, nhưng em có góc nhìn hơi khác một chút.', kw: ['I see your point, but…'] },
      { en: "I'm not sure that will work, because the beam is already at its limit.", vi: 'Em không chắc cách đó ổn, vì dầm đã chịu tải tối đa rồi.', kw: ["I'm not sure that will work"] },
      { en: 'Have we considered moving the duct instead?', vi: 'Mình đã tính đến việc dời ống gió chưa ạ?', kw: ['Have we considered…'] },
      { en: 'That could work, as long as the engineer agrees.', vi: 'Cách đó có thể được, miễn là kỹ sư đồng ý.', kw: ['as long as'] },
      { en: "I'd suggest we check it with the engineer first.", vi: 'Em đề xuất mình kiểm tra lại với kỹ sư trước.', kw: ["I'd suggest we…"] },
      { en: "Fair enough. Let's go with your option.", vi: 'Hợp lý. Mình làm theo phương án của anh nhé.', kw: ['Fair enough'] }
    ],
    dialog: [
      { who: 'A', en: 'Can we just make the beam shallower here? The ceiling is too low.', vi: 'Mình làm dầm chỗ này thấp hơn được không? Trần thấp quá.' },
      { who: 'B', en: "I see your point, but I'm not sure that will work. It's a transfer beam.", vi: 'Em hiểu ý anh, nhưng em không chắc cách đó ổn. Đây là dầm chuyển.' },
      { who: 'A', en: 'So what are our options?', vi: 'Vậy mình có những phương án nào?' },
      { who: 'B', en: 'Have we considered moving the services into the next bay?', vi: 'Mình đã tính đến việc dời hệ thống kỹ thuật sang nhịp bên cạnh chưa?' },
      { who: 'A', en: 'Hmm, that could work. I need to check the ceiling layout.', vi: 'Ừm, cách đó có thể được. Anh cần xem lại bố trí trần.' },
      { who: 'B', en: "Great. I'd suggest we confirm it with the engineer at Wednesday's meeting.", vi: 'Tốt quá. Em đề xuất mình chốt với kỹ sư ở buổi họp thứ Tư.' }
    ]
  },
  {
    id: 'present',
    title: 'Thuyết trình và trả lời câu hỏi',
    en: 'Presenting a tool',
    aName: 'Đồng nghiệp',
    phrases: [
      { en: "Today I'd like to show you a tool that saves us time in Revit.", vi: 'Hôm nay tôi muốn giới thiệu một công cụ giúp tiết kiệm thời gian trong Revit.', kw: ["Today I'd like to show you"] },
      { en: "Let me start with the problem we're trying to solve.", vi: 'Tôi bắt đầu với vấn đề mà chúng ta đang muốn giải quyết.', kw: ['Let me start with'] },
      { en: 'As you can see on the screen, the beams are now connected.', vi: 'Như mọi người thấy trên màn hình, các dầm giờ đã được nối.', kw: ['As you can see'] },
      { en: "That's a great question.", vi: 'Câu hỏi hay quá.', kw: ['great question'] },
      { en: "I'm not sure, but I'll find out and get back to you.", vi: 'Tôi chưa chắc, nhưng tôi sẽ tìm hiểu rồi trả lời bạn sau.', kw: ['get back to you'] },
      { en: 'To sum up, the tool saves time and reduces errors.', vi: 'Tóm lại, công cụ giúp tiết kiệm thời gian và giảm lỗi.', kw: ['To sum up'] }
    ],
    dialog: [
      { who: 'A', en: 'Does Snap Framing work with concrete beams too?', vi: 'Snap Framing có dùng được cho dầm bê tông không?' },
      { who: 'B', en: "That's a great question. At the moment it only works with steel framing.", vi: 'Câu hỏi hay quá. Hiện tại nó chỉ dùng cho khung thép.' },
      { who: 'A', en: 'Is it hard to install?', vi: 'Cài đặt có khó không?' },
      { who: 'B', en: "Not at all. It takes about two minutes. I'll share the guide after this session.", vi: 'Không hề. Mất khoảng hai phút. Tôi sẽ gửi hướng dẫn sau buổi này.' },
      { who: 'A', en: 'What happens if it moves the wrong beam?', vi: 'Nếu nó dời nhầm dầm thì sao?' },
      { who: 'B', en: 'You can undo it like any Revit change, and the tool highlights every beam it moved.', vi: 'Bạn có thể Undo như mọi thay đổi trong Revit, và tool đánh dấu mọi dầm nó đã dời.' }
    ]
  },
  {
    id: 'culture',
    title: 'Chuyện phiếm: du lịch, thời tiết, Việt Nam',
    en: 'Small talk',
    aName: 'Đồng nghiệp',
    phrases: [
      { en: "It's so hot today. Is it like this in Vietnam too?", vi: 'Hôm nay nóng quá. Ở Việt Nam cũng vậy à?', kw: ['so hot today'] },
      { en: 'In the south, we only have two seasons: the wet season and the dry season.', vi: 'Ở miền Nam chỉ có hai mùa: mùa mưa và mùa khô.', kw: ['wet season', 'dry season'] },
      { en: 'If you ever go to Vietnam, you have to try pho and banh mi.', vi: 'Nếu có dịp đến Việt Nam, bạn nhất định phải thử phở và bánh mì.', kw: ['you have to try'] },
      { en: 'Tet is our Lunar New Year. Most people go back to their hometown.', vi: 'Tết là năm mới âm lịch. Hầu hết mọi người về quê.', kw: ['Lunar New Year', 'hometown'] },
      { en: 'Have you been anywhere nice recently?', vi: 'Gần đây bạn có đi đâu hay không?', kw: ['anywhere nice'] },
      { en: "I'd love to visit Australia one day.", vi: 'Mình rất muốn đến Úc một lần.', kw: ["I'd love to"] }
    ],
    dialog: [
      { who: 'A', en: 'Any plans for the holidays?', vi: 'Kỳ nghỉ có kế hoạch gì không?' },
      { who: 'B', en: "Yes, I'm going back to my hometown for Tet. It's our Lunar New Year.", vi: 'Có, mình về quê ăn Tết. Đó là năm mới âm lịch của bọn mình.' },
      { who: 'A', en: 'Oh nice! What do people usually do?', vi: 'Ồ hay quá! Mọi người thường làm gì?' },
      { who: 'B', en: 'We visit family, eat a lot, and give red envelopes with lucky money to the kids.', vi: 'Bọn mình thăm gia đình, ăn thật nhiều, và lì xì cho trẻ con.' },
      { who: 'A', en: "That sounds lovely. I'd really like to visit Vietnam one day.", vi: 'Nghe thích quá. Mình rất muốn đến Việt Nam một lần.' },
      { who: 'B', en: "You should! Let me know and I'll give you some tips.", vi: 'Nên đi đó! Báo mình nhé, mình chỉ cho vài mẹo.' }
    ]
  },
  {
    id: 'lead',
    title: 'Dẫn dắt cuộc họp',
    en: 'Leading a meeting',
    aName: 'Thành viên họp',
    phrases: [
      { en: "Okay, let's get started. Thanks for joining.", vi: 'Được rồi, mình bắt đầu nhé. Cảm ơn mọi người đã tham gia.', kw: ["let's get started"] },
      { en: 'We have three items on the agenda today.', vi: 'Hôm nay mình có ba mục trong chương trình họp.', kw: ['on the agenda'] },
      { en: "Let's move on to the next item.", vi: 'Mình chuyển sang mục tiếp theo nhé.', kw: ['move on to'] },
      { en: "I'm afraid we're running out of time. Can we take this offline?", vi: 'E là mình sắp hết giờ. Mình bàn riêng việc này sau được không?', kw: ['running out of time', 'take this offline'] },
      { en: 'Before we finish, let me recap the action items.', vi: 'Trước khi kết thúc, để mình tóm tắt các đầu việc.', kw: ['recap', 'action items'] },
      { en: "I'll send the minutes this afternoon.", vi: 'Mình sẽ gửi biên bản họp chiều nay.', kw: ['send the minutes'] }
    ],
    dialog: [
      { who: 'B', en: "Okay, let's get started. Today we have three items: clashes, RFIs and the next issue date.", vi: 'Được rồi, mình bắt đầu nhé. Hôm nay có ba mục: xung đột, RFI và ngày phát hành tới.' },
      { who: 'A', en: 'Sounds good. Can we start with the clashes on Level 4?', vi: 'Được đó. Mình bắt đầu với xung đột ở tầng 4 nhé?' },
      { who: 'B', en: "Sure. I'll share my screen. There are twelve open clashes, mostly ducts and beams.", vi: 'Được. Mình chia sẻ màn hình nhé. Có mười hai xung đột chưa xử lý, chủ yếu là ống gió và dầm.' },
      { who: 'A', en: 'I think we need a longer discussion about the plant room.', vi: 'Mình nghĩ phải bàn lâu hơn về phòng máy.' },
      { who: 'B', en: "Good point. We're short on time, so can we take that offline tomorrow?", vi: 'Ý hay. Mình hơi gấp thời gian, mình bàn riêng vào ngày mai được không?' },
      { who: 'A', en: 'Sure, that works.', vi: 'Được, vậy ổn.' },
      { who: 'B', en: "Great. To recap: I'll update the model, and you'll send the new duct layout. I'll send the minutes today.", vi: 'Tốt. Tóm lại: mình cập nhật mô hình, bạn gửi bố trí ống gió mới. Hôm nay mình gửi biên bản.' }
    ]
  },
  {
    id: 'negotiate',
    title: 'Đàm phán deadline, phạm vi, nhân lực',
    en: 'Negotiating with a PM',
    aName: 'Quản lý dự án',
    phrases: [
      { en: "I understand the deadline is important. Here's what's realistic.", vi: 'Em hiểu hạn chót rất quan trọng. Đây là mức khả thi ạ.', kw: ["Here's what's realistic"] },
      { en: "If we add the podium, we'll need two more days.", vi: 'Nếu thêm phần khối đế, mình sẽ cần thêm hai ngày.', kw: ["If we…, we'll need"] },
      { en: 'Could we issue the main levels on Friday and the podium next week?', vi: 'Mình phát hành các tầng chính thứ Sáu và khối đế tuần sau được không?', kw: ['Could we…'] },
      { en: "To hit that date, I'd need one more modeller for a week.", vi: 'Để kịp ngày đó, em cần thêm một người dựng mô hình trong một tuần.', kw: ['To hit that date'] },
      { en: "That's outside the current scope. Should we raise a variation?", vi: 'Việc đó nằm ngoài phạm vi hiện tại. Mình có nên đề xuất phát sinh không?', kw: ['outside the current scope', 'variation'] },
      { en: 'What if we meet halfway and issue on Wednesday?', vi: 'Hay mình chọn ở giữa, phát hành vào thứ Tư?', kw: ['meet halfway'] }
    ],
    dialog: [
      { who: 'A', en: 'The client wants the full set of drawings by Monday.', vi: 'Khách hàng muốn đủ bộ bản vẽ trước thứ Hai.' },
      { who: 'B', en: "I understand. Honestly, Monday isn't realistic for the full set with the current team.", vi: 'Em hiểu. Thật lòng, với nhân lực hiện tại thì thứ Hai không khả thi cho cả bộ.' },
      { who: 'A', en: 'What can you do by Monday?', vi: 'Đến thứ Hai em làm được những gì?' },
      { who: 'B', en: 'We can issue the typical levels on Monday, and the podium and roof on Thursday.', vi: 'Mình có thể phát hành các tầng điển hình thứ Hai, còn khối đế và mái vào thứ Năm.' },
      { who: 'A', en: 'Thursday is too late for the podium.', vi: 'Thứ Năm thì quá trễ cho khối đế.' },
      { who: 'B', en: 'If we can get one more modeller from Wednesday, I think we can do Tuesday.', vi: 'Nếu có thêm một người dựng mô hình từ thứ Tư, em nghĩ mình làm kịp thứ Ba.' },
      { who: 'A', en: "Okay, I'll talk to the team leader. Tuesday it is.", vi: 'Được, anh sẽ nói với trưởng nhóm. Chốt thứ Ba.' }
    ]
  },
  {
    id: 'persuade',
    title: 'Thuyết phục bằng số liệu',
    en: 'Making the case',
    aName: 'Sếp',
    phrases: [
      { en: 'At the moment, this task takes about five hours a week.', vi: 'Hiện tại, việc này mất khoảng năm giờ mỗi tuần.', kw: ['At the moment'] },
      { en: 'With the tool, we could cut that to one hour.', vi: 'Có công cụ, mình có thể giảm xuống còn một giờ.', kw: ['cut that to'] },
      { en: "That's about forty hours a week across the team.", vi: 'Tính cả team thì khoảng bốn mươi giờ mỗi tuần.', kw: ['across the team'] },
      { en: 'The cost is low: just one hour of training.', vi: 'Chi phí thấp: chỉ một giờ đào tạo.', kw: ['The cost is low'] },
      { en: "Why don't we try it on one project first?", vi: 'Sao mình không thử trước trên một dự án?', kw: ["Why don't we…"] },
      { en: "If it doesn't work, we can easily go back.", vi: 'Nếu không hiệu quả, mình dễ dàng quay lại cách cũ.', kw: ['go back'] }
    ],
    dialog: [
      { who: 'B', en: 'Do you have five minutes? I have an idea that could save the team some time.', vi: 'Anh có năm phút không ạ? Em có ý tưởng giúp team tiết kiệm thời gian.' },
      { who: 'A', en: 'Sure, go ahead.', vi: 'Được, em nói đi.' },
      { who: 'B', en: 'Right now, everyone fixes beam connections by hand. It takes about five hours a week each.', vi: 'Hiện tại mọi người tự sửa liên kết dầm bằng tay. Mỗi người mất khoảng năm giờ một tuần.' },
      { who: 'A', en: "That's a lot. What do you suggest?", vi: 'Nhiều vậy. Em đề xuất gì?' },
      { who: 'B', en: "My tool, Snap Framing, does it in minutes. Why don't we trial it on one project for two weeks?", vi: 'Tool Snap Framing của em làm việc đó trong vài phút. Sao mình không thử trên một dự án trong hai tuần?' },
      { who: 'A', en: 'How much effort is it for the team?', vi: 'Team phải bỏ công sức bao nhiêu?' },
      { who: 'B', en: "Just a one-hour session. I'll run it and measure the time saved.", vi: 'Chỉ một buổi một giờ. Em sẽ hướng dẫn và đo thời gian tiết kiệm được.' }
    ]
  },
  {
    id: 'review',
    title: 'Đánh giá hiệu suất, phỏng vấn',
    en: 'Performance review',
    aName: 'Sếp',
    phrases: [
      { en: "I'm proud of how we delivered the tower project on time.", vi: 'Em tự hào vì team đã giao dự án tòa tháp đúng hạn.', kw: ["I'm proud of"] },
      { en: 'One area I want to improve is my English in meetings.', vi: 'Một điểm em muốn cải thiện là tiếng Anh khi họp.', kw: ['One area I want to improve'] },
      { en: "Next year, I'd like to take on more responsibility for coordination.", vi: 'Năm tới, em muốn nhận thêm trách nhiệm về phối hợp.', kw: ['take on more responsibility'] },
      { en: 'Let me give you an example.', vi: 'Để em đưa ra một ví dụ.', kw: ['give you an example'] },
      { en: 'The result was that we saved about three hours per level.', vi: 'Kết quả là mình tiết kiệm khoảng ba giờ mỗi tầng.', kw: ['The result was'] },
      { en: 'What would you like me to focus on next?', vi: 'Anh muốn em tập trung vào điều gì tiếp theo?', kw: ['focus on'] }
    ],
    dialog: [
      { who: 'A', en: 'What are you most proud of this year?', vi: 'Năm nay em tự hào nhất về điều gì?' },
      { who: 'B', en: 'Building TramTools. It now saves the team several hours every week.', vi: 'Làm ra TramTools. Giờ nó giúp team tiết kiệm vài giờ mỗi tuần.' },
      { who: 'A', en: 'Can you give me an example of a challenge you handled?', vi: 'Em cho anh ví dụ về một khó khăn em đã xử lý được không?' },
      { who: 'B', en: 'Sure. Two weeks before an issue, the architect changed the layout. I listed the affected elements, agreed on priorities, and we still issued on time.', vi: 'Dạ. Hai tuần trước đợt phát hành, kiến trúc đổi bố trí. Em liệt kê các cấu kiện bị ảnh hưởng, thống nhất ưu tiên, và mình vẫn phát hành đúng hạn.' },
      { who: 'A', en: 'Great. What would you like to work on next year?', vi: 'Tốt lắm. Năm tới em muốn phát triển điều gì?' },
      { who: 'B', en: "I'd like to lead coordination meetings and present my tools to other teams.", vi: 'Em muốn dẫn dắt các buổi họp phối hợp và giới thiệu tool của em cho các team khác.' }
    ]
  }
];
