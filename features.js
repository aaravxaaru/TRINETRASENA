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
$('om').textContent=audio?tr('Ⅱ विराम','Ⅱ Pause'):tr('▶ ॐ सुनें','▶ Listen to Om')
}
refresh();$('lang').addEventListener('click',refresh)
$('share').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(['verse','meaning','source'].map(id=>$(id).textContent).join('\n')),'_blank','noopener')
const recording=new Audio('./om.mp3');recording.preload='metadata'
recording.onended=()=>{audio=null;refresh()}
function pauseOm(){recording.pause();audio=null;refresh()}
$('om').onclick=async()=>{if(audio)return pauseOm()
window.pauseSong?.()
try{await recording.play();audio=recording;refresh()}catch{alert('Could not play om.mp3')}}
$('play').onclick=()=>window.openChalisa()
let count=Number(localStorage.getItem('ram-jap'))||0
$('chant').onclick=()=>{show(tr('राम नाम जप','Ram Naam Jap'));let n=node('div','');n.id='count';n.setAttribute('aria-live','polite');let p=node('p','');function update(){n.textContent=count;p.textContent=tr('पूर्ण माला','Completed rounds')+' · '+Math.floor(count/108)+'  |  '+count%108+' / 108';localStorage.setItem('ram-jap',count)}update();btn('जय श्री राम  +1',()=>{count++;window.japLog?.();update()}).className='btn';btn(tr('फिर से शुरू करें','Reset'),()=>{if(confirm(tr('गिनती मिटाएँ?','Clear your count?'))){count=0;update()}});node('p',tr('गिनती इसी ब्राउज़र में सुरक्षित रहती है।','Your count is saved in this browser.'))}
const quiz=[
['गीता में अर्जुन के सारथी कौन हैं?','Who drives Arjuna’s chariot in the Gita?','श्रीकृष्ण|भीम|अर्जुन','Krishna|Bhima|Arjuna'],
['हनुमान चालीसा की रचना किसने की?','Who composed the Hanuman Chalisa?','तुलसीदास|कालिदास|कबीर','Tulsidas|Kalidasa|Kabir'],
['रामायण के आदि कवि कौन हैं?','Who is the traditional author of the Ramayana?','वाल्मीकि|वेदव्यास|सूरदास','Valmiki|Vyasa|Surdas'],
['भगवद्गीता किस महाकाव्य का भाग है?','Which epic contains the Bhagavad Gita?','महाभारत|रामायण|रघुवंश','Mahabharata|Ramayana|Raghuvamsha'],
['वसुधैव कुटुम्बकम् का भाव क्या है?','What does Vasudhaiva Kutumbakam mean?','विश्व एक परिवार है|समय अमूल्य है|सत्य की जीत होती है','The world is one family|Time is precious|Truth prevails']]
$('quiz').onclick=()=>{let i=0,score=0;function ask(){
show(tr('धर्म प्रश्नोत्तरी','Daily quiz')+' · '+(i+1)+'/3');let [h,e,a,b]=quiz[(day+i)%quiz.length],answers=tr(a,b).split('|')
node('p',tr(h,e));let group=node('div','');for(let j=0;j<3;j++){let k=(i+j+day)%3;btn(answers[k],()=>{group.replaceChildren();score+=Number(k===0);node('p',(k===0?tr('सही! ','Correct! '):tr('सही उत्तर · ','Answer · '))+answers[0]);node('p',tr('अंक','Score')+' '+score+'/3');if(++i<3)btn(tr('अगला प्रश्न','Next'),ask);else {btn(tr('दोबारा खेलें','Play again'),$('quiz').onclick);window.quizEnd?.(score)}},group)}
}ask()}
const faq=[
['गौ|गाय|cow|gau','गौ सेवा कैसे करें?','How can I help cows?','स्वच्छ पानी और उचित चारा दें। घायल गाय दिखे तो पशु चिकित्सक से संपर्क करें।','Provide clean water and suitable fodder. Contact a veterinarian for an injured cow.'],
['कर्म|karma|duty','कर्मयोग क्या है?','What is Karma Yoga?','गीता 2.47 के अनुसार फल की आसक्ति छोड़कर अपना कर्तव्य निभाना कर्मयोग की एक प्रमुख सीख है।','The Gita 2.47 teaches us to do our duty without attachment to its rewards.'],
['गीता|gita|geeta','गीता किसका संवाद है?','Who speaks in the Gita?','भगवद्गीता महाभारत में श्रीकृष्ण और अर्जुन का संवाद है।','The Bhagavad Gita is a dialogue between Krishna and Arjuna in the Mahabharata.'],
['हनुमान|hanuman|chalisa|चालीसा','हनुमान चालीसा क्या है?','What is Hanuman Chalisa?','गोस्वामी तुलसीदास की चालीस चौपाइयों वाली स्तुति, जिसमें हनुमान जी की भक्ति, बल और विनय का वर्णन है।','A hymn by Tulsidas with forty verses celebrating Hanuman’s devotion, strength and humility.'],
['त्रिशूल|शिव|trishul|shiva','त्रिशूल का अर्थ क्या है?','What does the trident signify?','एक प्रचलित व्याख्या में शिव का त्रिशूल सृष्टि, स्थिति और संहार का प्रतीक है।','In one tradition Shiva’s trident symbolises creation, preservation and dissolution.'],
['सनातन|sanatan','सनातन का क्या अर्थ है?','What does Sanatan mean?','सनातन का अर्थ है शाश्वत। सनातन धर्म में अनेक दर्शन और उपासना परंपराएँ हैं।','Sanatan means enduring or eternal. Sanatan Dharma includes many philosophical and devotional traditions.'],
['रामायण|ramayan','रामायण से क्या सीखें?','What can we learn from the Ramayana?','रामायण के प्रसंग कर्तव्य, करुणा, मित्रता और कठिन निर्णयों पर विचार करने की प्रेरणा देते हैं।','The epic invites reflection on duty, compassion, friendship and difficult choices.'],
['संस्थापक|founder','संस्थापक कौन हैं?','Who are the founders?','लवकुश साहू एवं मुकेश राणा','Lavkush Sahu and Mukesh Rana'],
['priya|प्रिया','प्रिया सिंह का पद क्या है?','What is Priya Singh’s role?','कार्यकर्ता','Volunteer'],
['office|पता|address|contact|मदद|फोन|संपर्क|help|join|जुड़','संस्था से कैसे जुड़ें?','How can I reach the foundation?','उतरौला, बलरामपुर, उत्तर प्रदेश। कार्यालय से WhatsApp पर बात करें · 8882363779','Utraula, Balrampur, Uttar Pradesh. WhatsApp the office at 8882363779.']]
$('chat').onclick=()=>{show(tr('सनातन सारथी','Sanatan Sarathi'));node('p',tr('तैयार उत्तरों में खोजें या नीचे प्रश्न चुनें।','Search the prepared answers or select a question.'));let form=node('form',''),q=node('input','',form);q.placeholder=tr('गीता, गौ सेवा, संपर्क…','Gita, cow care, contact…');q.required=true;node('button',tr('पूछें','Ask'),form).className='btn';let answer=node('p','');answer.setAttribute('aria-live','polite');function say(f){answer.textContent=f?tr(f[3],f[4]):tr('इसका उत्तर उपलब्ध नहीं है। कृपया कार्यालय से पूछें।','No matching answer. Please contact the office.')}form.onsubmit=e=>{e.preventDefault();say(faq.find(f=>f[0].split('|').some(k=>q.value.toLowerCase().includes(k))))};faq.forEach(f=>btn(tr(f[1],f[2]),()=>{q.value=tr(f[1],f[2]);say(f);dialog.scrollTop=0}))}
function library(){show(tr('धार्मिक पुस्तकालय','Reading room'));for(const [title,body] of [['हनुमान चालीसा',chalisa],['बजरंग बाण',baan],['शिव ताण्डव स्तोत्रम्',tandav],['मंत्र संग्रह','ॐ नमः शिवाय॥\nॐ हनुमते नमः॥\nश्री राम जय राम जय जय राम॥\nॐ नमो भगवते वासुदेवाय॥'],...verses.map(v=>['गीता '+v[0],v[1]+'\n'+tr(v[2],v[3])])]){let d=node('details','');node('summary',title,d);node('p',body,d)}}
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
const api=window.TSM.url.trim().replace(/\/$/,'')
const configured=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(api)&&window.TSM.key.startsWith('sb_publishable_')
$('onlineDesk').hidden=!configured
$('directDesk').hidden=configured
function membershipContact(){
  const msg=tr('नमस्ते, मुझे फाउंडेशन की निःशुल्क सदस्यता के बारे में जानकारी चाहिए।','Hello, I would like to learn about free membership with the foundation.')
  $('contactMember').href='https://wa.me/918882363779?text='+encodeURIComponent(msg)
}
membershipContact()
$('lang').addEventListener('click',membershipContact)
async function loadPosts(){
  state={posts:[]}
  if(configured)try{
    const response=await fetch(api+'/rest/v1/tsm_posts?select=*&order=id.desc&limit=80',{headers:{apikey:window.TSM.key},cache:'no-store'})
    if(!response.ok)throw Error('Unavailable')
    state.posts=await response.json()
  }catch{state=null}
  window.displayBoard?.()
}
loadPosts()
