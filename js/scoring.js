// RankRizz, JEE Main chapter-wise weightage, 58 papers (2024–2026), updated Dec 2 2026.
// https://rankrizz.com/jee-main/chapter-wise-weightage
// Grouped into the existing 71 roadmap chapters. Split the combined matrices/determinants bucket evenly.
const weightModel={Physics:[82,58,83,62,135,95,95,65,49,49,52,44,67,78,84,45,44,43,67,100,68,39,23,23],Chemistry:[70,65,94,120,73,77,73,62,114,69,61,75,75,66,86,46,57,29,61,46,70,60],Mathematics:[52.5,52.5,84,108,97,37,102,47,64,59,43,43,45,28,59,96,82,61,62,65,68,23,42,83,35]};
// Equal allocation within each chapter is a transparent default: the available counts are chapter-level,
// and the roadmap's subtopics do not map one-to-one to source tags. No invented subtopic frequencies.
const chapterMarks=(s,i)=>100*weightModel[s][i]/weightModel[s].reduce((a,b)=>a+b,0);
const topicMarks=(s,i,j)=>chapterMarks(s,i)/syllabus[s][i][1].split(';').length;
const chapterCovered=(s,i,done)=>syllabus[s][i][1].split(';').reduce((a,_,j)=>a+(done[`${s}:${i}:${j}`]===true?topicMarks(s,i,j):0),0);
const coverage=(s,done)=>syllabus[s].reduce((a,c,i)=>a+chapterCovered(s,i,done),0);
const netMarks=(covered,accuracy,attempt=100)=>covered*(attempt/100)*(5*accuracy/100-1)/4;

