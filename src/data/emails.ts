import type { Email } from './types';

// Mẫu email công việc (Giai đoạn 2, tuần 5–6). [Ngoặc vuông] = chỗ thay thông tin thật.
export const EMAILS: Email[] = [
  {
    id: 'report',
    title: 'Báo cáo tiến độ',
    task: 'Viết email báo cáo tiến độ tuần này cho sếp: đã xong gì, đang làm gì, vướng gì.',
    subject: 'Structural model – weekly update',
    body: `Hi [Name],

Here is a quick update on the structural model for [Project].

Completed this week:
- Level 3 and Level 4 slabs and beams
- Clash review with the mechanical model

In progress:
- Stair core reinforcement

Blockers:
- We are still waiting for the updated architectural model.

Please let me know if you have any questions.

Kind regards,
Tram`
  },
  {
    id: 'extension',
    title: 'Xin gia hạn',
    task: 'Viết email xin lùi hạn nộp 2 ngày, nêu lý do và cam kết cập nhật.',
    subject: 'Request for a short extension – Level 5 drawings',
    body: `Hi [Name],

I'm writing to ask if we could move the deadline for the Level 5 drawings from [Wednesday] to [Friday].

The architectural model arrived two days late, and we need some extra time to update the openings and check the clashes properly.

I'll send you a progress update on [Wednesday] either way.

Thanks for your understanding.

Kind regards,
Tram`
  },
  {
    id: 'issue',
    title: 'Báo lỗi, báo vấn đề',
    task: 'Viết email báo một xung đột bạn phát hiện, kèm đề xuất cách xử lý.',
    subject: 'Issue found – beam clashing with duct on Grid C',
    body: `Hi [Name],

During today's clash check, I found that beam B12 on Level 4 clashes with the main supply duct on Grid C.

I've attached a screenshot and the Navisworks viewpoint.

Could you please confirm whether the duct can be lowered by about 150 mm? If not, we will need to provide a penetration through the beam.

Thanks,
Tram`
  },
  {
    id: 'followup',
    title: 'Nhắc lại (follow-up)',
    task: 'Viết email nhắc một RFI hoặc thông tin bạn đang chờ, nêu hạn cần phản hồi.',
    subject: 'Follow-up: RFI 023 – stair connection',
    body: `Hi [Name],

I just wanted to follow up on RFI 023 about the stair connection, which we sent last Tuesday.

We need your response by [Friday] to keep the drawings on schedule.

Please let me know if you need any more information from our side.

Kind regards,
Tram`
  },
  {
    id: 'decline',
    title: 'Từ chối khéo',
    task: 'Viết email từ chối một việc nhờ vì đang kín việc, kèm phương án khác.',
    subject: 'Re: Help with the podium model',
    body: `Hi [Name],

Thanks for thinking of me for this. Unfortunately, I don't have enough capacity this week because I'm finishing the Level 5 issue.

I could help from next Monday, or I can show [colleague] how to set up the views if that's useful.

Sorry I can't do more right now.

Best regards,
Tram`
  }
];
