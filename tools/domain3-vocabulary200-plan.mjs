import fs from 'node:fs';
import assert from 'node:assert/strict';
export const sourcePath='ISC2 Update 2026/Domain 3/ISC2_CC_Domain3_2026_Vocabulary_200.md';
export const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
export function parseSource(){
  const text=fs.readFileSync(sourcePath,'utf8');
  const records=[...text.matchAll(/^### (V\d{3}) — (.+)\r?\n([\s\S]*?)(?=^### |^## |$(?![\s\S]))/gm)].map((m,i)=>{
    assert.equal(m[1],`V${String(i+1).padStart(3,'0')}`);
    const field=label=>{const line=m[3].split(/\r?\n/).find(l=>l.startsWith(`- ${label}: `));return line?.slice(label.length+4).trim();};
    const section=[...text.slice(0,m.index).matchAll(/^## (.+)$/gm)].at(-1)[1];
    const keyword=i>=83&&i<=101;
    const r={source_id:m[1],term:m[2],pronunciation_th:field('คำอ่าน'),thai_meaning:field(keyword?'คำแปลและวิธีคิด':'คำแปล'),
      explanation_th:field(keyword?'ตัวอย่างบริบท':'คำอธิบาย'),example_en:field('Scenario (EN)'),example_th:field('สถานการณ์ (TH)'),
      section,keyword,line:text.slice(0,m.index).split('\n').length};
    for(const k of ['pronunciation_th','thai_meaning','explanation_th','example_en','example_th'])assert.ok(r[k],`${r.source_id} ${k}`);
    return r;
  });assert.equal(records.length,200);return {text,records};
}
// Reviewed equivalents, not fuzzy string matches. Related but distinct terms remain separate.
export const equivalent={
  V002:'VOC-CC26-D3-003',V005:'VOC-CC26-D3-004',V029:'VOC-CC26-D3-002',
  V030:'VOC-CC26-D3-014',V031:'VOC-CC26-D3-015',V032:'VOC-CC26-D3-016',V036:'VOC-CC26-D3-017',V037:'VOC-CC26-D3-022',
  V042:'VOC-CC26-D3-029',V059:'VOC-CC26-D3-046',V067:'VOC-CC26-D3-051',V068:'VOC-CC26-D3-094',V072:'VOC-CC26-D3-052',
  V080:'VOC-CC26-D4-034',V085:'VOC-CC26-D3-099',V089:'VOC-CC26-D3-098',
  V094:'VOC-CC26-D2-101',V095:'VOC-CC26-D2-101',V098:'VOC-CC26-D1-095',V102:'VOC-CC26-D2-101',
  V107:'VOC-CC26-D3-008',V113:'VOC-CC26-D3-054',V119:'V025',V124:'VOC-CC26-D3-015',V125:'VOC-CC26-D3-002',
  V133:'VOC-CC26-D3-018',V139:'V039',V146:'VOC-CC26-D3-028',V147:'VOC-CC26-D3-031',V148:'VOC-CC26-D3-097',
  V150:'VOC-CC26-D1-109',V155:'VOC-CC26-D3-045',V160:'VOC-CC26-D4-064',V190:'V075',V191:'V076',V194:'VOC-CC26-D4-034',
  V195:'VOC-CC26-D3-060',V199:'VOC-CC26-D3-035',V200:'VOC-CC26-D3-002'
};
export function createPlan(){
  const {text,records}=parseSource();
  const all=[1,2,3,4,5].flatMap(d=>JSON.parse(fs.readFileSync(`content/isc2-cc-2026/vocabulary/domain-${d}.json`,'utf8')).entries);
  const keyVariants=e=>[e.term,e.acronym,e.full_form,e.term.replace(/\s*\([^)]*\)/g,'')].filter(Boolean).map(norm);
  let next=103;const covered=new Map();
  const plan=records.map(r=>{
    let target=equivalent[r.source_id];let rule=target?'reviewed equivalent':null;
    if(target?.startsWith('V0')||target?.startsWith('V1')||target?.startsWith('V2'))target=covered.get(target);
    if(!target){
      const names=[r.term,r.term.replace(/\s*\([^)]*\)/g,''),...(r.term.match(/\(([^)]+)\)/)?.slice(1)||[])].map(norm);
      const matches=all.filter(e=>keyVariants(e).some(k=>names.includes(k)))
        // MAC here is the access model, never the network hardware address.
        .filter(e=>r.source_id!=='V055'||e.domain===3)
        .sort((a,b)=>(b.domain===3)-(a.domain===3)||(a.category==='acronym')-(b.category==='acronym')||a.id.localeCompare(b.id));
      if(matches.length){target=matches[0].id;rule='existing term/acronym/full form';}
    }
    const added=!target;if(added)target=`VOC-CC26-D3-${String(next++).padStart(3,'0')}`;
    covered.set(r.source_id,target);
    return {...r,target,action:added?'add':'reuse',match_rule:added?'new term':rule};
  });
  return {text,records,plan,all};
}
