export const stages = ['Compare exponents', 'Align significands', 'Add or subtract significands', 'Normalize and round result'];
export const examples = () => [{id:'A',a:1250,b:300,dep:''},{id:'B',a:250,b:75,dep:''},{id:'C',a:480,b:20,dep:''}];
export function simulate(ops, pipelines=1, forwarding=0) {
  const records = ops.map(o => ({...o, history:[], start:null, end:null, lane:null, result:null, stalls:0}));
  let cycle=0;
  while (records.some(o=>!o.end) && cycle<1000) {
    cycle++;
    const entrants=[];
    for (const o of records) {
      if(o.end) {o.history.push(''); continue;}
      if(o.start) {
        const stage=cycle-o.start+1;
        o.history.push(`S${stage}`);
        if(stage===4) o.end=cycle;
        continue;
      }
      const producer=records.find(p=>p.id===o.dep);
      const available=!producer || (producer.start!==null && cycle>producer.start+(forwarding ? forwarding : 4)-1);
      if(!available) {o.history.push('stall');o.stalls++; continue;}
      if(entrants.length>=pipelines) {o.history.push('wait');continue;}
      o.start=cycle;o.lane=entrants.length+1;entrants.push(o);
      o.result=(producer ? producer.result : o.a)+o.b;
      o.history.push('S1');
    }
  }
  return {records,cycles:cycle};
}
export function snapshot(record,cycle) {
  if(record.end && cycle>=record.end) return 'completed';
  if(record.start && cycle>=record.start) return 'in progress';
  return record.history[cycle-1]==='stall' ? 'stalled' : 'waiting';
}
