import {unitVideos} from './fields_videos.js';
import {realChapterFor} from './real-lecture.js?v=22';

// Transcript cues are keyed by exercise, not by the repeated labels on a spread.
// Keep the video ID with each group so reordering unit videos cannot retarget it.
const cues=new Map();
function group(id,starts){
  for(const [code,at] of Object.entries(starts)){
    const [minutes,seconds]=at.split(':').map(Number);
    cues.set(code,{id,at,seconds:60*minutes+seconds});
  }
}
group('liBExVvBjv8',{
  u102:'0:07',u103:'0:46',u104:'1:27',u105:'2:35',u1:'3:17',u106:'3:40',
  u107:'4:18',u108:'5:19',u109:'6:11',u110:'6:35',u111:'6:44',u112:'7:34',
  u113:'8:11',u114:'9:02',u115:'9:39'
});
group('IrW2c2Ikt_k',{u215:'0:19',u216:'1:18',u217:'2:31',u218:'3:56'});
group('YnGc0oLk7aQ',{
  u38a:'0:01',u38b:'0:38',u39a:'1:12',u39b:'2:17',u40a:'2:50',u40b:'3:25',
  u41a:'4:52',u41b:'7:46',u42b:'9:59'
});
group('RYdZ1v1QYw4',{u45a:'0:01',u4:'1:19',u47a:'2:51',u47b:'3:39',u48a:'4:27',u49a:'6:08',
  u50a:'7:00',u50b:'7:15',u51a:'8:00',u51b:'8:36',u52a:'9:26',u52b:'10:18',
  u53a:'11:15',u53b:'11:59'});
group('bMRhaHJwxJc',{
  u57a:'0:51',u5:'1:30',u59a:'1:58',u59b:'2:25',u60a:'2:51',u61a:'3:24',u61b:'4:12',
  u62a:'4:59',u62b:'5:45',u63a:'6:09',u63b:'6:45',u64a:'7:02',u64b:'7:36',u65a:'8:07',u65b:'9:05',
  u66a:'10:16',u66b:'11:30',u67a:'12:54',u67b:'13:27'
});
group('4T_HXe7ISXo',{
  u69a:'0:10',u6:'1:16',u71b:'3:03',u72a:'4:36',u72b:'5:22',u73a:'5:55',
  u73b:'6:42',u74a:'7:48',u74b:'9:00'
});
group('gEAA-02zVI8',{
  u81a:'0:08',u82a:'1:58',u83a:'2:51',u7:'3:10',u84a:'4:08',u85a:'4:35',u85b:'5:07',u86a:'5:48',
  u86b:'6:14',u87a:'6:31',u87b:'6:54',u88b:'7:26',u89a:'7:34',u89b:'8:02',u90a:'8:25',u90b:'8:50',u91a:'9:08',u91b:'9:44'
});

group('q1DkM3dI8Cg',{
  m9a:'0:29',m10a:'1:55',m1:'2:52',m11b:'3:27',m12a:'4:33',m13a:'5:30',m13b:'6:33',
  m14a:'7:24',m14b:'8:51',m15a:'9:17',m15b:'9:39',m16a:'10:24',m16b:'10:52',
  m17a:'11:36',m17b:'12:32',m18a:'13:43',m18b:'14:26'
});
group('08HejEEBAIg',{m21a:'6:36'});
// The revised ㅂ example starts at 13:51. 14:38 starts a different edition.
group('CyqHI0g6W7Q',{
  m22a:'11:19',m2:'13:51',m23b:'15:18',m24a:'17:01',m25a:'19:54',m25b:'20:41',
  m26a:'21:43',m26b:'22:16',m27a:'23:22',m27b:'24:16'
});
group('Voi603JVGxE',{
  m28a:'0:01',m28b:'0:35',m29a:'1:18',m29b:'1:48',m30a:'2:25',m31a:'3:46',m31b:'4:51'
});
group('U_7h7bR5LpE',{
  m33a:'0:01',m34a:'0:22',m3:'1:05',m35b:'1:36',m36a:'2:15',m37a:'2:42',m37b:'3:03',
  m38a:'3:38',m38b:'3:55',m39a:'4:18',m39b:'4:55',m40a:'5:15',m40b:'5:28',
  m41a:'5:44',m41b:'6:11',m42a:'6:44',m42b:'7:53',m43a:'8:14'
});
group('5dgbyZmJCVI',{
  m45a:'1:10',m46a:'2:04',m47a:'3:20',m4:'4:37',m48a:'5:21',m49a:'7:18',m49b:'8:49',
  m50a:'12:18',m50b:'12:57',m51a:'13:27',m51b:'14:12',m52a:'14:40',m52b:'15:32',
  m53a:'16:16',m53b:'16:57',m54a:'18:10',m54b:'19:03',m55a:'20:43'
});
group('PHOB6uD7cqg',{
  m57a:'2:31',m58a:'4:29',m59a:'5:43',m5:'6:13',m60a:'8:05',m61a:'9:16',m61b:'9:47',
  m62a:'10:20',m63a:'12:09',m63b:'12:58',m64a:'13:40',m64b:'14:52',
  m65a:'15:35',m65b:'16:21',m66a:'17:20',m67a:'18:24'
});
group('3n4uLfQeC18',{
  m69a:'1:03',m6:'2:22',m71a:'3:37',m71b:'4:09',m72a:'4:42',m73a:'5:11',m73b:'6:24',
  m74a:'7:15',m74b:'7:45',m75a:'8:36',m75b:'9:10',m76a:'9:41',m76b:'10:22',
  m77a:'10:52',m77b:'11:49',m78a:'12:33',m78b:'12:53'
});
group('HykXLZjVSO4',{
  m81a:'2:02',m7:'2:42',m83a:'4:54',m83b:'5:49',m84a:'6:24',m85a:'8:04',m85b:'8:31',
  m86a:'9:36',m86b:'10:26',m87a:'11:04',m87b:'13:26',m88a:'13:58',m88b:'14:40',m89a:'15:04',
  m89b:'15:50',m90a:'16:15',m90b:'17:30',m91a:'18:08',m91b:'18:31'
});

