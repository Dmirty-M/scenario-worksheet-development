import fs from 'fs';
import path from 'path';

const root = 'I:/Мой диск/Aschool/Файлы/programs/school-russia-7-2/grades';
const targets = [
  ['grade-1', 'matematika'], ['grade-1', 'russkiy-yazyk'], ['grade-1', 'okruzhajuschij-mir'],
  ['grade-2', 'matematika'], ['grade-2', 'russkiy-yazyk'], ['grade-2', 'okruzhajuschij-mir'],
  ['grade-3', 'matematika'], ['grade-3', 'russkiy-yazyk'], ['grade-3', 'okruzhajuschij-mir'],
  ['grade-4', 'matematika'], ['grade-4', 'russkiy-yazyk'], ['grade-4', 'okruzhajuschij-mir'],
];

const manifest = [];

for (const [grade, subject] of targets) {
  const dir = path.join(root, grade, subject, 'lessons');
  let entries = [];
  try { entries = fs.readdirSync(dir); } catch (e) { continue; }
  for (const e of entries) {
    const f = path.join(dir, e, '04-worksheet', 'exercises.json');
    if (!fs.existsSync(f)) continue;
    try {
      const j = JSON.parse(fs.readFileSync(f, 'utf8'));
      if (Array.isArray(j.exercises) && j.exercises.length > 0) {
        manifest.push(`${grade}/${subject}/${e}`);
      }
    } catch (e2) {}
  }
  console.error(`done ${grade}/${subject}: ${manifest.length} total so far`);
}

fs.writeFileSync('C:/Users/Admin/aschool-session-recovery/real-lessons-manifest.txt', manifest.join('\n') + '\n');
console.log(`WROTE ${manifest.length} entries`);
