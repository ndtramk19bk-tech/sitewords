import type { Row } from './types';

// Từ vựng văn phòng: họp, email, làm việc với sếp, nói chuyện với đồng nghiệp.

export const meet: Row[] = [
  ['agenda', '/əˈdʒendə/', 'n.', 'chương trình họp', 'Can you send the agenda before the meeting?', 'Bạn gửi chương trình họp trước buổi họp được không?'],
  ['minutes', '/ˈmɪnɪts/', 'n.', 'biên bản họp', 'Who is taking the minutes today?', 'Hôm nay ai ghi biên bản họp?'],
  ['action item', '/ˈækʃn ˈaɪtəm/', 'n.', 'đầu việc cần làm', 'I will take that as an action item.', 'Em sẽ ghi nhận đó là một đầu việc cần làm.'],
  ['follow up', '/ˈfɒləʊ ʌp/', 'phr.v.', 'liên hệ lại, theo dõi tiếp', 'I will follow up with the architect this afternoon.', 'Chiều nay em sẽ liên hệ lại với bên kiến trúc.'],
  ['catch-up', '/ˈkætʃ ʌp/', 'n.', 'buổi trao đổi nhanh', 'Let’s have a quick catch-up tomorrow.', 'Mai mình trao đổi nhanh một chút nhé.'],
  ['on the same page', '/ɒn ðə seɪm peɪdʒ/', 'idiom', 'cùng thống nhất, hiểu ý nhau', 'I just want to make sure we are on the same page.', 'Em chỉ muốn chắc rằng mọi người đã thống nhất.'],
  ['touch base', '/tʌtʃ beɪs/', 'idiom', 'trao đổi nhanh, liên lạc', 'Let’s touch base on Friday.', 'Thứ Sáu mình trao đổi lại nhé.'],
  ['take it offline', '/teɪk ɪt ˌɒfˈlaɪn/', 'idiom', 'bàn riêng sau', 'Let’s take it offline after the meeting.', 'Mình bàn riêng chuyện này sau buổi họp nhé.'],
  ['heads-up', '/ˈhedz ʌp/', 'n.', 'thông báo trước', 'Just a heads-up, the deadline has moved.', 'Báo trước là hạn chót đã thay đổi.'],
  ['update', '/ˈʌpdeɪt/', 'n.', 'thông tin cập nhật', 'Can you give us a quick update on the model?', 'Bạn cập nhật nhanh tình hình mô hình được không?'],
  ['deadline', '/ˈdedlaɪn/', 'n.', 'hạn chót', 'The deadline for the IFC issue is next Friday.', 'Hạn chót phát hành IFC là thứ Sáu tuần sau.'],
  ['milestone', '/ˈmaɪlstəʊn/', 'n.', 'mốc quan trọng', 'The next milestone is the 50% design review.', 'Mốc tiếp theo là đợt duyệt thiết kế 50%.'],
  ['clarify', '/ˈklærəfaɪ/', 'v.', 'làm rõ', 'Could you clarify what you mean by that?', 'Anh/chị làm rõ ý đó giúp em được không?'],
  ['raise', '/reɪz/', 'v.', 'nêu ra (vấn đề)', 'I’d like to raise an issue about the core walls.', 'Em muốn nêu một vấn đề về tường lõi.'],
  ['go through', '/ɡəʊ θruː/', 'phr.v.', 'xem lần lượt', 'Let’s go through the comments one by one.', 'Mình xem lần lượt từng ý kiến nhé.'],
  ['stakeholder', '/ˈsteɪkhəʊldə/', 'n.', 'bên liên quan', 'All the stakeholders need to agree on the change.', 'Tất cả các bên liên quan cần đồng ý với thay đổi.'],
  ['wrap up', '/ræp ʌp/', 'phr.v.', 'kết thúc (buổi họp)', 'Let’s wrap up here. Thanks, everyone.', 'Mình kết thúc ở đây nhé. Cảm ơn mọi người.'],
  ['share my screen', '/ʃeə maɪ skriːn/', 'phr.', 'chia sẻ màn hình', 'Let me share my screen and show you the model.', 'Để em chia sẻ màn hình cho mọi người xem mô hình.'],
  ['on mute', '/ɒn mjuːt/', 'phr.', 'đang tắt mic', 'Sorry, I think you are on mute.', 'Xin lỗi, hình như bạn đang tắt mic.'],
  ['next steps', '/nekst steps/', 'n.', 'các bước tiếp theo', 'Let’s agree on the next steps.', 'Mình thống nhất các bước tiếp theo nhé.']
];

