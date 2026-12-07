import type { Passage, RecTopic } from './types';

// Đoạn văn để shadowing: nghe một câu, nói đuổi theo ngay, rồi ghi âm và so sánh.
export const PASSAGES: Passage[] = [
  {
    id: 'sh-bim',
    title: 'What is BIM coordination?',
    vi: 'BIM coordination là gì',
    sentences: [
      'On a typical project, each discipline builds its own model.',
      'The architect models the walls, floors and ceilings.',
      'We model the structure, and the services engineers model the ducts and pipes.',
      'Once a week, we combine all the models into one federated model.',
      'Then we run clash detection to find places where elements overlap.',
      'Finding these problems in the model is much cheaper than finding them on site.'
    ]
  },
  {
    id: 'sh-workflow',
    title: 'A week in a structural BIM team',
    vi: 'Một tuần của team BIM kết cấu',
    sentences: [
      'On Monday, we receive the latest models from the other consultants.',
      'We check what has changed and update our links.',
      'In the middle of the week, we model the engineers’ markups.',
      'On Wednesday, we join the coordination meeting and go through the clashes.',
      'By Friday, we update the drawings and prepare the next issue.',
      'It’s busy, but every week the model gets a little closer to reality.'
    ]
  },
  {
    id: 'sh-automation',
    title: 'Why we automate Revit tasks',
    vi: 'Vì sao tự động hoá công việc trong Revit',
    sentences: [
      'A lot of our time goes into small, repetitive tasks.',
      'Renaming views, placing tags and checking parameters can take hours.',
      'With Dynamo or the Revit API, we can do these tasks in seconds.',
      'Automation also reduces human error, because the tool follows the same rules every time.',
      'The best tools are simple, well documented and easy to share.',
      'That way, the whole team benefits, not just the person who wrote them.'
    ]
  },
  {
    id: 'sh-clash',
    title: 'Solving a clash',
    vi: 'Xử lý một xung đột',
    sentences: [
      'Yesterday we found a clash between a transfer beam and a large duct.',
      'The beam couldn’t move, because it supports three columns above.',
      'Lowering the duct would reduce the ceiling height in the corridor.',
      'In the end, we agreed to provide a reinforced opening through the beam.',
      'The engineer checked the design, and I updated the model and the details.',
      'It took a few emails and one short call, but the problem was solved.'
    ]
  },
  {
    id: 'sh-site',
    title: 'A site visit',
    vi: 'Một buổi đi công trường',
    sentences: [
      'This morning I joined the engineer for a site visit.',
      'We checked the reinforcement before the Level 3 pour.',
      'Most of the bars were correct, but some of the cover was too small.',
      'The contractor fixed it on the spot, and we signed off the hold point.',
      'Seeing the real structure helps me understand my model much better.',
      'I always come back with ideas to make our drawings clearer.'
    ]
  }
];

// Bài ghi âm để so sánh tiến bộ (Đo tiến độ).
export const REC_TOPICS: RecTopic[] = [
  {
    id: 'baseline',
    title: 'Bài ghi âm đầu tiên',
    prompt: 'Giới thiệu bản thân và công việc của bạn trong 2 phút. Không cần chuẩn bị, cứ nói tự nhiên.',
    minutes: 2,
    points: ['Bạn là ai, làm ở đâu', 'Hằng ngày bạn làm gì', 'Bạn thích phần nào trong công việc', 'Bạn muốn cải thiện điều gì']
  },
  {
    id: 'monthly',
    title: 'Ghi âm hằng tháng',
    prompt: 'Nói lại cùng chủ đề "giới thiệu bản thân và công việc" trong 2 phút. Nghe lại bản tháng trước để so sánh độ trôi chảy, số lần ngập ngừng và vốn từ.',
    minutes: 2,
    points: ['Bạn là ai, làm ở đâu', 'Hằng ngày bạn làm gì', 'Một tool hoặc dự án gần đây', 'Mục tiêu tiếp theo']
  },
  {
    id: 'p1-end',
    title: 'Tổng kết Giai đoạn 1',
    prompt: 'Nói 2 phút về công việc của bạn mà không dừng lại nghĩ. Sau đó nghe lại bài ghi âm đầu tiên để thấy mình tiến bộ thế nào.',
    minutes: 2,
    points: ['Giới thiệu bản thân', 'Vai trò và quy trình', 'Một tool bạn đã làm', 'Một khó khăn đã giải quyết']
  },
  {
    id: 'p2-end',
    title: 'Tổng kết Giai đoạn 2',
    prompt: 'Trình bày một tool trong 3 phút theo cấu trúc Problem → Solution → Demo → Result.',
    minutes: 3,
    points: ['Problem', 'Solution', 'Demo', 'Result']
  },
  {
    id: 'final',
    title: 'Bài thuyết trình cuối',
    prompt: 'Ghi âm cả bài Lunch & Learn 10 phút về TramTools, như đang nói trước team.',
    minutes: 10,
    points: ['Mở đầu', 'Vì sao quan trọng', 'Demo', 'Kết quả', 'Hỏi đáp']
  },
  {
    id: 'weekly',
    title: 'Thuyết trình Chủ nhật',
    prompt: 'Tự chọn một chủ đề công việc và nói 3 phút. Nghe lại và ghi ra 3 lỗi cần sửa.',
    minutes: 3,
    points: ['Chọn một chủ đề', 'Nói 3 phút', 'Nghe lại', 'Ghi 3 lỗi cần sửa']
  }
];
