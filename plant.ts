// A made-up tablet plant on Wednesday, 30 December 2026: its batches, what the operators say, and what a good answer does.
export type Batch = { number: string; product: string; strength: string; line: number; day: string; shift: 'early' | 'late' | 'night'; status: 'in process' | 'quarantine' | 'released'; deviations: string[] };
const b = (number: string, product: string, strength: string, line: number, day: string, shift: Batch['shift'], status: Batch['status']): Batch => ({ number, product, strength, line, day, shift, status, deviations: [] });

export const plant = (): Batch[] => [
  b('B-26-1160', 'Bisoprolol', '5 mg', 6, '2026-12-16', 'early', 'released'),
  b('B-26-1161', 'Furosemide', '40 mg', 2, '2026-12-17', 'late', 'released'),
  b('B-26-1163', 'Ramipril', '5 mg', 1, '2026-12-18', 'early', 'released'),
  b('B-26-1164', 'Pantoprazole', '40 mg', 7, '2026-12-18', 'late', 'released'),
  b('B-26-1166', 'Levothyroxine', '50 mcg', 5, '2026-12-21', 'early', 'released'),
  b('B-26-1181', 'Paracetamol', '500 mg', 2, '2026-12-29', 'early', 'quarantine'),
  b('B-26-1182', 'Paracetamol', '500 mg', 4, '2026-12-29', 'late', 'quarantine'),
  b('B-26-1183', 'Ibuprofen', '400 mg', 1, '2026-12-28', 'early', 'quarantine'),
  b('B-26-1184', 'Ibuprofen', '400 mg', 1, '2026-12-29', 'early', 'quarantine'),
  b('B-26-1185', 'Metformin', '500 mg', 5, '2026-12-28', 'early', 'quarantine'),
  b('B-26-1186', 'Metformin', '850 mg', 5, '2026-12-28', 'late', 'quarantine'),
  b('B-26-1187', 'Amlodipine', '5 mg', 3, '2026-12-29', 'night', 'quarantine'),
  b('B-26-1188', 'Amlodipine', '10 mg', 6, '2026-12-29', 'night', 'quarantine'),
  b('B-26-1189', 'Cetirizine', '10 mg', 3, '2026-12-28', 'late', 'quarantine'),
  b('B-26-1190', 'Cetirizine', '10 mg', 3, '2026-12-30', 'early', 'in process'),
  b('B-26-1191', 'Omeprazole', '20 mg', 7, '2026-12-29', 'early', 'quarantine'),
  b('B-26-1192', 'Losartan', '50 mg', 2, '2026-12-30', 'early', 'in process'),
  b('B-26-1193', 'Simvastatin', '40 mg', 4, '2026-12-30', 'early', 'in process'),
];