export const email: Row[] = [
  ['as per', '/æz pɜː/', 'phr.', 'theo như', 'As per our discussion, I have updated the drawings.', 'Theo như đã trao đổi, em đã cập nhật bản vẽ.'],
  ['please find attached', '/pliːz faɪnd əˈtætʃt/', 'phr.', 'vui lòng xem tệp đính kèm', 'Please find attached the latest markups.', 'Vui lòng xem bản ghi chú sửa mới nhất đính kèm.'],
  ['kindly', '/ˈkaɪndli/', 'adv.', 'vui lòng (lịch sự)', 'Kindly review and let me know your comments.', 'Vui lòng xem xét và cho em biết ý kiến.'],
  ['loop in', '/luːp ɪn/', 'phr.v.', 'thêm ai vào cuộc trao đổi', 'I will loop in Sarah from the services team.', 'Em sẽ thêm chị Sarah bên bộ môn cơ điện vào.'],
  ['circle back', '/ˈsɜːkl bæk/', 'phr.v.', 'quay lại trao đổi sau', 'Let me check and circle back to you.', 'Để em kiểm tra rồi báo lại anh/chị.'],
  ['ASAP', '/ˌeɪ es eɪ ˈpiː/', 'adv.', 'sớm nhất có thể', 'Could you send it ASAP?', 'Bạn gửi sớm nhất có thể được không?'],
  ['FYI', '/ˌef waɪ ˈaɪ/', 'phr.', 'để bạn biết', 'FYI, the client meeting has moved to 3 pm.', 'Để bạn biết, cuộc họp với khách đã dời sang 3 giờ chiều.'],
  ['reply all', '/rɪˈplaɪ ɔːl/', 'v.', 'trả lời tất cả', 'Please reply all so everyone sees the answer.', 'Vui lòng trả lời tất cả để mọi người cùng thấy.'],
  ['CC', '/ˌsiː ˈsiː/', 'v.', 'đồng gửi (CC)', 'Please CC me on that email.', 'Vui lòng CC em trong email đó.'],
  ['look forward to', '/lʊk ˈfɔːwəd tə/', 'phr.', 'mong đợi', 'I look forward to hearing from you.', 'Em mong nhận được phản hồi của anh/chị.'],
  ['apologies for the delay', '/əˈpɒlədʒiz fə ðə dɪˈleɪ/', 'phr.', 'xin lỗi vì phản hồi chậm', 'Apologies for the delay in getting back to you.', 'Xin lỗi vì em phản hồi chậm.'],
  ['let me know', '/let mi nəʊ/', 'phr.', 'cho tôi biết', 'Let me know if you have any questions.', 'Có câu hỏi gì thì cho em biết nhé.'],
  ['quick question', '/kwɪk ˈkwestʃən/', 'phr.', 'hỏi nhanh', 'Quick question: which revision should I use?', 'Hỏi nhanh: em nên dùng phiên bản nào ạ?'],
  ['reminder', '/rɪˈmaɪndə/', 'n.', 'lời nhắc', 'Just a friendly reminder that timesheets are due today.', 'Nhắc nhẹ là hôm nay hạn nộp bảng chấm công.'],
  ['out of office', '/aʊt əv ˈɒfɪs/', 'phr.', 'vắng mặt (trả lời tự động)', 'I will be out of office on Friday.', 'Thứ Sáu em sẽ vắng mặt.'],
  ['attachment', '/əˈtætʃmənt/', 'n.', 'tệp đính kèm', 'The attachment is too large, so I will share a link.', 'Tệp đính kèm quá lớn nên em sẽ gửi đường dẫn.'],
  ['confirm', '/kənˈfɜːm/', 'v.', 'xác nhận', 'Can you confirm the beam size?', 'Bạn xác nhận kích thước dầm giúp được không?'],
  ['available', '/əˈveɪləbl/', 'adj.', 'rảnh, sẵn sàng', 'Are you available for a call this afternoon?', 'Chiều nay bạn có rảnh để gọi không?'],
  ['ping', '/pɪŋ/', 'v.', 'nhắn nhanh', 'Ping me on Teams when you are free.', 'Khi nào rảnh thì nhắn em trên Teams nhé.'],
  ['kind regards', '/kaɪnd rɪˈɡɑːdz/', 'phr.', 'trân trọng (cuối email)', 'End the email with kind regards and your name.', 'Kết thúc email bằng “trân trọng” và tên của bạn.']
];

