// Relative chapter weights: planning estimates, not independently measured frequencies.
const weightModel={Physics:[1.7,1,1.4,1,2.2,1.3,2,1.2,1.1,.7,.7,.8,1.1,1.2,1.1,.8,.8,.9,.9,1.6,1.3,.5,.7,.9],Chemistry:[1, .7,1.3,1.9,1.4,1.5,1.4,.9,2,1.6,1,1,1.4,1.3,1.3,1,.7,.5,.9,1,1.3,.5],Mathematics:[1.1,.9,1.2,1.8,1.6,.7,1.7,.9,1.1,1,.8,1,.8,.6,.9,1.3,1.1,.6,1.1,1.2,1.1,.9,1.1,.8,.7]};
const chapterMarks=(s,i)=>100*weightModel[s][i]/weightModel[s].reduce((a,b)=>a+b,0);
const coverage=(s,done)=>syllabus[s].reduce((a,c,i)=>a+(c[1].split(';').every((_,j)=>done[`${s}:${i}:${j}`])?chapterMarks(s,i):0),0);
