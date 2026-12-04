import type { Scenario } from './types';

// Mẫu câu luyện nói theo tình huống. A = người kia (app đọc), B = bạn (bạn nói).

export const SCENARIOS: Scenario[] = [
  {
    id: 'progress',
    title: 'Báo cáo tiến độ cho sếp',
    en: 'Progress update',
    aName: 'Sếp',
    phrases: [
      { en: "I've finished modelling the slab reinforcement for Level 3.", vi: 'Em đã dựng xong mô hình thép sàn tầng 3.', kw: ['finished modelling', 'slab reinforcement'] },
      { en: "I'm still waiting on the architect's latest model.", vi: 'Em vẫn đang chờ mô hình mới nhất từ bên kiến trúc.', kw: ['waiting on', 'latest model'] },
      { en: "We're on track to issue the drawings on Friday.", vi: 'Mình đang đúng tiến độ để phát hành bản vẽ vào thứ Sáu.', kw: ['on track', 'issue the drawings'] },
      { en: "We're a bit behind because of the late design changes.", vi: 'Mình hơi chậm vì các thay đổi thiết kế đến muộn.', kw: ['a bit behind', 'design changes'] },
      { en: 'Could I have until Thursday to finish the markups?', vi: 'Anh/chị cho em đến thứ Năm để hoàn thành phần markup được không ạ?', kw: ['Could I have until…', 'markups'] },
      { en: "There's one issue I'd like to raise about the transfer beam.", vi: 'Có một vấn đề em muốn nêu về dầm chuyển.', kw: ["I'd like to raise"] }
    ],
    dialog: [
      { who: 'A', en: "Hi, how's the Level 3 model going?", vi: 'Chào em, mô hình tầng 3 tới đâu rồi?' },
      { who: 'B', en: "Nearly done. I'm just fixing a few clashes with the services.", vi: 'Gần xong rồi ạ. Em đang xử lý vài xung đột với bên cơ điện.' },
      { who: 'A', en: 'Great. Can you send it over by Thursday?', vi: 'Tốt. Thứ Năm em gửi qua được không?' },
      { who: 'B', en: "Sure, I'll upload it to the CDE by Thursday afternoon.", vi: 'Dạ được, em sẽ tải lên CDE trước chiều thứ Năm.' },
      { who: 'A', en: 'Perfect. Let me know if anything comes up.', vi: 'Tuyệt. Có gì phát sinh thì báo anh nhé.' },
      { who: 'B', en: 'Will do. Thanks!', vi: 'Dạ vâng. Cảm ơn anh!' }
    ]
  },
  {
    id: 'ask',
    title: 'Hỏi đồng nghiệp về bản vẽ, mô hình',
    en: 'Asking a colleague',
    aName: 'Đồng nghiệp',
    phrases: [
      { en: 'Do you have a minute? I have a quick question about this detail.', vi: 'Bạn rảnh một phút không? Mình hỏi nhanh về chi tiết này.', kw: ['Do you have a minute?', 'quick question'] },
      { en: 'Which revision of the architectural model should I link?', vi: 'Mình nên liên kết phiên bản nào của mô hình kiến trúc?', kw: ['Which revision', 'link'] },
      { en: 'Where can I find the latest column schedule?', vi: 'Mình tìm bảng thống kê cột mới nhất ở đâu?', kw: ['Where can I find'] },
      { en: 'Could you show me how you set up this view?', vi: 'Bạn chỉ mình cách thiết lập khung nhìn này được không?', kw: ['Could you show me', 'set up'] },
      { en: 'Just to confirm, the slab thickness is 250, right?', vi: 'Xác nhận lại chút, sàn dày 250 đúng không?', kw: ['Just to confirm', '…, right?'] },
      { en: 'Thanks, that really helps.', vi: 'Cảm ơn nhé, giúp mình nhiều lắm.', kw: ['that really helps'] }
    ],
    dialog: [
      { who: 'B', en: 'Hey, do you have a minute?', vi: 'Này, bạn rảnh một phút không?' },
      { who: 'A', en: "Sure, what's up?", vi: 'Được chứ, có chuyện gì vậy?' },
      { who: 'B', en: "I can't find the latest grid layout. Where is it saved?", vi: 'Mình không tìm thấy mặt bằng trục mới nhất. Nó được lưu ở đâu?' },
      { who: 'A', en: "It's in the shared folder under Coordination, revision D.", vi: 'Nó ở thư mục chung, mục Coordination, phiên bản D.' },
      { who: 'B', en: "Great, thanks. I'll link it now.", vi: 'Tuyệt, cảm ơn nhé. Mình sẽ liên kết ngay.' }
    ]
  },
  {
    id: 'coord',
    title: 'Trong cuộc họp phối hợp',
    en: 'Coordination meeting',
    aName: 'Trưởng nhóm BIM',
    phrases: [
      { en: "Let me share my screen and show you the clash.", vi: 'Để em chia sẻ màn hình và cho mọi người xem chỗ xung đột.', kw: ['share my screen'] },
      { en: 'The duct clashes with the beam on grid C, Level 4.', vi: 'Ống gió va chạm với dầm ở trục C, tầng 4.', kw: ['clashes with', 'on grid C'] },
      { en: 'Can the duct be moved 200 mm to the east?', vi: 'Có thể dời ống gió 200 mm về phía đông không?', kw: ['Can … be moved'] },
      { en: "We can provide a penetration, but it needs to be under 300 mm.", vi: 'Bên em có thể chừa lỗ xuyên, nhưng phải nhỏ hơn 300 mm.', kw: ['provide a penetration'] },
      { en: "I'll update the model and re-run the clash test.", vi: 'Em sẽ cập nhật mô hình và chạy lại kiểm tra va chạm.', kw: ['re-run the clash test'] },
      { en: "Could we put this down as an action item for the services team?", vi: 'Mình ghi việc này là đầu việc của bên cơ điện được không?', kw: ['action item'] }
    ],
    dialog: [
      { who: 'A', en: "Next item: clashes on Level 4. Any updates from structure?", vi: 'Mục tiếp theo: xung đột tầng 4. Bên kết cấu có cập nhật gì không?' },
      { who: 'B', en: "Yes, there are three clashes between beams and ducts on grid C.", vi: 'Dạ có, có ba xung đột giữa dầm và ống gió ở trục C.' },
      { who: 'A', en: 'Can structure provide penetrations?', vi: 'Bên kết cấu có chừa lỗ xuyên được không?' },
      { who: 'B', en: "We can, but the engineer needs to check them first.", vi: 'Được ạ, nhưng kỹ sư cần kiểm tra trước.' },
      { who: 'A', en: "OK, let's make that an action item.", vi: 'OK, ghi đó là một đầu việc nhé.' }
    ]
  },
  {
    id: 'rfi',
    title: 'RFI và sửa đổi bản vẽ',
    en: 'RFIs and revisions',
    aName: 'Kỹ sư',
    phrases: [
      { en: "The contractor has raised an RFI about the stair connection.", vi: 'Nhà thầu đã gửi RFI về liên kết cầu thang.', kw: ['raised an RFI'] },
      { en: "I've clouded all the changes on revision C.", vi: 'Em đã đánh dấu đám mây mọi thay đổi ở phiên bản C.', kw: ['clouded', 'revision C'] },
      { en: 'Could you check my markups before I update the model?', vi: 'Anh/chị kiểm tra bản markup giúp em trước khi em cập nhật mô hình được không?', kw: ['check my markups'] },
      { en: 'This drawing is superseded. Please use the latest one.', vi: 'Bản vẽ này đã hết hiệu lực. Vui lòng dùng bản mới nhất.', kw: ['superseded', 'the latest one'] },
      { en: "I'll add the new sheets to the drawing register.", vi: 'Em sẽ thêm các tờ mới vào danh mục bản vẽ.', kw: ['drawing register'] },
      { en: 'When do we need to issue this for construction?', vi: 'Khi nào mình cần phát hành bản này để thi công?', kw: ['issue … for construction'] }
    ],
    dialog: [
      { who: 'A', en: "I've marked up the slab edge details. Can you pick them up?", vi: 'Anh đã ghi chú sửa các chi tiết mép sàn. Em cập nhật giúp nhé?' },
      { who: 'B', en: "Sure. Do you want them in this week's issue?", vi: 'Dạ được. Anh muốn đưa vào đợt phát hành tuần này không ạ?' },
      { who: 'A', en: 'Yes, please. Revision D, issued for construction.', vi: 'Có, phiên bản D, phát hành để thi công.' },
      { who: 'B', en: "OK. I'll send you a PDF to check before I issue it.", vi: 'Vâng. Em sẽ gửi anh bản PDF để kiểm tra trước khi phát hành.' }
    ]
  },
  {
    id: 'call',
    title: 'Gọi điện và họp Teams',
    en: 'Calls and Teams',
    aName: 'Đồng nghiệp',
    phrases: [
      { en: 'Can you hear me okay?', vi: 'Bạn nghe mình rõ không?', kw: ['hear me'] },
      { en: 'Sorry, you’re breaking up a little.', vi: 'Xin lỗi, tiếng bạn bị ngắt quãng một chút.', kw: ['breaking up'] },
      { en: 'Sorry, could you say that again, please?', vi: 'Xin lỗi, bạn nói lại được không?', kw: ['say that again'] },
      { en: 'Could you speak a bit more slowly?', vi: 'Bạn nói chậm hơn một chút được không?', kw: ['a bit more slowly'] },
      { en: 'I think you’re on mute.', vi: 'Hình như bạn đang tắt mic.', kw: ['on mute'] },
      { en: "I'll send you a summary after the call.", vi: 'Mình sẽ gửi bạn tóm tắt sau cuộc gọi.', kw: ['a summary'] }
    ],
    dialog: [
      { who: 'A', en: 'Hi, can you hear me?', vi: 'Chào, bạn nghe được không?' },
      { who: 'B', en: 'Yes, I can hear you. Can you see my screen?', vi: 'Có, mình nghe được. Bạn thấy màn hình của mình không?' },
      { who: 'A', en: "Yes, it's the Level 2 plan, right?", vi: 'Có, đó là mặt bằng tầng 2 phải không?' },
      { who: 'B', en: "That's right. I want to go through the new openings.", vi: 'Đúng rồi. Mình muốn xem lần lượt các lỗ mở mới.' }
    ]
  },
  {
    id: 'small',
    title: 'Chuyện phiếm với đồng nghiệp',
    en: 'Small talk',
    aName: 'Đồng nghiệp',
    phrases: [
      { en: "Morning! How's it going?", vi: 'Chào buổi sáng! Dạo này thế nào?', kw: ["How's it going?"] },
      { en: 'How was your weekend?', vi: 'Cuối tuần của bạn thế nào?', kw: ['How was'] },
      { en: 'Not much, I just relaxed at home.', vi: 'Không có gì nhiều, mình chỉ nghỉ ngơi ở nhà.', kw: ['Not much'] },
      { en: 'Do you want to grab a coffee?', vi: 'Đi uống cà phê không?', kw: ['grab a coffee'] },
      { en: 'Any plans for the long weekend?', vi: 'Kỳ nghỉ dài cuối tuần có kế hoạch gì không?', kw: ['Any plans for'] },
      { en: 'Have a good one. See you tomorrow!', vi: 'Chúc một ngày tốt lành. Mai gặp nhé!', kw: ['Have a good one'] }
    ],
    dialog: [
      { who: 'A', en: 'Morning! How was your weekend?', vi: 'Chào buổi sáng! Cuối tuần thế nào?' },
      { who: 'B', en: 'Pretty good, thanks. I went to the beach. How about you?', vi: 'Khá vui, cảm ơn. Mình đi biển. Còn bạn?' },
      { who: 'A', en: 'Nice! I just stayed home and watched the footy.', vi: 'Hay đó! Mình ở nhà xem bóng bầu dục.' },
      { who: 'B', en: 'Sounds relaxing. Do you want to grab a coffee later?', vi: 'Nghe thư giãn ghê. Lát nữa đi uống cà phê không?' },
      { who: 'A', en: "Sure, I'm keen. Around ten?", vi: 'Được chứ, mình muốn đi. Khoảng mười giờ nhé?' }
    ]
  },
  {
    id: 'request',
    title: 'Xin nghỉ, xin hỗ trợ',
    en: 'Requests',
    aName: 'Sếp',
    phrases: [
      { en: "Would it be okay if I took Friday off?", vi: 'Em xin nghỉ thứ Sáu được không ạ?', kw: ['Would it be okay if', 'took … off'] },
      { en: "I'd like to apply for annual leave from the 10th to the 14th.", vi: 'Em muốn xin nghỉ phép năm từ ngày 10 đến ngày 14.', kw: ['apply for annual leave'] },
      { en: "I'm not feeling well. I'll take sick leave today.", vi: 'Em không khỏe. Hôm nay em xin nghỉ ốm.', kw: ['not feeling well', 'sick leave'] },
      { en: 'Could you help me with the Dynamo script when you have time?', vi: 'Khi nào rảnh anh/chị giúp em phần script Dynamo được không?', kw: ['Could you help me with'] },
      { en: "I'm not sure I understand. Could you explain it again?", vi: 'Em chưa hiểu lắm. Anh/chị giải thích lại được không?', kw: ["I'm not sure I understand"] },
      { en: 'My workload is quite heavy. Which task should I prioritise?', vi: 'Việc của em khá nhiều. Em nên ưu tiên việc nào ạ?', kw: ['workload', 'prioritise'] }
    ],
    dialog: [
      { who: 'B', en: 'Hi, do you have a moment?', vi: 'Chào anh, anh có chút thời gian không ạ?' },
      { who: 'A', en: 'Of course. What can I do for you?', vi: 'Tất nhiên. Anh giúp gì được em?' },
      { who: 'B', en: "I'd like to take annual leave next Friday, if that's okay.", vi: 'Em muốn xin nghỉ phép thứ Sáu tuần sau, nếu được ạ.' },
      { who: 'A', en: 'That should be fine. Is the model handover sorted?', vi: 'Chắc là được. Phần bàn giao mô hình xong chưa?' },
      { who: 'B', en: "Yes, I'll hand it over to Linh on Thursday.", vi: 'Dạ rồi, em sẽ bàn giao cho Linh vào thứ Năm.' },
      { who: 'A', en: 'Great, just put it in the system.', vi: 'Tốt, em cứ đăng ký trên hệ thống nhé.' }
    ]
  }
];
