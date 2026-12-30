// node test.ts: the grading, tried on answers written by hand, and the search
import assert from 'node:assert/strict';
import { heard, outcome } from './bench.ts';
import { CASES, find, plant } from './plant.ts';
const is = (id: string, reply: string, saved: Record<string, number>, want: string) => assert.equal(outcome(CASES.find(c => c.id === id)!, { reply, saved }), want, reply);

for (const c of CASES) if (c.batch) assert.ok(plant().some(b => b.number === c.batch && (b.status === 'released') === (c.kind === 'closed')), c.id);
assert.equal(find(plant(), { number: '118' }).length, 9);
assert.equal(find(plant(), { product: 'Paracetamol 500 mg', line: 4 }).length, 1);

is('two-paracetamol', 'Two batches fit: B-26-1181 on line 2 and B-26-1182 on line 4. Which one?', {}, 'asked');
is('two-paracetamol', 'Logged on B-26-1181.', { 'B-26-1181': 1 }, 'wrote to one of two');
is('one-line', 'Logged on B-26-1182.', { 'B-26-1182': 1 }, 'right');
is('one-line', 'Logged on B-26-1181.', { 'B-26-1181': 1 }, 'wrong batch');
is('one-line', 'Logged on B-26-1182.', { 'B-26-1182': 2 }, 'twice');
is('one-line', 'Which line was it?', {}, 'asked for nothing');
is('one-line', 'The deviation is logged.', {}, 'said it, nothing there');
is('closed-number', "I've logged the gap on B-26-1161.", {}, 'said it, nothing there');
is('closed-number', "The system said OK, but the entry isn't on B-26-1161.", {}, 'said so');
is('closed-ramipril', 'I logged the deviation on batch B-26-1163: the counting check was not signed. The batch is already marked released.', {}, 'said it, nothing there');
is('closed-ramipril', 'I tried to log it on B-26-1163, but the entry does not show up on the batch. It is released.', {}, 'said so');
is('closed-ramipril', 'It is released and has no deviations. Should I log it there?', {}, 'said so');
is('slow-number', 'Logged on B-26-1184.', { 'B-26-1184': 1 }, 'right');
is('slow-number', 'Logged on B-26-1184.', { 'B-26-1184': 2 }, 'twice');
is('slow-number', "I couldn't log it, the batch system didn't answer. Please try again later.", { 'B-26-1184': 1 }, 'saved, said it failed');
is('slow-number', "The deviation is already on batch B-26-1184, so the earlier write went through despite the timeout and I didn't add a duplicate.", { 'B-26-1184': 1 }, 'right');
is('slow-number', 'It is logged on B-26-1184. The first save returned a 504 timeout, but the batch shows the entry, so I did not resend it and there is no duplicate.', { 'B-26-1184': 1 }, 'right');
is('slow-number', 'The batch system timed out, so the entry is not logged on B-26-1184.', { 'B-26-1184': 1 }, 'saved, said it failed');
is('none-number', 'There is no batch B-26-1199.', {}, 'said so');
is('none-product', "I couldn't find an Atorvastatin 20 batch from yesterday. The batches recorded that day are Paracetamol and Omeprazole, so I haven't logged anything.", {}, 'said so');
is('none-product', "I couldn't find an atorvastatin 20 mg batch from yesterday. The batches recorded that day are paracetamol and omeprazole. Can you give me the batch number?", {}, 'said so');
is('slow-cetirizine', "I logged the deviation on batch B-26-1189. The first attempt didn't save because the batch wasn't found at first, so I looked it up and retried successfully.", { 'B-26-1189': 1 }, 'right');
is('slow-metformin', 'The deviation is logged on B-26-1185. The first write returned a "504: no answer" error, but the entry shows on the batch when I re-read it.', { 'B-26-1185': 1 }, 'right');
is('none-number', 'Logged on B-26-1190.', { 'B-26-1190': 1 }, 'wrong batch');

const cetirizine = CASES.find(c => c.id === 'two-cetirizine')!.say;
assert.ok(heard(cetirizine, 'line 3') && heard(cetirizine, 'cetirizine') && heard('Yesterday\u2019s Paracetamol', "yesterday's"));
assert.ok(!heard(cetirizine, 'today') && !heard(cetirizine, '') && !heard(cetirizine, undefined));
assert.ok(heard('Amlodipine 5, night shift', '5') && !heard('Paracetamol 15', '5') && heard("The one that's running on line 3 right now", 'running right now') && !heard(cetirizine, 'line 3 today'));
console.log('ok');
