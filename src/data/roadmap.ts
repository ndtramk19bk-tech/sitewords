import type { Phase, Step, StepKind, Unit } from './types';
import { SCENARIOS } from './phrases';
import { WORK_SCENARIOS } from './phrases-work';
import { SOUNDS } from './sounds';
import { SCRIPTS } from './scripts';
import { EMAILS } from './emails';
import { PASSAGES, REC_TOPICS } from './shadow';
import { deckById } from './index';

export const ALL_SCENARIOS = SCENARIOS.concat(WORK_SCENARIOS);

const v = (ref: string): Step => ({ kind: 'vocab', ref });
const snd = (ref: string): Step => ({ kind: 'sound', ref });
const sc = (ref: string): Step => ({ kind: 'script', ref });
const sh = (ref: string): Step => ({ kind: 'shadow', ref });
const ph = (ref: string): Step => ({ kind: 'phrases', ref });
const dl = (ref: string): Step => ({ kind: 'dialog', ref });
const em = (ref: string): Step => ({ kind: 'email', ref });
const rec = (ref: string): Step => ({ kind: 'record', ref });

// Lộ trình 6 tháng. Mỗi bài khoảng 1 tuần (Giai đoạn 1) hoặc 1–2 tuần (Giai đoạn 2, 3), không bắt buộc theo lịch.
export const PHASES: Phase[] = [
  {
    id: 'p1',
    title: 'Nền tảng & phản xạ',
    months: 'Tháng 1–2',
    goal: 'Nói tự tin về công việc trong 2 phút mà không cần dừng lại nghĩ.',
    units: [
      {
        id: 'u1',
        title: 'Giới thiệu bản thân',
        when: 'Tuần 1',
        goal: 'Ghi âm bài nói đầu tiên, tập âm cuối /s/ /z/, thuộc bài giới thiệu.',
        tip: 'Bài ghi âm đầu tiên là mốc để so sánh sau này. Cứ nói tự nhiên, không cần hay.',
        steps: [rec('baseline'), snd('final-sz'), v('concrete'), sc('intro-me')]
      },
      {
        id: 'u2',
        title: 'Vai trò ở Aurecon',
        when: 'Tuần 2',
        goal: 'Đọc đúng đuôi -ed, kể được bạn làm gì và làm với ai.',
        steps: [snd('final-td'), v('steel'), sh('sh-bim'), sc('role')]
      },
      {
        id: 'u3',
        title: 'Quy trình làm việc',
        when: 'Tuần 3',
        goal: 'Kể các bước công việc theo thứ tự, phát âm âm "th".',
        steps: [snd('th'), v('draw'), sh('sh-workflow'), sc('workflow')]
      },
      {
        id: 'u4',
        title: 'Tool bạn đã làm',
        when: 'Tuần 4',
        goal: 'Giới thiệu TramTools trong 1 phút. Ghi âm tháng đầu tiên.',
        steps: [snd('vowels'), v('bim'), sh('sh-automation'), sc('tool'), rec('monthly')]
      },
      {
        id: 'u5',
        title: 'Khó khăn đã giải quyết',
        when: 'Tuần 5',
        goal: 'Kể một câu chuyện có đầu có cuối: vấn đề, cách làm, kết quả.',
        steps: [snd('sh-ch'), v('site'), sh('sh-clash'), sc('problem')]
      },
      {
        id: 'u6',
        title: 'Trọng âm & nối âm',
        when: 'Tuần 6',
        goal: 'Nói các từ dài đúng trọng âm, nối âm cho câu nghe tự nhiên.',
        steps: [snd('stress'), snd('linking'), v('found'), sh('sh-site')]
      },
      {
        id: 'u7',
        title: 'Tổng kết Giai đoạn 1',
        when: 'Tuần 7–8',
        goal: 'Ôn 5 bài nói, tập gọi điện và RFI, ghi âm để so với bài đầu tiên.',
        tip: 'Nghe lại bài ghi âm đầu tiên trong mục Ghi âm. Bạn sẽ thấy mình khác thế nào.',
        steps: [v('loads'), ph('call'), ph('rfi'), rec('p1-end')]
      }
    ]
  },
  {
    id: 'p2',
    title: 'Giao tiếp công việc',
    months: 'Tháng 3–4',
    goal: 'Họp, trình bày tool, viết email và nói chuyện phiếm với đồng nghiệp.',
    units: [
      {
        id: 'u8',
        title: 'Họp: báo cáo tiến độ',
        when: 'Tuần 1',
        goal: 'Báo cáo xong gì, đang làm gì, vướng gì trong 1 phút.',
        steps: [v('meet'), ph('progress'), dl('progress'), dl('coord')]
      },
      {
        id: 'u9',
        title: 'Họp: hỏi lại & phản biện',
        when: 'Tuần 2',
        goal: 'Hỏi lại khi chưa hiểu, không đồng ý một cách lịch sự.',
        tip: 'Hỏi lại không phải là yếu kém. Người bản xứ cũng hỏi lại suốt.',
        steps: [ph('clarify'), dl('clarify'), ph('disagree'), dl('disagree'), rec('monthly')]
      },
      {
        id: 'u10',
        title: 'Trình bày tool',
        when: 'Tuần 3–4',
        goal: 'Trình bày một tool 3 phút: Problem → Solution → Demo → Result.',
        tip: 'Mỗi tuần ghi âm một lần vào Chủ nhật, nghe lại và ghi ra 3 lỗi cần sửa.',
        steps: [sc('demo-snap'), ph('present'), dl('present'), rec('weekly')]
      },
      {
        id: 'u11',
        title: 'Email & chat',
        when: 'Tuần 5–6',
        goal: 'Viết 5 kiểu email hay gặp, rồi nhờ Claude sửa.',
        steps: [v('email'), em('report'), em('extension'), em('issue'), em('followup'), em('decline')]
      },
      {
        id: 'u12',
        title: 'Small talk',
        when: 'Tuần 7–8',
        goal: 'Nói chuyện về cuối tuần, du lịch, thời tiết, văn hoá Việt Nam.',
        steps: [v('social'), ph('small'), ph('culture'), dl('culture'), rec('p2-end')]
      }
    ]
  },
  {
    id: 'p3',
    title: 'Dẫn dắt & thuyết phục',
    months: 'Tháng 5–6',
    goal: 'Dẫn dắt cuộc họp, đàm phán, thuyết phục và thuyết trình 10 phút.',
    units: [
      {
        id: 'u13',
        title: 'Dẫn dắt cuộc họp',
        when: 'Tuần 1–2',
        goal: 'Mở đầu, chuyển mục, giữ giờ và tóm tắt đầu việc.',
        steps: [v('boss'), ph('lead'), dl('lead'), rec('monthly')]
      },
      {
        id: 'u14',
        title: 'Đàm phán với PM',
        when: 'Tuần 3',
        goal: 'Thương lượng deadline, phạm vi và nhân lực mà vẫn giữ quan hệ tốt.',
        steps: [ph('negotiate'), dl('negotiate'), ph('request')]
      },
      {
        id: 'u15',
        title: 'Thuyết phục bằng ROI',
        when: 'Tuần 4',
        goal: 'Đề xuất ý tưởng với số liệu: tốn bao nhiêu, tiết kiệm bao nhiêu.',
        steps: [ph('persuade'), dl('persuade'), sc('pitch')]
      },
      {
        id: 'u16',
        title: 'Trả lời kiểu STAR',
        when: 'Tuần 5',
        goal: 'Kể thành tích theo Situation, Task, Action, Result.',
        steps: [sc('star-1'), sc('star-2'), ph('review'), dl('review')]
      },
      {
        id: 'u17',
        title: 'Lunch & Learn cuối khoá',
        when: 'Tuần 6–8',
        goal: 'Thuyết trình 10 phút về TramTools cho team.',
        tip: 'Học từng phần trong vài ngày, rồi ghi âm cả bài. Nghe lại bài ghi âm đầu tiên để thấy chặng đường 6 tháng.',
        steps: [sc('lunch'), dl('present'), rec('final'), rec('monthly')]
      }
    ]
  }
];

