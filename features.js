const $=id=>document.getElementById(id), tr=(h,e)=>root.lang==='hi'?h:e
const dialog=document.querySelector('dialog'),panel=$('panel')
function node(tag,text,parent=panel){const n=document.createElement(tag);n.textContent=text;parent.append(n);return n}
function btn(text,fn,parent=panel){let b=node('button',text,parent);b.className='btn alt';b.onclick=fn;return b}
function show(title){panel.replaceChildren();node('h3',title);if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
$('close').onclick=()=>dialog.close();dialog.onclose=()=>{panel.replaceChildren();if(location.pathname==='/admin')history.replaceState(null,'','/')}
const day=Math.floor((Date.now()+19800000)/86400000)
const verses=[
['2.47','कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥','अपना कर्तव्य निभाओ। फल की इच्छा को कर्म का कारण मत बनाओ और कर्म से पीछे भी मत हटो।','Focus on your duty without claiming its rewards. Do not let attachment to results or inaction guide you.'],
['6.5','उद्धरेदात्मनात्मानं नात्मानमवसादयेत्।\nआत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः॥','अपने प्रयास से स्वयं को ऊपर उठाओ। मनुष्य स्वयं अपना मित्र और शत्रु बन सकता है।','Lift yourself up through your own efforts. You can be your own friend or your own enemy.'],
['12.13','अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च।\nनिर्ममो निरहङ्कारः समदुःखसुखः क्षमी॥','सभी प्राणियों के प्रति मैत्री और करुणा रखो। अहंकार छोड़ो और सुख-दुःख में समभाव रखो।','Cultivate kindness and compassion for all beings, humility, forgiveness and balance in joy and sorrow.'],
['2.48','योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय।\nसिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते॥','आसक्ति छोड़कर कर्म करो। सफलता और असफलता में संतुलन ही योग है।','Act without attachment. Balance in success and failure is yoga.'],
['3.21','यद्यदाचरति श्रेष्ठस्तत्तदेवेतरो जनः।\nस यत्प्रमाणं कुरुते लोकस्तदनुवर्तते॥','लोग अपने आदर्शों के आचरण से सीखते हैं। अपने कर्म से अच्छा उदाहरण दें।','People follow the examples set by those they respect. Lead through your actions.']]
let audio
function refresh(){
const [ref,v,h,e]=verses[day%verses.length];$('verse').textContent=v;$('meaning').textContent=tr(h,e);$('source').textContent=tr('श्रीमद्भगवद्गीता','Bhagavad Gita')+' · '+ref
$('wa').href='https://wa.me/918882363779?text='+encodeURIComponent(tr('जय श्री राम 🙏 मुझे त्रिनेत्र सेना महासंघ फाउंडेशन के सेवा कार्यों के बारे में अधिक जानकारी चाहिए।','Jai Shri Ram, I would like to learn more about the foundation’s service activities.'))
$('om').textContent=audio?tr('■ रोकें','■ Stop'):tr('▶ ॐ सुनें','▶ Listen to Om')
}
refresh();$('lang').addEventListener('click',()=>{refresh();render()})
$('share').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(['verse','meaning','source'].map(id=>$(id).textContent).join('\n')),'_blank','noopener')
function stop(){if(audio){audio.close();audio=null}refresh()}
$('om').onclick=()=>{
if(audio)return stop()
const a=audio=new AudioContext();a.resume();refresh()
for(let k=1;k<=13;k++){
const o=a.createOscillator(),g=a.createGain(),t=a.currentTime
o.frequency.setValueAtTime(138*k,t);o.frequency.exponentialRampToValueAtTime(130*k,t+6)
let vol=[0,.16,.095,.038,.065,.055,.032,.022,.01,.008,.012,.007,.004,.003][k]
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.65);g.gain.linearRampToValueAtTime(vol*.88,t+2);g.gain.linearRampToValueAtTime(k<3?vol*.86:vol*.04,t+3.7);g.gain.linearRampToValueAtTime(0,t+6)
o.connect(g).connect(a.destination);o.start();o.stop(t+6)
}
setTimeout(()=>{if(a===audio)stop()},6100)
}
$('play').onclick=()=>{stop();show(tr('हनुमान चालीसा','Hanuman Chalisa'));let f=node('iframe','');f.title='Hanuman Chalisa';f.allow='autoplay; encrypted-media; fullscreen';f.src='https://www.youtube-nocookie.com/embed/LUx8wlA_dk8?autoplay=1';const l=node('a',tr('YouTube पर खोलें','Open on YouTube'));l.className='text';l.href='https://www.youtube.com/watch?v=LUx8wlA_dk8';l.target='_blank';btn(tr('पाठ पढ़ें','Read the text'),library)}
let count=Number(localStorage.getItem('ram-jap'))||0
$('chant').onclick=()=>{show(tr('राम नाम जप','Ram Naam Jap'));let n=node('div','');n.id='count';n.setAttribute('aria-live','polite');let p=node('p','');function update(){n.textContent=count;p.textContent=tr('पूर्ण माला','Completed rounds')+' · '+Math.floor(count/108)+'  |  '+count%108+' / 108';localStorage.setItem('ram-jap',count)}update();btn('जय श्री राम  +1',()=>{count++;update()}).className='btn';btn(tr('फिर से शुरू करें','Reset'),()=>{if(confirm(tr('गिनती मिटाएँ?','Clear your count?'))){count=0;update()}});node('p',tr('गिनती इसी ब्राउज़र में सुरक्षित रहती है।','Your count is saved in this browser.'))}
const quiz=[
['गीता में अर्जुन के सारथी कौन हैं?','Who drives Arjuna’s chariot in the Gita?','श्रीकृष्ण|भीम|अर्जुन','Krishna|Bhima|Arjuna'],
['हनुमान चालीसा की रचना किसने की?','Who composed the Hanuman Chalisa?','तुलसीदास|कालिदास|कबीर','Tulsidas|Kalidasa|Kabir'],
['रामायण के आदि कवि कौन हैं?','Who is the traditional author of the Ramayana?','वाल्मीकि|वेदव्यास|सूरदास','Valmiki|Vyasa|Surdas'],
['भगवद्गीता किस महाकाव्य का भाग है?','Which epic contains the Bhagavad Gita?','महाभारत|रामायण|रघुवंश','Mahabharata|Ramayana|Raghuvamsha'],
['वसुधैव कुटुम्बकम् का भाव क्या है?','What does Vasudhaiva Kutumbakam mean?','विश्व एक परिवार है|समय अमूल्य है|सत्य की जीत होती है','The world is one family|Time is precious|Truth prevails']]
$('quiz').onclick=()=>{let i=0,score=0;function ask(){
show(tr('धर्म प्रश्नोत्तरी','Daily quiz')+' · '+(i+1)+'/3');let [h,e,a,b]=quiz[(day+i)%quiz.length],answers=tr(a,b).split('|')
node('p',tr(h,e));let group=node('div','');for(let j=0;j<3;j++){let k=(i+j+day)%3;btn(answers[k],()=>{group.replaceChildren();score+=Number(k===0);node('p',(k===0?tr('सही! ','Correct! '):tr('सही उत्तर · ','Answer · '))+answers[0]);node('p',tr('अंक','Score')+' '+score+'/3');if(++i<3)btn(tr('अगला प्रश्न','Next'),ask);else btn(tr('दोबारा खेलें','Play again'),$('quiz').onclick)},group)}
}ask()}
const faq=[
['गौ|गाय|cow|gau','गौ सेवा कैसे करें?','How can I help cows?','स्वच्छ पानी और उचित चारा दें। घायल गाय दिखे तो पशु चिकित्सक से संपर्क करें।','Provide clean water and suitable fodder. Contact a veterinarian for an injured cow.'],
['कर्म|karma|duty','कर्मयोग क्या है?','What is Karma Yoga?','गीता 2.47 के अनुसार फल की आसक्ति छोड़कर अपना कर्तव्य निभाना कर्मयोग की एक प्रमुख सीख है।','The Gita 2.47 teaches us to do our duty without attachment to its rewards.'],
['गीता|gita|geeta','गीता किसका संवाद है?','Who speaks in the Gita?','भगवद्गीता महाभारत में श्रीकृष्ण और अर्जुन का संवाद है।','The Bhagavad Gita is a dialogue between Krishna and Arjuna in the Mahabharata.'],
['हनुमान|hanuman|chalisa|चालीसा','हनुमान चालीसा क्या है?','What is Hanuman Chalisa?','गोस्वामी तुलसीदास की चालीस चौपाइयों वाली स्तुति, जिसमें हनुमान जी की भक्ति, बल और विनय का वर्णन है।','A hymn by Tulsidas with forty verses celebrating Hanuman’s devotion, strength and humility.'],
['त्रिशूल|शिव|trishul|shiva','त्रिशूल का अर्थ क्या है?','What does the trident signify?','एक प्रचलित व्याख्या में शिव का त्रिशूल सृष्टि, स्थिति और संहार का प्रतीक है।','In one tradition Shiva’s trident symbolises creation, preservation and dissolution.'],
['सनातन|sanatan','सनातन का क्या अर्थ है?','What does Sanatan mean?','सनातन का अर्थ है शाश्वत। सनातन धर्म में अनेक दर्शन और उपासना परंपराएँ हैं।','Sanatan means enduring or eternal. Sanatan Dharma includes many philosophical and devotional traditions.'],
['रामायण|ramayan','रामायण से क्या सीखें?','What can we learn from the Ramayana?','रामायण के प्रसंग कर्तव्य, करुणा, मित्रता और कठिन निर्णयों पर विचार करने की प्रेरणा देते हैं।','The epic invites reflection on duty, compassion, friendship and difficult choices.'],
['संस्थापक|founder|priya|प्रिया','संस्थापक कौन हैं?','Who is the founder?','प्रिया सिंह राजपूत · 9689603285','Priya Singh Rajput · 9689603285'],
['office|पता|address|contact|मदद|फोन|संपर्क|help|join|जुड़','संस्था से कैसे जुड़ें?','How can I reach the foundation?','उतरौला, बलरामपुर, उत्तर प्रदेश। कार्यालय से WhatsApp पर बात करें · 8882363779','Utraula, Balrampur, Uttar Pradesh. WhatsApp the office at 8882363779.']]
$('chat').onclick=()=>{show(tr('सनातन सारथी','Sanatan Sarathi'));node('p',tr('तैयार उत्तरों में खोजें या नीचे प्रश्न चुनें।','Search the prepared answers or select a question.'));let form=node('form',''),q=node('input','',form);q.placeholder=tr('गीता, गौ सेवा, संपर्क…','Gita, cow care, contact…');q.required=true;node('button',tr('पूछें','Ask'),form).className='btn';let answer=node('p','');answer.setAttribute('aria-live','polite');function say(f){answer.textContent=f?tr(f[3],f[4]):tr('इसका उत्तर उपलब्ध नहीं है। कृपया कार्यालय से पूछें।','No matching answer. Please contact the office.')}form.onsubmit=e=>{e.preventDefault();say(faq.find(f=>f[0].split('|').some(k=>q.value.toLowerCase().includes(k))))};faq.forEach(f=>btn(tr(f[1],f[2]),()=>{q.value=tr(f[1],f[2]);say(f);dialog.scrollTop=0}))}
function library(){show(tr('धार्मिक पुस्तकालय','Reading room'));for(const [title,body] of [['हनुमान चालीसा',chalisa],['मंत्र संग्रह','ॐ नमः शिवाय॥\nॐ हनुमते नमः॥\nश्री राम जय राम जय जय राम॥\nॐ नमो भगवते वासुदेवाय॥'],...verses.map(v=>['गीता '+v[0],v[1]+'\n'+tr(v[2],v[3])])]){let d=node('details','');node('summary',title,d);node('p',body,d)}panel.querySelector('details').open=true}
$('library').onclick=library
const chalisa=`श्रीगुरु चरन सरोज रज, निज मनु मुकुरु सुधारि।
बरनउँ रघुबर बिमल जसु, जो दायकु फल चारि॥
बुद्धिहीन तनु जानिके, सुमिरौं पवन-कुमार।
बल बुधि बिद्या देहु मोहिं, हरहु कलेस बिकार॥

जय हनुमान ज्ञान गुन सागर। जय कपीस तिहुँ लोक उजागर॥
राम दूत अतुलित बल धामा। अंजनि-पुत्र पवनसुत नामा॥
महाबीर बिक्रम बजरंगी। कुमति निवार सुमति के संगी॥
कंचन बरन बिराज सुबेसा। कानन कुंडल कुंचित केसा॥
हाथ बज्र औ ध्वजा बिराजै। काँधे मूँज जनेऊ साजै॥
शंकर सुवन केसरी नंदन। तेज प्रताप महा जग वंदन॥
विद्यावान गुनी अति चातुर। राम काज करिबे को आतुर॥
प्रभु चरित्र सुनिबे को रसिया। राम लखन सीता मन बसिया॥
सूक्ष्म रूप धरि सियहिं दिखावा। बिकट रूप धरि लंक जरावा॥
भीम रूप धरि असुर सँहारे। रामचन्द्र के काज सँवारे॥
लाय सजीवन लखन जियाये। श्रीरघुबीर हरषि उर लाये॥
रघुपति कीन्ही बहुत बड़ाई। तुम मम प्रिय भरतहि सम भाई॥
सहस बदन तुम्हरो जस गावैं। अस कहि श्रीपति कंठ लगावैं॥
सनकादिक ब्रह्मादि मुनीसा। नारद सारद सहित अहीसा॥
जम कुबेर दिगपाल जहाँ ते। कबि कोबिद कहि सके कहाँ ते॥
तुम उपकार सुग्रीवहिं कीन्हा। राम मिलाय राज पद दीन्हा॥
तुम्हरो मंत्र बिभीषन माना। लंकेश्वर भए सब जग जाना॥
जुग सहस्र जोजन पर भानू। लील्यो ताहि मधुर फल जानू॥
प्रभु मुद्रिका मेलि मुख माहीं। जलधि लाँघि गए अचरज नाहीं॥
दुर्गम काज जगत के जेते। सुगम अनुग्रह तुम्हरे तेते॥
राम दुआरे तुम रखवारे। होत न आज्ञा बिनु पैसारे॥
सब सुख लहै तुम्हारी सरना। तुम रक्षक काहू को डरना॥
आपन तेज सम्हारो आपै। तीनों लोक हाँक तें काँपै॥
भूत पिसाच निकट नहिं आवै। महाबीर जब नाम सुनावै॥
नासै रोग हरै सब पीरा। जपत निरंतर हनुमत बीरा॥
संकट तें हनुमान छुड़ावै। मन क्रम बचन ध्यान जो लावै॥
सब पर राम तपस्वी राजा। तिन के काज सकल तुम साजा॥
और मनोरथ जो कोई लावै। सोइ अमित जीवन फल पावै॥
चारों जुग परताप तुम्हारा। है परसिद्ध जगत उजियारा॥
साधु संत के तुम रखवारे। असुर निकंदन राम दुलारे॥
अष्ट सिद्धि नौ निधि के दाता। अस बर दीन जानकी माता॥
राम रसायन तुम्हरे पासा। सदा रहो रघुपति के दासा॥
तुम्हरे भजन राम को पावै। जनम जनम के दुख बिसरावै॥
अंत काल रघुबर पुर जाई। जहाँ जन्म हरि-भक्त कहाई॥
और देवता चित्त न धरई। हनुमत सेइ सर्व सुख करई॥
संकट कटै मिटै सब पीरा। जो सुमिरै हनुमत बलबीरा॥
जय जय जय हनुमान गोसाईं। कृपा करहु गुरुदेव की नाईं॥
जो सत बार पाठ कर कोई। छूटहि बंदि महा सुख होई॥
जो यह पढ़ै हनुमान चालीसा। होय सिद्धि साखी गौरीसा॥
तुलसीदास सदा हरि चेरा। कीजै नाथ हृदय महँ डेरा॥

पवनतनय संकट हरन, मंगल मूरति रूप।
राम लखन सीता सहित, हृदय बसहु सुर भूप॥`
let state
function render(){
const area=$('posts');area.replaceChildren()
if(!state)return node('p',tr('अभी समाचार लोड नहीं हो सके।','Could not load the news.'),area)
if(!state.posts.length)node('p',tr('नई गतिविधियों की जानकारी यहाँ प्रकाशित होगी।','New activities will be published here.'),area)
for(const p of state.posts){
let a=node('article','',area);node('small',new Date(+p.id.slice(0,13)).toLocaleDateString(root.lang+'-IN',{dateStyle:'long'}),a);node('h3',p.title,a);node('p',p.body,a)
let images=node('div','',a);images.className='photos';p.photos.forEach(k=>{if(!k.startsWith('data:image/jpeg;base64,'))return;let img=node('img','',images);img.loading='lazy';img.src=k;img.alt=p.title})
if(state.admin)btn(tr('संपादन','Edit'),()=>edit(p),a)
}}