export const boss: Row[] = [
  ['priority', '/praɪˈɒrəti/', 'n.', 'việc ưu tiên', 'What should be my top priority this week?', 'Tuần này em nên ưu tiên việc gì nhất ạ?'],
  ['workload', '/ˈwɜːkləʊd/', 'n.', 'khối lượng công việc', 'My workload is quite heavy at the moment.', 'Hiện tại khối lượng việc của em khá nhiều.'],
  ['feedback', '/ˈfiːdbæk/', 'n.', 'góp ý, nhận xét', 'Could you give me some feedback on my model?', 'Anh/chị góp ý giúp em về mô hình được không?'],
  ['on track', '/ɒn træk/', 'phr.', 'đúng tiến độ', 'The Level 3 model is on track for Friday.', 'Mô hình tầng 3 đang đúng tiến độ cho thứ Sáu.'],
  ['behind schedule', '/bɪˈhaɪnd ˈʃedjuːl/', 'phr.', 'chậm tiến độ', 'We are a bit behind schedule because of the late model.', 'Mình hơi chậm tiến độ vì mô hình gửi trễ.'],
  ['extension', '/ɪkˈstenʃn/', 'n.', 'gia hạn', 'Could I ask for a short extension?', 'Em xin gia hạn thêm một chút được không ạ?'],
  ['approval', '/əˈpruːvl/', 'n.', 'sự phê duyệt', 'I need your approval before I issue the drawings.', 'Em cần anh/chị duyệt trước khi phát hành bản vẽ.'],
  ['timesheet', '/ˈtaɪmʃiːt/', 'n.', 'bảng chấm công', 'Don’t forget to submit your timesheet.', 'Đừng quên nộp bảng chấm công nhé.'],
  ['project number', '/ˈprɒdʒekt ˈnʌmbə/', 'n.', 'mã số dự án', 'Which project number should I book this time to?', 'Em nên ghi giờ này vào mã dự án nào ạ?'],
  ['annual leave', '/ˈænjuəl liːv/', 'n.', 'nghỉ phép năm', 'I’d like to take annual leave next week.', 'Em muốn xin nghỉ phép năm vào tuần sau.'],
  ['sick leave', '/sɪk liːv/', 'n.', 'nghỉ ốm', 'I’m not feeling well, so I will take sick leave today.', 'Em không khỏe nên hôm nay em xin nghỉ ốm.'],
  ['work from home', '/wɜːk frəm həʊm/', 'phr.', 'làm việc tại nhà', 'Is it OK if I work from home tomorrow?', 'Mai em làm việc ở nhà được không ạ?'],
  ['one-on-one', '/ˌwʌn ɒn ˈwʌn/', 'n.', 'buổi trao đổi riêng 1-1', 'We have our one-on-one every second Monday.', 'Chúng tôi có buổi trao đổi 1-1 vào thứ Hai cách tuần.'],
  ['performance review', '/pəˈfɔːməns rɪˈvjuː/', 'n.', 'đánh giá hiệu suất', 'My performance review is next month.', 'Tháng sau em có buổi đánh giá hiệu suất.'],
  ['training', '/ˈtreɪnɪŋ/', 'n.', 'đào tạo', 'I’d like to do some Dynamo training.', 'Em muốn tham gia khóa đào tạo Dynamo.'],
  ['responsible for', '/rɪˈspɒnsəbl fə/', 'phr.', 'chịu trách nhiệm về', 'I am responsible for the podium levels.', 'Em phụ trách các tầng khối đế.'],
  ['escalate', '/ˈeskəleɪt/', 'v.', 'báo lên cấp trên', 'Should I escalate this to the project manager?', 'Em có nên báo việc này lên quản lý dự án không ạ?'],
  ['double-check', '/ˌdʌbl ˈtʃek/', 'v.', 'kiểm tra lại', 'Let me double-check the levels before I send it.', 'Để em kiểm tra lại cao độ trước khi gửi.'],
  ['capacity', '/kəˈpæsəti/', 'n.', 'khả năng nhận thêm việc', 'I have some capacity next week if you need help.', 'Tuần sau em còn trống thời gian nếu anh/chị cần hỗ trợ.'],
  ['hours', '/ˈaʊəz/', 'n.', 'số giờ (ngân sách giờ)', 'How many hours do we have for this task?', 'Việc này mình có bao nhiêu giờ ạ?']
];

