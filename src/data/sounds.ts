import type { Sound } from './types';

// Những âm người Việt hay gặp khó khi nói tiếng Anh, theo thứ tự trong Giai đoạn 1.
export const SOUNDS: Sound[] = [
  {
    id: 'final-sz',
    title: 'Âm cuối /s/ và /z/',
    kind: 'pairs',
    how: [
      'Người Việt hay bỏ âm cuối, nên "beams" nghe thành "beam". Luôn đọc rõ âm cuối.',
      'Đuôi -s đọc /s/ sau âm vô thanh (p, t, k, f): bolts, checks.',
      'Đọc /z/ sau âm hữu thanh (nguyên âm, b, d, g, l, m, n…): beams, plans.',
      'Đọc /ɪz/ sau s, z, sh, ch, j: changes, pages.',
      '/z/ rung cổ họng như tiếng ong; /s/ chỉ có hơi, không rung.'
    ],
    pairs: [['beam', 'beams'], ['bolt', 'bolts'], ['plan', 'plans'], ['rice', 'rise'], ['price', 'prize'], ['place', 'plays'], ['bus', 'buzz'], ['sheet', 'sheets']],
    sentences: ['The beams and columns are clashing on Level 2.', 'She checks the bolts and plates every week.', 'These changes affect three sheets.']
  },
  {
    id: 'final-td',
    title: 'Âm cuối /t/, /d/ và đuôi -ed',
    kind: 'pairs',
    how: [
      'Đuôi -ed có ba cách đọc. Đọc sai làm người nghe không biết bạn nói quá khứ.',
      '/t/ sau âm vô thanh: checked, fixed, linked.',
      '/d/ sau âm hữu thanh: designed, planned, issued.',
      '/ɪd/ sau t hoặc d: updated, added, coordinated.',
      'Âm /t/ cuối bật nhẹ hơi; /d/ ngắn và rung, không kéo thành "đờ".'
    ],
    pairs: [['check', 'checked'], ['design', 'designed'], ['update', 'updated'], ['plan', 'planned'], ['bet', 'bed'], ['height', 'hide'], ['mat', 'mad'], ['write', 'ride']],
    sentences: ['I updated the model and checked the clashes.', 'We designed the slab and issued the drawings.', 'The engineer marked up the plan and added two beams.']
  },
  {
    id: 'th',
    title: 'Âm /θ/ và /ð/ (th)',
    kind: 'pairs',
    how: [
      'Đặt đầu lưỡi nhẹ giữa hai hàm răng rồi thổi hơi ra.',
      '/θ/ không rung (think, three, thick). /ð/ có rung (this, they, other).',
      'Đừng đọc thành "t", "s" hay "d": three khác tree, think khác sink.'
    ],
    pairs: [['thick', 'tick'], ['three', 'tree'], ['think', 'sink'], ['thin', 'tin'], ['path', 'pass'], ['then', 'den'], ['they', 'day'], ['breathe', 'breeze']],
    sentences: ['The slab is three hundred millimetres thick.', 'I think the other path is better.', 'Both of them are on the third floor.']
  },
  {
    id: 'vowels',
    title: 'Nguyên âm dài và ngắn',
    kind: 'pairs',
    how: [
      '/iː/ dài, môi kéo sang hai bên như cười (steel, beam). /ɪ/ ngắn và thả lỏng (still, fill).',
      '/uː/ dài, môi tròn (pool, fool). /ʊ/ ngắn, môi hơi tròn (pull, full).',
      'Đọc sai độ dài có thể đổi nghĩa: leave (rời đi) khác live (sống).'
    ],
    pairs: [['leave', 'live'], ['feel', 'fill'], ['seat', 'sit'], ['heat', 'hit'], ['steel', 'still'], ['pool', 'pull'], ['fool', 'full'], ['Luke', 'look']],
    sentences: ['Please leave the steel beams on site.', 'We still need to fill in the schedule.', 'Could you look at the full model?']
  },
  {
    id: 'sh-ch',
    title: 'Âm /s/, /ʃ/ và /tʃ/',
    kind: 'pairs',
    how: [
      '/s/: lưỡi gần chân răng trên, hơi đi thẳng (see, sell).',
      '/ʃ/: môi hơi chu ra, lưỡi lùi vào trong, như tiếng "suỵt" (she, sheet, shop).',
      '/tʃ/: bắt đầu bằng /t/ rồi bật ra /ʃ/, giống "ch" mạnh (check, chair).'
    ],
    pairs: [['see', 'she'], ['sell', 'shell'], ['sip', 'ship'], ['sort', 'short'], ['chip', 'ship'], ['chair', 'share'], ['watch', 'wash'], ['cheap', 'sheep']],
    sentences: ['She shared the shop drawings.', 'Please check the short column schedule.', 'Which sheet should I choose?']
  },
  {
    id: 'stress',
    title: 'Trọng âm từ',
    kind: 'stress',
    how: [
      'Âm tiết mang trọng âm đọc to hơn, dài hơn và cao hơn. Các âm tiết khác đọc nhẹ, nhanh.',
      'Sai trọng âm khiến người bản xứ khó nhận ra từ, kể cả khi bạn phát âm đúng từng âm.',
      'Từ đuôi -tion, -sion: trọng âm rơi vào âm tiết ngay trước (coordiNAtion, presenTAtion).'
    ],
    stress: [
      ['coordination', ['co', 'or', 'di', 'na', 'tion'], 3],
      ['development', ['de', 'vel', 'op', 'ment'], 1],
      ['structural', ['struc', 'tur', 'al'], 0],
      ['engineer', ['en', 'gi', 'neer'], 2],
      ['architect', ['ar', 'chi', 'tect'], 0],
      ['automation', ['au', 'to', 'ma', 'tion'], 2],
      ['reinforcement', ['re', 'in', 'force', 'ment'], 2],
      ['foundation', ['foun', 'da', 'tion'], 1],
      ['deliverable', ['de', 'liv', 'er', 'a', 'ble'], 1],
      ['presentation', ['pres', 'en', 'ta', 'tion'], 2],
      ['schedule', ['sched', 'ule'], 0],
      ['component', ['com', 'po', 'nent'], 1]
    ],
    sentences: ['The coordination meeting is on Wednesday.', 'Our structural engineer approved the foundation design.', 'I am preparing a presentation about automation.']
  },
  {
    id: 'linking',
    title: 'Nối âm',
    kind: 'linking',
    how: [
      'Khi từ trước kết thúc bằng phụ âm và từ sau bắt đầu bằng nguyên âm, hai từ đọc dính vào nhau.',
      '"check it out" nghe như "che-ki-tout". Nói từng từ rời rạc làm câu nghe cứng và chậm.',
      'Nghe chậm, nói theo chậm, rồi tăng dần tốc độ.'
    ],
    phrases: [
      ['check it out', 'che-ki-tout'],
      ['send it over', 'sen-di-to-ver'],
      ['take a look at it', 'tay-ka-loo-ka-tit'],
      ['a lot of issues', 'a-lo-to-vi-shooz'],
      ['fill in the form', 'fi-lin-the-form'],
      ['work on it', 'wor-ko-nit'],
      ['pick it up', 'pi-ki-tup'],
      ['as soon as possible', 'a-soo-na-zpossible']
    ],
    sentences: ['Could you send it over when you finish?', "I'll take a look at it this afternoon.", 'We found a lot of issues in the model.']
  }
];