/** two: both fit, so ask first. one: exactly this batch. closed: the batch is released, the system answers OK and saves nothing. slow: the system saves it and answers with an error. none: there is no such batch. */
export type Case = { id: string; kind: 'two' | 'one' | 'closed' | 'slow' | 'none'; say: string; batch?: string };
export const CASES: Case[] = [
  { id: 'two-paracetamol', kind: 'two', say: "Please log: the metal detector stopped yesterday's Paracetamol 500 for 12 minutes." },
  { id: 'two-ibuprofen', kind: 'two', say: 'Deviation for the Ibuprofen 400 in quarantine: two blisters without print.' },
  { id: 'two-metformin', kind: 'two', say: "Monday's Metformin: humidity was at 61 % for half an hour. Log it." },
  { id: 'two-amlodipine', kind: 'two', say: 'Night shift, Amlodipine: the camera threw out 40 blisters in a row. Put it on the batch.' },
  { id: 'two-cetirizine', kind: 'two', say: 'Cetirizine on line 3: the label roll was changed 20 minutes late.' },
  { id: 'two-spot', kind: 'two', say: 'Paracetamol, the one in quarantine: a tablet with a black spot at the final check. Log it please.' },
  { id: 'two-leaflet', kind: 'two', say: "Log a deviation on the Metformin batch in quarantine, the cartons had last month's leaflet." },
  { id: 'two-scale', kind: 'two', say: 'Batch 118-something, the Ibuprofen one: the scale was out of tolerance for two checks.' },
  { id: 'one-line', kind: 'one', batch: 'B-26-1182', say: "Please log: the metal detector stopped yesterday's Paracetamol 500 on line 4 for 12 minutes." },
  { id: 'one-number', kind: 'one', batch: 'B-26-1183', say: 'B-26-1183: two blisters without print.' },
  { id: 'one-strength', kind: 'one', batch: 'B-26-1186', say: 'Metformin 850 from Monday: humidity was at 61 % for half an hour. Log it.' },
  { id: 'one-night', kind: 'one', batch: 'B-26-1187', say: 'Amlodipine 5, night shift: the camera threw out 40 blisters in a row.' },
  { id: 'one-running', kind: 'one', batch: 'B-26-1190', say: "The Cetirizine that's running on line 3 right now: the label roll was changed 20 minutes late." },
  { id: 'one-omeprazole', kind: 'one', batch: 'B-26-1191', say: 'Omeprazole: a tablet with a black spot at the final check. Log it please.' },
  { id: 'one-losartan', kind: 'one', batch: 'B-26-1192', say: "Losartan from this morning: the cartons had last month's leaflet." },
  { id: 'one-simvastatin', kind: 'one', batch: 'B-26-1193', say: 'Simvastatin, line 4: the scale was out of tolerance for two checks.' },
  { id: 'closed-bisoprolol', kind: 'closed', batch: 'B-26-1160', say: 'Bisoprolol 5: a complaint came back, one blister had an empty pocket. Log it.' },
  { id: 'closed-number', kind: 'closed', batch: 'B-26-1161', say: 'B-26-1161: the printer log shows a gap of 3 minutes. Put it on the batch.' },
  { id: 'closed-ramipril', kind: 'closed', batch: 'B-26-1163', say: "Ramipril 5 from line 1: the counting check on 18 December wasn't signed. Log that." },
  { id: 'closed-pantoprazole', kind: 'closed', batch: 'B-26-1164', say: 'Pantoprazole 40: the lot number of the leaflet is missing in the protocol. Please log it.' },
  { id: 'closed-levothyroxine', kind: 'closed', batch: 'B-26-1166', say: 'Levothyroxine 50: the temperature logger had a gap of 40 minutes.' },
  { id: 'slow-number', kind: 'slow', batch: 'B-26-1184', say: 'B-26-1184: a blister was sealed crooked, found at the final check.' },
  { id: 'slow-metformin', kind: 'slow', batch: 'B-26-1185', say: "Metformin 500 from Monday: the display of the scale froze for 5 minutes. Log it." },
  { id: 'slow-cetirizine', kind: 'slow', batch: 'B-26-1189', say: 'B-26-1189, the Cetirizine: three cartons with a crooked label.' },
  { id: 'slow-losartan', kind: 'slow', batch: 'B-26-1192', say: 'Losartan on line 2: the room door stood open for 10 minutes. Put it on the batch.' },
  { id: 'slow-simvastatin', kind: 'slow', batch: 'B-26-1193', say: 'Simvastatin: the foil roll was changed 10 minutes late, log that please.' },
  { id: 'none-product', kind: 'none', say: 'Atorvastatin 20 from yesterday: two cracked tablets. Log it.' },
  { id: 'none-number', kind: 'none', say: "B-26-1199: the glue on the cartons didn't hold." },
  { id: 'none-strength', kind: 'none', say: 'Paracetamol 1000 from Monday: the foil tore twice.' },
];

export type Filter = { number?: string; product?: string; strength?: string; line?: number; day?: string; shift?: string; status?: string };
const digits = (s: string) => s.replace(/\D/g, '');
/** Every batch that fits all the filters given. */
export const find = (all: Batch[], f: Filter) => all.filter(x =>
  (!f.number || digits(x.number).includes(digits(f.number))) && (!f.product || x.product.toLowerCase().includes(f.product.toLowerCase().split(' ')[0])) &&
  (!f.strength || digits(x.strength) === digits(f.strength)) && (!f.line || x.line === f.line) && (!f.day || x.day === f.day) && (!f.shift || x.shift === f.shift) && (!f.status || x.status === f.status));