group('Nth9dmggcfs',{
  l9a:'2:34',l1:'4:33',l12a:'5:05',l13a:'6:11',l13b:'6:38',l14a:'8:28',l14b:'9:05',
  l15a:'10:04',l15b:'11:17',l16a:'11:54',l16b:'12:29',l17a:'13:49',l18a:'15:11',l18b:'16:26',l19a:'17:25'
});
group('X-Gzg0sRKU8',{
  l21a:'0:14',l22a:'1:41',l23a:'3:21',l2:'3:53',l24a:'5:47',l25a:'6:48',l25b:'8:17',l26a:'8:42',
  l26b:'9:31',l27a:'10:09',l27b:'10:42',l28a:'11:18',l28b:'11:51',l29a:'12:40',
  l29b:'13:29',l30a:'14:04',l30b:'14:58'
});
group('2fHDlrGLgGM',{
  l3:'0:01',l34a:'0:54',l35a:'2:07',l35b:'2:41',l36a:'3:19',l37a:'4:37',l37b:'5:52',
  l38a:'6:44',l38b:'7:21',l39a:'8:23',l39b:'9:05',l40a:'9:45',l40b:'10:46',l41a:'11:20',l41b:'12:47'
});
group('-KKcD2AEDb4',{
  l45a:'0:04',l46a:'2:05',l47a:'2:39',l48a:'3:08',l49a:'3:41',l50a:'4:32',l50b:'5:37',
  l51a:'6:11',l51b:'6:32',l52a:'7:12',l52b:'7:58',l53b:'8:55'
});
group('75eNNYiH1k4',{l58a:'2:10',l5:'3:03',l60a:'4:41',l61a:'5:50',l66a:'7:11',l67a:'8:37'});
group('NwGv2uiKsJk',{l69a:'0:10',l70a:'1:19',l71a:'1:52',l6:'2:15',l72a:'2:44',l73a:'3:20',l78a:'3:52',l79a:'5:06'});
group('ADgvB-bcLRI',{
  l81a:'0:01',l7:'0:50',l83a:'1:09',l83b:'1:43',l84a:'2:15',l85a:'2:56',l85b:'3:17',
  l90a:'3:40',l90b:'4:22',l91a:'5:10'
});

export function solutionCue(row){
  const cue=cues.get(row.code);
  if(!cue||!unitVideos(row.volume,row.chapter).some(([id])=>id===cue.id))return null;
  return cue;
}
export function solutionLink(row,compact=false){
  const real=realChapterFor(row);
  if(real){
    const place=real.title;
    return '<a class="'+(compact?'fb-video-short fb-real-short':'fb-cue fb-real-short')+'" data-media-kind="avatar" data-solution-video="'+row.code+'" target="_blank" rel="noopener noreferrer" aria-label="'+place+' 독쌤 실사 판서 영상 새 탭" href="'+real.src+'"><span>▶ '+(compact?'':place+' ')+'독쌤 영상</span><small> ↗</small></a>';
  }
  const cue=solutionCue(row);
  if(!cue)return '';
  const place=`${row.page}쪽 ${row.number}`;
  const label=`${place} 기존 유튜브 강의 ${cue.at}부터, YouTube 새 탭`;
  return `<a class="${compact?'fb-video-short fb-legacy-short':'fb-cue fb-legacy-short'}" data-media-kind="youtube" data-solution-video="${row.code}"
    target="_blank" rel="noopener noreferrer" aria-label="${label}" title="${label}"
    href="https://www.youtube.com/watch?v=${cue.id}&amp;t=${cue.seconds}s">
    <span>▶ ${compact?'':place+' '}기존 유튜브</span><small>${cue.at} ↗</small></a>`;
}
export function rowVideos(row){
  // Unit lectures stay on the chapter page. The lesson already has a play control.
  return solutionLink(row);
}

export function solutionAction(row){
  return (realChapterFor(row)?solutionLink(row,true):'')||`<a class="fb-video-short fb-board-short" data-media-kind="board" data-ink-play="${row.code}"
    href="#q/${row.id}/play" aria-label="${row.page}쪽 ${row.number} 단계별 판서">▶ 단계별 판서</a>`;
}