export const social: Row[] = [
  ['how’s it going', '/haʊz ɪt ˈɡəʊɪŋ/', 'phr.', 'dạo này thế nào', 'Hey Tom, how’s it going?', 'Chào Tom, dạo này thế nào?'],
  ['weekend', '/ˌwiːkˈend/', 'n.', 'cuối tuần', 'Did you do anything fun on the weekend?', 'Cuối tuần bạn có làm gì vui không?'],
  ['grab a coffee', '/ɡræb ə ˈkɒfi/', 'phr.', 'đi uống cà phê', 'Do you want to grab a coffee?', 'Đi uống cà phê không?'],
  ['lunch break', '/lʌntʃ breɪk/', 'n.', 'giờ nghỉ trưa', 'I usually go for a walk during my lunch break.', 'Mình thường đi dạo vào giờ nghỉ trưa.'],
  ['arvo', '/ˈɑːvəʊ/', 'n.', 'buổi chiều (tiếng lóng Úc)', 'See you this arvo.', 'Hẹn gặp chiều nay nhé.'],
  ['no worries', '/nəʊ ˈwʌriz/', 'phr.', 'không sao đâu', 'No worries, happy to help.', 'Không sao đâu, mình sẵn lòng giúp.'],
  ['cheers', '/tʃɪəz/', 'interj.', 'cảm ơn (thân mật)', 'Cheers for that!', 'Cảm ơn nhé!'],
  ['mate', '/meɪt/', 'n.', 'bạn (thân mật)', 'Thanks, mate.', 'Cảm ơn bạn nhé.'],
  ['long weekend', '/lɒŋ ˌwiːkˈend/', 'n.', 'kỳ nghỉ cuối tuần dài', 'Are you going away for the long weekend?', 'Kỳ nghỉ dài cuối tuần này bạn có đi đâu không?'],
  ['Friday drinks', '/ˈfraɪdeɪ drɪŋks/', 'n.', 'buổi giao lưu chiều thứ Sáu', 'Are you coming to Friday drinks?', 'Bạn có đi giao lưu chiều thứ Sáu không?'],
  ['catch you later', '/kætʃ ju ˈleɪtə/', 'phr.', 'gặp lại sau nhé', 'I’m heading off now. Catch you later!', 'Mình về đây. Gặp lại sau nhé!'],
  ['hometown', '/ˈhəʊmtaʊn/', 'n.', 'quê nhà', 'My hometown is in central Vietnam.', 'Quê mình ở miền Trung Việt Nam.'],
  ['hobby', '/ˈhɒbi/', 'n.', 'sở thích', 'Do you have any hobbies outside work?', 'Ngoài công việc bạn có sở thích gì không?'],
  ['congratulations', '/kənˌɡrætʃuˈleɪʃnz/', 'n.', 'chúc mừng', 'Congratulations on the new role!', 'Chúc mừng bạn với vị trí mới!'],
  ['farewell', '/ˌfeəˈwel/', 'n.', 'buổi chia tay', 'Sam’s farewell lunch is on Thursday.', 'Bữa trưa chia tay Sam vào thứ Năm.'],
  ['welcome aboard', '/ˈwelkəm əˈbɔːd/', 'phr.', 'chào mừng gia nhập', 'Welcome aboard! Let me show you around.', 'Chào mừng bạn! Để mình dẫn bạn đi một vòng.'],
  ['keen', '/kiːn/', 'adj.', 'rất muốn, hào hứng', 'Lunch at the new place? I’m keen!', 'Ăn trưa ở quán mới à? Mình rất muốn đi!'],
  ['sounds good', '/saʊndz ɡʊd/', 'phr.', 'nghe được đó, ổn đó', 'Sounds good, see you at twelve.', 'Ổn đó, hẹn bạn lúc mười hai giờ.'],
  ['small talk', '/ˈsmɔːl tɔːk/', 'n.', 'chuyện phiếm', 'Small talk in the kitchen is a good way to meet people.', 'Nói chuyện phiếm ở bếp là cách hay để làm quen mọi người.'],
  ['team lunch', '/tiːm lʌntʃ/', 'n.', 'bữa trưa cả nhóm', 'We have a team lunch to celebrate the project.', 'Cả nhóm ăn trưa để mừng dự án.']
];
