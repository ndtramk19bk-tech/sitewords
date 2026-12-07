import type { Script } from './types';

// Bài nói để học thuộc. Số liệu, tên dự án và chức năng tool là ví dụ: sửa cho đúng trong app (nút "Sửa").
export const SCRIPTS: Script[] = [
  {
    id: 'intro-me',
    title: 'Giới thiệu bản thân',
    en: 'About me',
    about: 'Bài 1 trong 5 bài học thuộc. Dùng khi gặp người mới, đầu buổi họp với team nước ngoài.',
    text: `Hi everyone, I'm Tram. I work as a BIM specialist in the structural team at Aurecon.

I mainly work on structural models in Revit, from early design all the way to construction documentation.

Outside of modelling, I'm really interested in automation. I build small tools with Dynamo and the Revit API to make our work faster.

Right now I'm also working hard on my English, so please bear with me if I ask you to repeat something.

I'm always happy to help with Revit, coordination or automation, so feel free to reach out.`
  },
  {
    id: 'role',
    title: 'Vai trò của bạn ở Aurecon',
    en: 'My role',
    about: 'Giải thích ngắn gọn bạn làm gì và làm việc với ai.',
    text: `My role is to turn the engineers' design into a coordinated 3D model and a clear set of drawings.

I work closely with the structural engineers. They give me sketches, markups and calculations, and I update the model.

I also coordinate with the architects and the services consultants. We share models every week and check for clashes.

Before each issue, I check the model, the sheets and the revisions, so the drawings are ready for the client.

So, in short, I'm the link between the design and the documentation.`
  },
  {
    id: 'workflow',
    title: 'Quy trình làm việc',
    en: 'Our workflow',
    about: 'Kể các bước theo thứ tự, dùng First, Next, Then, After that, Finally.',
    text: `Let me walk you through our typical workflow.

First, we set up the project: shared coordinates, grids, levels and worksets.

Next, we model the main structure, the columns, walls, slabs and beams, based on the engineer's design.

Then we link the architectural and services models and run clash detection every week.

After that, we resolve the clashes in the coordination meeting and update the model.

Finally, we produce the general arrangement plans, sections and details, and issue them for construction.`
  },
  {
    id: 'tool',
    title: 'Một tool bạn đã làm: TramTools',
    en: 'A tool I built',
    about: 'Kể về TramTools: vì sao làm, nó làm gì, hiệu quả ra sao. Sửa chức năng và số liệu cho đúng.',
    text: `I'd like to tell you about TramTools, a set of Revit add-ins that I built for our team.

The idea came from repetitive tasks. We were spending hours fixing framing and updating coordinates by hand.

So I started writing small tools with the Revit API. For example, Snap Framing snaps beams to the right position, and Coordinate Updater updates coordinates across the model.

Now the team can finish these tasks in minutes instead of hours.

I'm still improving the tools, and I'd love to hear your feedback.`
  },
  {
    id: 'problem',
    title: 'Một khó khăn đã giải quyết',
    en: 'A problem I solved',
    about: 'Kể theo trình tự: vấn đề, bạn đã làm gì, kết quả, bài học. Thay bằng câu chuyện thật của bạn.',
    text: `I'd like to share a problem I solved on a recent project.

We had more than two hundred clashes between the beams and the ductwork, and the deadline was very close.

First, I grouped the clashes by level and by type, so we could see which ones really mattered.

Then I met with the mechanical engineer, and we agreed on a few simple rules for penetrations.

I also wrote a small Dynamo script to place the openings automatically.

In the end, we cleared most of the clashes in one week and issued the drawings on time.

What I learned is that good communication is just as important as good tools.`
  },
  {
    id: 'demo-snap',
    title: 'Trình bày tool: Snap Framing (3 phút)',
    en: 'Tool demo',
    about: 'Cấu trúc Problem → Solution → Demo → Result. Mỗi tuần quay lại một lần và nghe lại để sửa lỗi.',
    text: `Problem. When we model steel framing, beams often don't connect cleanly to the columns. Fixing them one by one takes a lot of time, and it's easy to miss some.

Solution. So I built Snap Framing, a Revit add-in that finds these beams and snaps them to the correct position.

Demo. Let me show you. Here's a typical floor with about fifty beams. I select the floor, click Snap Framing, and choose the tolerance. As you can see, the tool highlights the beams it changed, so I can check them quickly.

Result. On our last project, this saved about three hours per level, and we had fewer errors in the drawings.

Thanks for watching. I'm happy to take any questions.`
  },
  {
    id: 'pitch',
    title: 'Đề xuất automation cho cả team',
    en: 'Making the case',
    about: 'Thuyết phục bằng ROI: hiện tại tốn bao nhiêu, tiết kiệm bao nhiêu, chi phí, cách thử. Thay số liệu thật.',
    text: `I'd like to propose that we roll out our automation tools to the whole structural team.

At the moment, each modeller spends about five hours a week on repetitive tasks.

With the tools, we can cut that to about one hour. For a team of ten, that's forty hours a week, which is more than one full-time person.

The cost is small: a one-hour training session, and about two hours a month for me to maintain the tools.

I suggest we start with a two-week trial on one project, measure the time saved, and then decide.

What do you think? I'm happy to prepare the training.`
  },
  {
    id: 'star-1',
    title: 'STAR: làm việc dưới áp lực',
    en: 'STAR answer',
    about: 'Situation, Task, Action, Result. Dùng cho đánh giá hiệu suất hoặc phỏng vấn. Thay bằng dự án thật.',
    text: `Situation. On a recent project, the architect changed the layout two weeks before a major issue.

Task. I was responsible for updating the structural model and the drawings in time.

Action. I listed every affected element, agreed on priorities with the lead engineer, and used a Dynamo script to update the levels and openings in bulk. I also gave the team a short update every day.

Result. We issued all the drawings on the original date, with no major comments from the client.`
  },
  {
    id: 'star-2',
    title: 'STAR: chủ động cải tiến',
    en: 'STAR answer',
    about: 'Câu chuyện về TramTools theo mô hình STAR.',
    text: `Situation. Our team was spending a lot of time on repetitive modelling tasks.

Task. I wanted to find a way to reduce that time without affecting quality.

Action. In my own time, I learned the Revit API and built a set of tools called TramTools. I tested them on a live project and collected feedback from my colleagues.

Result. The tools now save the team several hours every week, and other teams have asked to use them too.`
  },
  {
    id: 'lunch',
    title: 'Lunch & Learn 10 phút về TramTools',
    en: 'Final presentation',
    about: 'Dự án cuối: thuyết trình 10 phút cho team. Học từng phần, rồi ghi âm cả bài.',
    text: `Opening. Hi everyone, thanks for joining today's lunch and learn. In the next ten minutes, I'll show you how TramTools can save you time in Revit.

Why it matters. Think about the last time you fixed beam connections or updated coordinates by hand. It's slow, it's boring, and it's easy to get wrong.

What TramTools does. TramTools is a set of Revit add-ins. Today I'll focus on two of them: Snap Framing and Coordinate Updater.

Live demo. Let's start with Snap Framing. I'll open a typical level, run the tool, and you'll see the result in a few seconds. Next, Coordinate Updater. I'll change the survey point and update every linked model in one click.

Results so far. On our recent projects, the tools have saved hours every week and reduced errors in the drawings.

How to get started. The installer is on the shared drive, and I've written a short guide in English.

Closing. That's all from me. Thanks for listening. Are there any questions?`
  }
];
