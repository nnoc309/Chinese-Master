// Original illustrated companions and integrated practice tools.
const companions=[
 {name:'Xiao Yu',han:'小雨',role:'Bạn học nhập môn',desc:'Kiên nhẫn, thích giúp bạn ghi nhớ từng chữ.',color:'#6a78db',bg:'#e9ebff',hair:'#293553',style:0,phrase:'你好！我们一起学习吧！',vi:'Xin chào! Chúng ta cùng học nhé!'},
 {name:'Lin Lin',han:'琳琳',role:'Bạn luyện hội thoại',desc:'Vui vẻ, thích kể chuyện và luyện nói.',color:'#e38c72',bg:'#fff0e9',hair:'#553b39',style:1,phrase:'你今天想学什么？',vi:'Hôm nay bạn muốn học gì?'},
 {name:'Chen Lao Shi',han:'陈老师',role:'Gia sư tiếng Trung',desc:'Giải thích từng bước và giúp sửa câu.',color:'#378a79',bg:'#e5f5ee',hair:'#273e42',style:2,phrase:'每天进步一点点。',vi:'Mỗi ngày tiến bộ một chút.'}
];
let selectedCompanion=0;
function companionIndex(){return Math.max(0,Math.min(2,Number(state.companion)||0))}
// Orthographic software renderer for articulated 3D companions.
function avatar(i,large=false){
 return '<canvas width="300" height="300" class="character '+(large?'character-large':'')+'" data-model="'+i+'" role="img" aria-label="'+companions[i].name+'"></canvas>'
}
{
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),visible=new Set();
const observer=new IntersectionObserver(rows=>rows.forEach(r=>{
 if(r.isIntersecting)visible.add(r.target);else visible.delete(r.target)
}));
const mounted=new Set();
new MutationObserver(()=>{
 for(const el of mounted)if(!el.isConnected){observer.unobserve(el);mounted.delete(el);visible.delete(el)}
 document.querySelectorAll('canvas[data-model]').forEach(el=>{
 if(!mounted.has(el)){mounted.add(el);observer.observe(el);el.born=performance.now();el.onpointerenter=()=>el.born=performance.now();el.onclick=()=>el.born=performance.now()}
 })
}).observe(document.documentElement,{subtree:true,childList:true});
const colors=new Map();
function draw(el,now){
 const ctx=el.getContext('2d'),N=el.width,s=N/200,img=el.frame??=ctx.createImageData(N,N),pixels=img.data,z=el.depth??=new Float32Array(N*N);
 pixels.fill(0);z.fill(-1000);
 const i=+el.dataset.model,t=reduced.matches?2:(now-el.born)/1000,win=!!el.closest('.reaction-good'),sad=!!el.closest('.reaction-bad'),wave=t<1.65&&!sad;
 const yaw=.19*Math.sin(t*1.65+i),cy=Math.cos(yaw),sy=Math.sin(yaw),tilt=sad?-.15:.065*Math.cos(t*2),ct=Math.cos(tilt),st=Math.sin(tilt);
 const bob=2*Math.sin(t*3)+(win?4*Math.sin(t*9):0);
 function ball(x,y,d,rx,ry,rz,col,head=false,shine=0){
 if(head){let a=x*cy+d*sy;d=d*cy-x*sy;x=a*ct-(y-84)*st;y=84+a*st+(y-84)*ct}
 x=(100+x)*s;y=(y+bob)*s;rx*=s;ry*=s;
 if(!colors.has(col))colors.set(col,[col>>16,(col>>8)&255,col&255]);
 const rgb=colors.get(col);
 for(let v=Math.max(0,Math.ceil(y-ry));v<=Math.min(N-1,y+ry);v++){
 const b=(v-y)/ry,r=1-b*b,span=rx*Math.sqrt(r);
 for(let u=Math.max(0,Math.ceil(x-span));u<=Math.min(N-1,x+span);u++){
 const a=(u-x)/rx,c=Math.sqrt(Math.max(0,r-a*a)),k=u+v*N,D=d+rz*c;
 if(D<=z[k])continue;z[k]=D;
 const l=.59+.46*Math.max(0,-.43*a-.58*b+.69*c),h=shine*Math.pow(Math.max(0,-.23*a-.32*b+.919*c),28);
 pixels[k*4]=rgb[0]*l+h;pixels[k*4+1]=rgb[1]*l+h;pixels[k*4+2]=rgb[2]*l+h;pixels[k*4+3]=255
 }}}
 const hair=[0x39315d,0x733638,0x223047][i],shirt=[0x7365fa,0xff596e,0x14bca9][i],skin=0xffd5b1,gold=0xffbc36;
 const face=(...args)=>ball(...args,true,22);
 ball(0,166,0,45,40,29,shirt,false,28);
 ball(0,140,11,42,15,25,0xffffff);
 ball(0,160,30,8,8,6,gold,false,65);
 for(let side of [-1,1]){
 const up=win||side===1&&wave,ang=up?1.95+.42*Math.sin(t*13):.45+.09*Math.sin(t*3);
 for(let j=0;j<6;j++)ball(side*(33+j*7*Math.sin(ang)),149+j*7*Math.cos(ang),j,13,13,13,shirt);
 const x=side*(33+45*Math.sin(ang)),y=149+45*Math.cos(ang);
 ball(x,y,13,13,15,12,skin);ball(x-side*10,y+1,16,6,7,5,skin)
 }
 face(0,78,-11,63,63,49,hair);
 if(i===1)for(let side of [-1,1]){face(55*side,47,-14,25,25,25,hair);face(51*side,33,5,12,9,10,gold)}
 for(let side of [-1,1])face(side*54,93,1,11,14,11,skin);
 face(0,87,1,55,50,48,skin);
 for(let j=-2;j<=2;j++)face(j*20,40+Math.abs(j)*6,26-Math.abs(j)*4,22,20+(j===-1?6:0),20,hair);
 if(i===0){face(0,33,4,58,25,47,shirt);face(0,12,4,9,9,9,gold);face(-9,48,48,55,10,19,0x9083ff);face(0,30,51,10,10,6,gold)}
 for(let side of [-1,1]){
 const x=side*21,blink=t%3.5>3.35;
 face(side*32,104,38,9,4,2,0xff938a);
 face(x,90,46,6,blink?1:10,5,0x35233b);
 if(!blink){face(x-1.5,86,51,2.5,2.5,2,0xffffff);face(x+2,94,51,1,1,1,0xffe0b6)}
 for(let j=-6;j<=6;j+=2)face(x+j,73+j*j*.04+(sad?side*j*.4:0),46,2,1.8,2,hair);
 if(i===2)for(let j=0;j<48;j++){const a=j*Math.PI/24;face(x+16*Math.cos(a),90+15*Math.sin(a),54,1.65,1.65,2,hair)}
 }
 if(i===2)face(0,89,54,6,1.6,2,hair);
 face(0,100,49,3,2,3,0xffaf87);
 if(win||wave){face(0,113,46,9,7,3,0x8a344a);face(0,116,49,6,3,2,0xff758b)}
 else for(let j=-8;j<=8;j++)face(j,114+(sad?1:-1)*j*j*.055,46,1.6,1.6,1.6,0x832f47);
 ctx.putImageData(img,0,0)
}
setInterval(()=>{if(!document.hidden)for(const el of visible)if(!reduced.matches||!el.frame)draw(el,performance.now())},50)
}
function companionHome(){const i=companionIndex(),c=companions[i];const card=document.createElement('section');card.className='buddy-banner';card.innerHTML=avatar(i,true)+'<div class="buddy-info"><small class="eyebrow">BẠN ĐỒNG HÀNH CỦA BẠN</small><h2>'+c.name+' · '+c.han+'</h2><p class="buddy-quote">'+c.phrase+'</p><p class="muted">'+c.vi+'</p><div class="row"><button class="secondary" id="buddyVoice">♫ Nghe lời chào</button><button data-nav="companions">Đổi nhân vật →</button></div></div>';let hero=app.querySelector('.hero');if(hero)hero.after(card);else app.prepend(card);$('buddyVoice').onclick=()=>say(c.phrase)}
function renderCompanions(){app.innerHTML='<div class="section-heading"><span class="eyebrow">学习伙伴 · STUDY FRIENDS</span><h1>Chọn bạn đồng hành</h1><p class="muted">Mỗi nhân vật có một cá tính riêng. Nhân vật bạn chọn sẽ xuất hiện ở trang chủ và khi học.</p></div><div class="buddy-grid">'+companions.map((c,i)=>'<article class="buddy-card '+(i===companionIndex()?'chosen':'')+'"><div class="buddy-portrait" style="background:'+c.bg+'">'+avatar(i,true)+'</div><div class="buddy-details"><span class="role-label">'+c.role+'</span><h2>'+c.name+' <span class="muted">'+c.han+'</span></h2><p>'+c.desc+'</p><div class="row"><button data-buddy="'+i+'" class="'+(i===companionIndex()?'secondary':'primary')+'">'+(i===companionIndex()?'✓ Đang đồng hành':'Chọn nhân vật')+'</button><button data-voice="'+i+'">♫</button></div></div></article>').join('')+'</div><div class="card"><h2>Học cùng nhân vật</h2><p>Nghe câu mẫu, luyện phản xạ và trò chuyện với gia sư. Hội thoại tự do cần Gemini API; nhân vật và câu mẫu hoạt động không cần API.</p><button data-nav="speaking">Luyện hội thoại</button> <button data-nav="tutor">Mở gia sư</button></div>';app.querySelectorAll('[data-buddy]').forEach(b=>b.onclick=()=>{state.companion=Number(b.dataset.buddy);save();renderCompanions()});app.querySelectorAll('[data-voice]').forEach(b=>b.onclick=()=>say(companions[Number(b.dataset.voice)].phrase))}
let hanziLib=null,writeInstance=null;
function getWriter(){if(window.HanziWriter)return Promise.resolve(window.HanziWriter);if(!hanziLib)hanziLib=new Promise((res,rej)=>{const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/hanzi-writer@3.5.0/dist/hanzi-writer.min.js';script.onload=()=>window.HanziWriter?res(window.HanziWriter):rej(Error('Không tìm thấy thư viện'));script.onerror=()=>rej(Error('Không tải được thư viện viết chữ'));document.head.append(script)}).catch(err=>{hanziLib=null;throw err});return hanziLib}
function renderWriting(){app.innerHTML='<h1>Luyện viết chữ Hán</h1><p class="muted">Xem thứ tự nét và tự viết trực tiếp.</p><div class="card tool-card"><div class="row"><input id="hanziInput" maxlength="4" value="你" aria-label="Chữ Hán"><button class="primary" id="openHanzi">Mở chữ</button><button id="animateHanzi" disabled>Xem nét</button><button id="quizHanzi" disabled>Tự viết</button></div><div id="writingBoard" class="writing-board"></div><p id="writeStatus" role="status"></p></div>';async function open(){const ch=Array.from($('hanziInput').value.trim())[0];if(!ch||!/\p{Script=Han}/u.test(ch)){$('writeStatus').textContent='Nhập một chữ Hán hợp lệ.';return}const board=$('writingBoard'),status=$('writeStatus');status.textContent='Đang tải dữ liệu nét…';$('animateHanzi').disabled=true;$('quizHanzi').disabled=true;try{const HW=await getWriter();if(!board.isConnected)return;writeInstance?.cancelQuiz();board.replaceChildren();writeInstance=HW.create(board,ch,{width:270,height:270,padding:20,showOutline:true,strokeColor:'#3749b8',onLoadCharDataSuccess:()=>{if(!board.isConnected)return;status.textContent='Sẵn sàng luyện viết.';$('animateHanzi').disabled=false;$('quizHanzi').disabled=false},onLoadCharDataError:()=>{status.textContent='Không tìm thấy dữ liệu nét của chữ này.'}})}catch(err){status.textContent=err.message}}$('openHanzi').onclick=open;$('animateHanzi').onclick=()=>writeInstance?.animateCharacter();$('quizHanzi').onclick=()=>{let wrong=0;writeInstance?.quiz({onMistake:()=>{$('writeStatus').textContent='Sai nét: '+(++wrong)},onComplete:()=>{$('writeStatus').textContent='Hoàn thành! Số lần sai: '+wrong}})};open()}
function renderSpeaking(){const i=companionIndex(),c=companions[i];app.innerHTML='<h1>Luyện nói cùng '+c.name+'</h1><div class="buddy-banner">'+avatar(i,true)+'<div class="buddy-info"><h2>'+c.phrase+'</h2><p>'+c.vi+'</p><button id="sampleVoice">♫ Nghe mẫu</button></div></div><div class="card tool-card"><label for="speechText">Câu bạn muốn luyện</label><textarea id="speechText" rows="3">'+e(c.phrase)+'</textarea><div class="row"><button id="sayText">♫ Phát âm mẫu</button><button id="recordVoice" class="primary">🎙 Bắt đầu nói</button></div><p id="speechResult" role="status" class="note">Kết quả nhận diện sẽ hiển thị tại đây.</p><p class="muted small">Nhận diện giọng nói phụ thuộc trình duyệt và có thể gửi âm thanh đến dịch vụ của trình duyệt. Chỉ so sánh văn bản, không chấm thanh điệu.</p></div>';$('sampleVoice').onclick=()=>say(c.phrase);$('sayText').onclick=()=>say($('speechText').value);$('recordVoice').onclick=()=>{let R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){$('speechResult').textContent='Trình duyệt không hỗ trợ micro. Thử Chrome hoặc Edge.';return}let target=$('speechText').value,out=$('speechResult'),btn=$('recordVoice'),r=new R();r.lang='zh-CN';r.onresult=ev=>{let t=ev.results[0][0].transcript,n=s=>s.replace(/[\s\p{P}]/gu,'');out.textContent='Bạn nói: '+t+' — '+(n(t)===n(target)?'Khớp câu mẫu!':'Chưa khớp. Hãy thử đọc chậm từng cụm.')};r.onerror=ev=>out.textContent='Lỗi nhận diện: '+ev.error;r.onend=()=>btn.disabled=false;try{r.start();btn.disabled=true;out.textContent='Đang nghe…'}catch(err){out.textContent=err.message}}}
let tutorKey='',tutorModel='',tutorHistory=[],tutorBusy=false;
function renderTutor(){let i=companionIndex(),c=companions[i];app.innerHTML='<h1>Gia sư AI</h1><div class="buddy-banner">'+avatar(i,true)+'<div class="buddy-info"><h2>'+c.name+' · '+c.han+'</h2><p>Hỏi ngữ pháp, luyện đặt câu và hội thoại theo HSK.</p></div></div><div class="card"><details '+(!tutorModel?'open':'')+'><summary>Kết nối Gemini API</summary><p class="muted small">Key chỉ lưu trong bộ nhớ phiên. Nội dung gửi đến Google; có thể phát sinh phí.</p><div class="row"><input id="tutorKey" type="password" autocomplete="off" placeholder="Gemini API key"><button id="tutorConnect" class="primary">Kết nối</button></div><a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Tạo API key</a></details><p id="tutorStatus" class="muted">'+e(tutorModel?'Đã kết nối':'Chưa kết nối API')+'</p></div><div id="tutorMessages" class="chat-log"></div><div class="card"><div class="row"><button data-prompt="Hãy dạy tôi một mẫu câu giao tiếp HSK 1.">Học mẫu câu</button><button data-prompt="Hãy đóng vai nhân viên quán ăn và trò chuyện tiếng Trung với tôi.">Gọi món</button></div><textarea id="tutorInput" rows="3" placeholder="Nhập câu hỏi cho gia sư..."></textarea><button class="primary" id="tutorSend">Gửi câu hỏi</button></div>';function show(){let el=$('tutorMessages');if(!el)return;el.innerHTML=tutorHistory.map(m=>'<div class="chat-bubble '+(m.role==='user'?'user-bubble':'')+'"><strong>'+(m.role==='user'?'Bạn':c.name)+'</strong><div>'+e(m.parts[0].text)+'</div></div>').join('')+(tutorBusy?'<p>Đang trả lời…</p>':'');$('tutorSend').disabled=!tutorModel||tutorBusy}show();$('tutorConnect').onclick=async()=>{const status=$('tutorStatus'),btn=$('tutorConnect');btn.disabled=true;try{let k=$('tutorKey').value.trim();if(!k)throw Error('Nhập API key');let res=await fetch('https://generativelanguage.googleapis.com/v1beta/models',{headers:{'x-goog-api-key':k}}),d=await res.json();if(!res.ok)throw Error(d.error?.message||res.status);let models=(d.models||[]).filter(x=>x.supportedGenerationMethods?.includes('generateContent')&&x.name.includes('gemini')&&!/image|tts|embedding|live/.test(x.name));let m=models.find(x=>/flash/.test(x.name))||models[0];if(!m)throw Error('Không có model phù hợp');tutorKey=k;tutorModel=m.name;status.textContent='Đã kết nối '+m.name;$('tutorKey').value='';show()}catch(err){status.textContent='Lỗi: '+err.message}finally{btn.disabled=false}};$('tutorSend').onclick=async()=>{let input=$('tutorInput'),q=input.value.trim();if(!q||!tutorModel||tutorBusy)return;input.value='';tutorBusy=true;tutorHistory.push({role:'user',parts:[{text:q}]});show();try{let res=await fetch('https://generativelanguage.googleapis.com/v1beta/'+tutorModel+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':tutorKey},body:JSON.stringify({systemInstruction:{parts:[{text:'Bạn là '+c.name+', gia sư tiếng Trung cho người Việt. Giải thích bằng tiếng Việt, kèm chữ Hán giản thể, pinyin có dấu, ví dụ và bài tập phù hợp HSK '+level+'.'}]},contents:tutorHistory.slice(-20)})}),d=await res.json();if(!res.ok)throw Error(d.error?.message||res.status);let answer=d.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('');if(!answer)throw Error('Không có phản hồi');tutorHistory.push({role:'model',parts:[{text:answer}]})}catch(err){tutorHistory.pop();if($('tutorStatus'))$('tutorStatus').textContent='Lỗi: '+err.message}finally{tutorBusy=false;show()}};app.querySelectorAll('[data-prompt]').forEach(b=>b.onclick=()=>{$('tutorInput').value=b.dataset.prompt})}