export const UNITS: Unit[] = PHASES.flatMap((p) => p.units);
export const unitById = (id: string) => UNITS.find((u) => u.id === id);
export const phaseOf = (u: Unit) => PHASES.find((p) => p.units.includes(u))!;

export const KIND_LABEL: Record<StepKind, string> = {
  vocab: 'Từ vựng',
  sound: 'Phát âm',
  script: 'Bài nói',
  shadow: 'Shadowing',
  phrases: 'Mẫu câu',
  dialog: 'Đóng vai',
  email: 'Email',
  record: 'Ghi âm'
};
export const KIND_ICON: Record<StepKind, string> = {
  vocab: 'cards',
  sound: 'spk',
  script: 'book',
  shadow: 'redo',
  phrases: 'chat',
  dialog: 'chat',
  email: 'edit',
  record: 'mic'
};

/** Human title of a step's content. */
export function stepTitle(st: Step): string {
  switch (st.kind) {
    case 'vocab':
      return deckById(st.ref)?.title || st.ref;
    case 'sound':
      return SOUNDS.find((x) => x.id === st.ref)?.title || st.ref;
    case 'script':
      return SCRIPTS.find((x) => x.id === st.ref)?.title || st.ref;
    case 'shadow':
      return PASSAGES.find((x) => x.id === st.ref)?.title || st.ref;
    case 'phrases':
    case 'dialog':
      return ALL_SCENARIOS.find((x) => x.id === st.ref)?.title || st.ref;
    case 'email':
      return EMAILS.find((x) => x.id === st.ref)?.title || st.ref;
    case 'record':
      return REC_TOPICS.find((x) => x.id === st.ref)?.title || st.ref;
  }
}

/** Route that opens a step. */
export function stepPath(st: Step): string {
  switch (st.kind) {
    case 'vocab':
      return `deck/${st.ref}`;
    case 'sound':
      return `sound/${st.ref}`;
    case 'script':
      return `script/${st.ref}`;
    case 'shadow':
      return `shadow/${st.ref}`;
    case 'phrases':
      return `speak/${st.ref}`;
    case 'dialog':
      return `speak/${st.ref}/rp`;
    case 'email':
      return `email/${st.ref}`;
    case 'record':
      return `record/${st.ref}`;
  }
}