const api=window.TSM.url.trim().replace(/\/$/,'')
const configured=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(api)&&window.TSM.key.startsWith('sb_publishable_')
let token=''
async function request(path,method='GET',body){
const headers={apikey:window.TSM.key,'Content-Type':'application/json'}
if(token)headers.Authorization='Bearer '+token
if(method!=='GET'&&path.startsWith('/rest/'))headers.Prefer='return=representation'
const r=await fetch(api+path,{method,headers,body:body?JSON.stringify(body):undefined,cache:'no-store'})
if(!r.ok){if(r.status===401)token='';throw Error('Request failed')}
return r.status===204?null:r.json()
}
async function loadPosts(){
try{state={admin:!!token,posts:configured?await request('/rest/v1/tsm_posts?select=*&order=id.desc&limit=30'):[]}}
catch{state=null}
render()
}
function encodePhoto(file){return new Promise((ok,no)=>{let reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=no;reader.readAsDataURL(file)})}
async function save(data){
const id=data.get('id'),del=data.get('action')==='delete'
const photos=data.has('clear')?[]:[...(state.posts.find(p=>p.id===id)?.photos||[])]
for(const img of data.getAll('photos'))photos.push(await encodePhoto(img))
const item={title:data.get('title'),body:data.get('body'),photos}
if(!id)item.id=Date.now()+'-'+crypto.randomUUID()
const rows=await request('/rest/v1/tsm_posts'+(id?'?id=eq.'+encodeURIComponent(id):''),del?'DELETE':id?'PATCH':'POST',del?null:item)
if(!rows?.length)throw Error('Access denied')
await loadPosts()
}
async function jpeg(file){let image=await createImageBitmap(file),c=document.createElement('canvas'),scale=Math.min(1,1000/Math.max(image.width,image.height));c.width=image.width*scale;c.height=image.height*scale;c.getContext('2d').drawImage(image,0,0,c.width,c.height);image.close();return new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(),'image/jpeg',.72))}
function edit(p){
show(p?tr('पोस्ट संपादन','Edit post'):tr('नई पोस्ट','New post'))
let form=node('form','')
function field(label,name,tag,max){const l=node('label',label,form),v=node(tag,'',l);v.name=name;v.maxLength=max;v.required=true;v.value=p?.[name]||'';return v}
field(tr('शीर्षक','Title'),'title','input',160);field(tr('विवरण','Description'),'body','textarea',6000).rows=5
let input=node('input','',node('label',tr('अधिकतम 6 फ़ोटो','Up to 6 photos'),form));input.type='file';input.accept='image/*';input.multiple=true
if(p?.photos.length){let box=node('input','',node('label',tr('पुरानी फ़ोटो हटाएँ ','Remove existing photos '),form));box.type='checkbox';box.name='clear'}
const submit=node('button',tr('प्रकाशित करें','Publish'),form);submit.className='btn'
const status=node('p','')
form.onsubmit=async e=>{e.preventDefault();let d=new FormData(form);if(input.files.length+(d.has('clear')?0:p?.photos.length||0)>6){status.textContent=tr('कुल 6 फ़ोटो चुनें।','Limit of 6 photos.');return}
submit.disabled=true;status.textContent=tr('सहेज रहे हैं…','Saving…')
try{for(let f of input.files)d.append('photos',await jpeg(f),'photo.jpg');d.set('action','save');d.set('id',p?.id||'');await save(d);dialog.close();$('updates').scrollIntoView()}catch{submit.disabled=false;status.textContent=tr('सहेजा नहीं गया। फ़ोटो और कनेक्शन जाँचें।','Could not save. Check images and connection.')}}
if(p)btn(tr('पोस्ट हटाएँ','Delete post'),async()=>{if(!confirm(tr('यह पोस्ट हटाएँ?','Delete this post?')))return;let d=new FormData();d.set('action','delete');d.set('id',p.id);try{await save(d);dashboard()}catch{status.textContent='Please retry.'}})
btn(tr('वापस','Back'),dashboard)}
async function dashboard(){
show(tr('प्रबंधन','Admin dashboard'));await loadPosts()
if(!state){node('p',tr('कनेक्शन जाँचें और दोबारा प्रयास करें।','Check connection and retry.'));return}

if(!state.admin){
const f=node('form','')
const email=node('input','',node('label','Email',f));email.type='email';email.required=true;email.autocomplete='username'
const pass=node('input','',node('label','Password',f));pass.type='password';pass.required=true;pass.autocomplete='current-password'
const login=node('button','Login',f);login.className='btn'
const message=node('p','')
f.onsubmit=async e=>{e.preventDefault();login.disabled=true
try{const session=await request('/auth/v1/token?grant_type=password','POST',{email:email.value.trim(),password:pass.value})
token=session.access_token
if(!(await request('/rest/v1/tsm_admins?select=user_id')).length)throw Error()
await dashboard()
}catch{token='';message.textContent=tr('लॉगिन या एडमिन अनुमति जाँचें।','Check your login and admin access.');login.disabled=false}}
return}
btn(tr('नई पोस्ट','New post'),()=>edit()).className='btn'
for(const p of state.posts){let line=node('div','');btn(p.title,()=>edit(p),line)}

btn(tr('साइन आउट','Sign out'),async()=>{try{await request('/auth/v1/logout','POST')}catch{}token='';dialog.close();await loadPosts()})}
if(configured){$('admin').hidden=false;$('admin').style.display='inline-block';$('admin').onclick=dashboard}
loadPosts()
