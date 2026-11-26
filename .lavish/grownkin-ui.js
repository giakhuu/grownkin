(() => {
  'use strict';
  const icons = {
    craft:'<path d="m14 4 6 6-3 3-2-2-8 9-3-3 9-8-2-2 3-3Z"/><path d="m6 14 4 4"/>',
    vitality:'<path d="M3 13h4l3-7 4 12 3-6h4"/><path d="M5 4.5A10 10 0 0 1 20 7M4 18a10 10 0 0 0 15 2"/>',
    creativity:'<path d="m14 4 6 6-8 8-6-6 8-8Z"/><path d="M7 14c-4-1-5 2-4 6 4 1 7 0 6-4m2-9 6 6"/>',
    balance:'<path d="M5 9h11v6c0 3-2 5-5.5 5S5 18 5 15V9Zm11 1h1.5a3 3 0 0 1 0 6H16M8 5V3m5 2V3M3 21h17"/>',
    'priority-low':'<path d="M12 4v13m-5-5 5 5 5-5M5 21h14"/>',
    'priority-normal':'<rect x="4" y="4" width="16" height="16" rx="5"/><path d="M8 10h8m-8 4h8"/>',
    'priority-high':'<path d="M6 21V4m0 0c4-3 7.3 3 12 0v9c-4.7 3-8-3-12 0"/><path d="M10 7h4"/>',
    report:'<path d="M14 3H7c-2 0-3 1-3 3v12c0 2 1 3 3 3h10c2 0 3-1 3-3V9l-6-6Z"/><path d="M14 3v6h6M8 13h8m-8 4h5"/>',
    file:'<path d="M14 3H7c-2 0-3 1-3 3v12c0 2 1 3 3 3h10c2 0 3-1 3-3V9l-6-6Z"/><path d="M14 3v6h6"/>',
    upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 16v3c0 1.5.5 2 2 2h12c1.5 0 2-.5 2-2v-3"/>',
    download:'<path d="M12 3v13m-5-5 5 5 5-5M4 17v2c0 1.5.5 2 2 2h12c1.5 0 2-.5 2-2v-2"/>',
    friends:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-2c0-4 2-6 6-6s6 2 6 6v2M16 5a3 3 0 0 1 0 6m2 3c2.2.8 3 2.5 3 5v2"/>',
    'user-plus':'<circle cx="8" cy="8" r="3"/><path d="M2 21v-2c0-4 2-6 6-6s6 2 6 6v2M19 7v8m-4-4h8"/>',
    share:'<path d="M12 15V3m-5 5 5-5 5 5M5 12H4v7c0 1.5.5 2 2 2h12c1.5 0 2-.5 2-2v-7h-1"/>',
    clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
    image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9" r="1.5"/><path d="m4 17 5-5 4 4 3-3 5 5"/>',
    list:'<path d="M8 6h12M8 12h12M8 18h12M3 6h.5M3 12h.5M3 18h.5"/>',
    posts:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 7h8M8 10h6"/><rect x="8" y="14" width="8" height="3" rx="1"/>',
    brand:'<path d="M12 28V15c-5 .5-8-2.5-8-7 5-.7 8 1.6 8 6 0-7 4-11 11-10 .8 6.4-3.3 11.4-11 11"/><path d="M7 10c2 1 3.6 2.6 5 5m7-6c-2 1.6-4.4 3.6-7 6"/>',
    today:'<path d="M8 3.5v3m8-3v3M4.5 9.5h15M7 5h10c1.8 0 2.8 1 2.8 2.8v10.3c0 1.8-1 2.9-2.8 2.9H7c-1.8 0-2.8-1.1-2.8-2.9V7.8C4.2 6 5.2 5 7 5Z"/><path d="m9 15 2 2 4-4"/>',
    tasks:'<path d="m4 6 1.4 1.5L8 4.8M11 6h9M4 12l1.4 1.5L8 10.8M11 12h9M4 18l1.4 1.5L8 16.8M11 18h7"/>',
    placeholder:'<path d="M8 3.5H6c-1.8 0-2.5.9-2.5 2.5v2m12-4.5h2c1.8 0 2.5.9 2.5 2.5v2M3.5 16v2c0 1.8.9 2.5 2.5 2.5h2m12.5-4.5v2c0 1.8-.9 2.5-2.5 2.5h-2M9 12h6m-3-3v6"/>',
    growth:'<path d="M4 20h16M6 16v-3m6 3V8m6 8V4"/><path d="m4 8 5-4 4 1 5-3"/>',
    settings:'<path d="M4 7h7m4 0h5M4 17h3m4 0h9"/><circle cx="13" cy="7" r="2.4"/><circle cx="9" cy="17" r="2.4"/>',
    more:'<circle cx="5" cy="12" r=".7"/><circle cx="12" cy="12" r=".7"/><circle cx="19" cy="12" r=".7"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    'arrow-right':'<path d="M4.5 12h14m-5-5 5.5 5-5.5 5"/>',
    chevron:'<path d="m9 6 6 6-6 6"/>',
    down:'<path d="m6 9 6 6 6-6"/>',
    left:'<path d="m15 6-6 6 6 6"/>',
    close:'<path d="m6.5 6.5 11 11m0-11-11 11"/>',
    check:'<path d="m5.5 12 4.3 4.4L18.5 7.5"/>',
    spark:'<path d="M12 3c.6 5.7 2.8 8 8 9-5.2.8-7.4 3-8 9-.7-6-2.9-8.2-8-9 5.1-1 7.3-3.3 8-9Z"/>',
    flag:'<path d="M6 21V4m0 0c4-3 7.3 3 12 0v9c-4.7 3-8-3-12 0"/>',
    leaf:'<path d="M5 18C1 10 8 4 20 4c0 12-6 18-13 14m-3 3c3-5 6.5-8.5 11-12"/>',
    edit:'<path d="m14.5 4.5 5 5M4 20l1.3-5.2L16.1 4c.9-.9 2.3-.8 3.2.1l.6.6c.9.9 1 2.3.1 3.2L9.2 18.7 4 20Z"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4.5 4.5"/>',
    shield:'<path d="M12 3 4.5 6v6c0 4.4 3 7.4 7.5 9 4.5-1.6 7.5-4.6 7.5-9V6L12 3Z"/><path d="m8.5 12 2.3 2.3 4.7-5"/>',
    moon:'<path d="M19.5 15.2A8.3 8.3 0 0 1 8.8 4.5 8.4 8.4 0 1 0 19.5 15.2Z"/>',
    sun:'<circle cx="12" cy="12" r="3.8"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
    system:'<rect x="3" y="4.5" width="18" height="12" rx="2.5"/><path d="M8 20h8m-4-3.5V20"/>',
    trash:'<path d="M4.5 7h15M9 7V4h6v3M6.5 7l.7 12c.1 1.1.7 1.5 1.8 1.5h6c1.1 0 1.7-.4 1.8-1.5l.7-12M10 11v5m4-5v5"/>',
    heart:'<path d="M12 20C7 16.8 3.5 13.4 3.5 9.7c0-5.5 6.1-7 8.5-2.6 2.4-4.4 8.5-2.9 8.5 2.6 0 3.7-3.5 7.1-8.5 10.3Z"/>',
    book:'<path d="M12 6c-3-2.2-6-2.2-9-.8V19c3-1.4 6-1.4 9 .8 3-2.2 6-2.2 9-.8V5.2c-3-1.4-6-1.4-9 .8Zm0 0v13.8"/>',
    badge:'<path d="m12 3 3 1.5 3.4.6.6 3.4 1.5 3-1.5 3-.6 3.4-3.4.6-3 1.5-3-1.5-3.4-.6-.6-3.4-1.5-3 1.5-3 .6-3.4L9 4.5 12 3Z"/><path d="m8.5 11.8 2.3 2.5 4.7-5"/>',
  };
  const icon = (name) => `<svg viewBox="${name === 'brand' ? '0 0 28 32' : '0 0 24 24'}" aria-hidden="true" focusable="false">${icons[name] || icons.spark}</svg>`;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const today = '2026-11-26';
  const tomorrow = '2026-11-27';
  const categories = ['Craft','Knowledge','Vitality','Creativity','Balance'];
  const initialTasks = [
    {id:'t1',title:'Shape the story for my portfolio',notes:'Start with the problem, then the process. One honest first draft is enough.',category:'Craft',due:today,priority:'high',estimate:45,xp:35,done:false},
    {id:'t2',title:'Read a chapter of The Creative Act',notes:'A little inspiration, away from the screen.',category:'Knowledge',due:today,priority:'normal',estimate:20,xp:20,done:false},
    {id:'t3',title:'Get outside for a little walk',notes:'No distance to hit. Just some fresh air.',category:'Vitality',due:today,priority:'normal',estimate:20,xp:20,done:false},
    {id:'t4',title:'Make one small improvement to my website',notes:'Choose one thing and let that be enough for today.',category:'Craft',due:today,priority:'high',estimate:30,xp:30,done:false},
    {id:'t5',title:'Clear a little space on my desk',notes:'A clearer corner for tomorrow.',category:'Balance',due:today,priority:'normal',estimate:10,xp:15,done:false},
    {id:'t6',title:'Save three ideas in my sketchbook',notes:'They do not have to be good ideas yet.',category:'Creativity',due:today,priority:'normal',estimate:20,xp:20,done:false},
    {id:'t7',title:'Finish the API security lesson',notes:'Take notes on the parts I want to try.',category:'Knowledge',due:tomorrow,priority:'high',estimate:45,xp:35,done:false},
    {id:'t8',title:'Sketch something just for fun',notes:'No outcome needed.',category:'Creativity',due:'',priority:'normal',estimate:20,xp:20,done:false},
    {id:'t9',title:'Five minutes of quiet before the day',notes:'A calm start counts too.',category:'Balance',due:today,priority:'normal',estimate:10,xp:10,done:true},
    {id:'t10',title:'Plan one thing that matters today',notes:'Choose a direction, not a whole new life.',category:'Craft',due:today,priority:'normal',estimate:20,xp:20,done:true},
    {id:'t11',title:'Water the plants',notes:'A little care for the space around me.',category:'Balance',due:today,priority:'normal',estimate:10,xp:10,done:true},
  ];
  const seedAttachments = {
    t1:[{url:'assets/portfolio-study.svg',name:'Portfolio direction.svg',alt:'Original portfolio layout study with forest and cream swatches and an editorial project page.'}],
    t2:[{url:'assets/notes-on-noticing.svg',name:'A few thoughts on noticing.svg',alt:'Original notebook-style image with gentle reminders to notice and collect small inspirations.'}],
    t3:[{url:'assets/a-little-outside.svg',name:'A little outside.svg',alt:'Original calming illustration of a riverside walk through layered green hills and pine trees.'}],
  };
  const initialFriends=[
    {id:'maya',name:'Maya Chen',handle:'mayamakes',initials:'MC',tone:'lavender',pet:'Pebble',bio:'Making useful things, with a little room for the unexpected.'},
    {id:'sam',name:'Sam Rivera',handle:'samtakesitsteady',initials:'SR',tone:'peach',pet:'Moss',bio:'A walk, a book, and a few small things worth making room for.'},
    {id:'linh',name:'Linh Tran',handle:'linhlearns',initials:'LT',tone:'green',pet:'Pip',bio:'Learning something new, one curious little step at a time.'},
  ];
  const initialRequests=[{id:'noah',name:'Noah Park',handle:'noahbuilds',initials:'NP',tone:'green',pet:'Fern',bio:'Building small things and learning as I go.'},{id:'iris',name:'Iris Lee',handle:'irisreads',initials:'IL',tone:'lavender',pet:'Wren',bio:'A little reading, a little growing.'}];
  const initialPosts=[
    {id:'p-maya',authorId:'maya',title:'A first draft I’m happy to share.',note:'A quieter direction for my portfolio. I kept one useful idea and let the rest wait. It feels good to see a little shape in it.',category:'Craft',time:'2 hours ago',cheers:4,files:[{...seedAttachments.t1[0],kind:'image',size:3000,type:'image/svg+xml'}]},
    {id:'p-sam',authorId:'sam',title:'Made a little room for outside.',note:'No distance to hit today. Just a riverside walk, some fresh air, and a good reason to put my phone away.',category:'Vitality',time:'4 hours ago',cheers:3,files:[{...seedAttachments.t3[0],kind:'image',size:1700,type:'image/svg+xml'}]},
    {id:'p-linh',authorId:'linh',title:'A few thoughts I wanted to keep.',note:'Finished a chapter and wrote down one thought that stayed with me. Small, but worth noticing.',category:'Knowledge',time:'Yesterday',cheers:5,files:[{...seedAttachments.t2[0],kind:'image',size:1600,type:'image/svg+xml'}]},
  ];
  const storeKey = 'grownkin-ui-demo-v1';
  const base = {tasks:initialTasks,xp:420,name:'Clover',theme:'green',mode:'light',reducedMotion:false,reflection:'',friends:initialFriends,requests:initialRequests,posts:initialPosts,muted:[]};
  let stored;
  try { stored = JSON.parse(localStorage.getItem(storeKey)); } catch { stored = null; }
  const state = Object.assign({}, base, stored && Array.isArray(stored.tasks) ? stored : {}, {page:'today',todayFilter:'all',taskFilter:'all',category:'all',search:'',completedOpen:true,week:0,floatCollapsed:false});
  state.todayLayout='list';state.taskLayout='posts';state.socialTab='feed';
  for(const [key,fallback] of [['friends',initialFriends],['requests',initialRequests],['posts',initialPosts],['muted',[]]])if(!Array.isArray(state[key]))state[key]=fallback;
  state.tasks.forEach(task=>{if(!Array.isArray(task.attachments))task.attachments=(seedAttachments[task.id]||[]).map(image=>({...image}));});
  const completedSeed=state.tasks.find(task=>task.id==='t10');
  if(completedSeed&&completedSeed.report===undefined)completedSeed.report={summary:'I chose one clear priority and made a small plan I could actually use.',reflection:'A short plan felt better than trying to plan a perfect day.',updated:'Earlier today',files:[{url:'assets/portfolio-study.svg',name:'My direction for today.svg',alt:'A quiet portfolio study used as inspiration for the day’s one priority.',kind:'image',type:'image/svg+xml',size:3000},{url:'assets/a-small-plan.txt',name:'A small plan.txt',kind:'file',type:'text/plain',size:340}]};
  if (!['green','lavender','peach','mono'].includes(state.theme)) state.theme='green';
  if (!['light','dark','system'].includes(state.mode)) state.mode='light';
  const main = document.getElementById('main');
  const dialogs = [...document.querySelectorAll('dialog')];
  const pending = new Set();
  let editingId = null;
  let detailId = null;
  let editorDraft = null;
  let reportDraft = null;
  let friendProfileId = null;
  let shareTaskId = null;
  let shareDraft = null;
  let sharePreview = false;
  let taskReturnPage = 'today';
  let taskReturnScroll = 0;
  let returnFocus = null;
  let toastTimer;
  let undoAction;
  let tourStep = 0;
  const persist = () => { try { localStorage.setItem(storeKey, JSON.stringify({tasks:state.tasks.map(task=>({...task,attachments:(task.attachments||[]).filter(image=>!image.session),report:task.report?{...task.report,files:(task.report.files||[]).filter(file=>!file.session)}:undefined})),xp:state.xp,name:state.name,theme:state.theme,mode:state.mode,reducedMotion:state.reducedMotion,reflection:state.reflection,friends:state.friends,requests:state.requests,posts:state.posts.map(post=>({...post,files:(post.files||[]).filter(file=>!file.session)})),muted:state.muted})); } catch { /* Demo remains usable without local storage. */ } };
  const labelDate = value => value === today ? 'Today' : value === tomorrow ? 'Tomorrow' : value ? new Intl.DateTimeFormat('en',{month:'short',day:'numeric'}).format(new Date(value+'T12:00:00')) : 'Whenever you like';
  const applyTheme = () => { document.documentElement.dataset.theme=state.theme; document.documentElement.dataset.mode=state.mode === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : state.mode; document.documentElement.dataset.reducedMotion=String(state.reducedMotion); };
  const fillIcons = root => root.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML=icon(el.dataset.icon); });
  const addButton = () => `<button class="primary-button" type="button" data-add aria-label="Add task">${icon('plus')}<span class="button-label">Add task</span></button>`;
  const header = (eyebrow,title,description,action='') => `<header class="page-header"><div class="page-heading-copy"><p class="eyebrow">${eyebrow}</p><h1 tabindex="-1">${title}</h1><p class="page-subtitle">${description}</p></div>${action}</header>`;
  const categoryIcon = category => ({Craft:'craft',Knowledge:'book',Vitality:'vitality',Creativity:'creativity',Balance:'balance'})[category]||'leaf';
  const categoryLabel = category => `<span class="category-label"><span class="category-icon ${escape(category.toLowerCase())}">${icon(categoryIcon(category))}</span>${escape(category)}</span>`;
  const priorityLabel = priority => `<span class="priority-label priority-${escape(priority||'normal')}" aria-label="Priority: ${priority==='high'?'high':priority==='low'?'low':'normal'}">${icon('priority-'+(priority||'normal'))}${priority==='high'?'In focus':priority==='low'?'Low':'Normal'}</span>`;
  const navItems = [{page:'today',label:'Today',icon:'today'},{page:'tasks',label:'All tasks',icon:'tasks'},{page:'pet',label:'My pet',icon:'placeholder'},{page:'growth',label:'Growth',icon:'growth'},{page:'friends',label:'Friends',icon:'friends'}];
  function renderNav() {
    const activePage=state.page.startsWith('task-')?taskReturnPage:state.page==='friend-profile'||state.page==='share'?'friends':state.page;
    document.getElementById('desktop-nav').innerHTML = navItems.map(item => `<button type="button" class="nav-item" data-page="${item.page}" ${activePage === item.page ? 'aria-current="page"' : ''}>${icon(item.icon)}<span class="nav-label">${item.label}</span>${item.page === 'today' ? `<span class="nav-count">${state.tasks.filter(t => !t.done && t.due === today).length}</span>` : ''}</button>`).join('');
    document.getElementById('bottom-nav').innerHTML = navItems.map(item => `<button type="button" data-page="${item.page}" ${activePage === item.page ? 'aria-current="page"' : ''}><span>${icon(item.icon)}</span><span>${item.page === 'tasks' ? 'Tasks' : item.label}</span></button>`).join('');
    document.querySelector('.sidebar-footer [data-page="settings"]').setAttribute('aria-current',state.page === 'settings' ? 'page' : 'false');
  }
  function renderFloat() {
    document.getElementById('floating-pet').innerHTML = state.page === 'pet' ? '' : `<div class="pet-float ${state.floatCollapsed || state.page.startsWith('task-') ? 'collapsed' : ''}"><button class="float-open" type="button" data-page="pet" aria-label="Open ${escape(state.name)}'s companion page"><span class="mini-placeholder">${icon('placeholder')}</span><span class="float-copy"><strong>${escape(state.name)}'s corner</strong><span>Level 3 · Growing with you</span><small>Say a little hello ${icon('arrow-right')}</small></span></button>${state.floatCollapsed ? '' : `<button type="button" class="float-collapse" data-collapse aria-label="Collapse companion shortcut"><span>${icon('close')}</span></button>`}</div>`;
  }
  function viewToggle(layout,context) {
    return `<div class="view-toggle" role="group" aria-label="${context==='today'?'Today':'All tasks'} layout"><button type="button" data-layout="list" data-layout-context="${context}" aria-pressed="${layout==='list'}">${icon('list')}List</button><button type="button" data-layout="posts" data-layout-context="${context}" aria-pressed="${layout==='posts'}">${icon('posts')}Posts</button></div>`;
  }
  function postCard(task) {
    const images=task.attachments||[];const busy=pending.has(task.id);
    return `<article class="task-post ${task.done?'is-completed':''}"><div class="post-meta">${categoryLabel(task.category)}${priorityLabel(task.priority)}<span class="meta-separator"></span><span>${labelDate(task.due)}</span><span class="post-private">${icon('shield')}Private</span></div><button type="button" class="post-title" data-edit="${escape(task.id)}">${escape(task.title)}</button>${task.notes?`<p class="post-excerpt">${escape(task.notes)}</p>`:''}${images.length?`<button type="button" class="post-image-button" data-edit="${escape(task.id)}" aria-label="Open ${escape(task.title)} and its ${images.length} attached image${images.length===1?'':'s'}"><span class="post-images" data-count="${images.length}">${images.slice(0,4).map(image=>`<img src="${escape(image.url)}" alt="${escape(image.alt||image.name)}" loading="lazy">`).join('')}</span></button>`:''}<div class="post-footer"><button type="button" class="post-complete ${task.done?'done':''}" data-complete-detail="${escape(task.id)}" ${busy?'disabled':''}>${icon(task.done?'check':'plus')}${busy?'Saving…':task.done?'Completed · Reopen':'Mark complete'}</button><span class="post-xp">${icon('spark')}${task.done?'':'+'}${task.xp} XP</span><button type="button" class="text-button post-open" data-edit="${escape(task.id)}">Open task ${icon('arrow-right')}</button></div></article>`;
  }
  function renderImageEditor() {
    const images=editorDraft?.attachments||[];
    return `<div class="attachment-editor"><div class="attachment-heading"><h3>Images <span class="optional">(optional)</span></h3><span>${images.length}/4</span></div><p class="attachment-help" id="image-help">A reference, a little inspiration, a glimpse of what you’re working on.</p><div class="editor-image-grid">${images.map((image,i)=>`<figure class="editor-image"><img src="${escape(image.url)}" alt="${escape(image.alt||image.name)}"><figcaption>${escape(image.name)}</figcaption><button type="button" class="icon-button image-remove" data-remove-image="${i}" aria-label="Remove ${escape(image.name)}">${icon('close')}</button></figure>`).join('')}</div>${images.length<4?`<label class="image-upload-zone"><input type="file" id="task-images" class="sr-only" accept="image/jpeg,image/png,image/webp,image/gif" multiple aria-describedby="image-help image-limit image-error"><span class="upload-mark">${icon('image')}</span><strong>${images.length?'Add another image':'Add a little visual context'}</strong><span>Choose images from your device</span></label>`:''}<p class="image-limit" id="image-limit">JPEG, PNG, WebP or GIF · Up to 4 images, 10 MB each.<br>Demo attachments stay in this browser session.</p><p class="field-error" id="image-error" role="alert" hidden></p></div>`;
  }
  function renderDetailImages(task) {
    const images=task.attachments||[];
    return images.length?`<section class="article-gallery" aria-label="${images.length} task image attachment${images.length===1?'':'s'}"><div class="attachment-heading"><h3>A little visual context</h3><span>${images.length} image${images.length===1?'':'s'}</span></div>${images.map(image=>`<figure><img src="${escape(image.url)}" alt="${escape(image.alt||image.name)}"><figcaption>${icon('image')}${escape(image.name)}</figcaption></figure>`).join('')}</section>`:'';
  }
  function captureEditorDraft() {
    if(!editorDraft||!document.getElementById('task-form'))return;
    editorDraft.title=document.getElementById('task-title').value;
    editorDraft.notes=document.getElementById('task-notes').value;
    editorDraft.category=document.getElementById('task-category').value;
    editorDraft.due=document.getElementById('task-due').value;
    editorDraft.priority=document.getElementById('task-priority').value;
    editorDraft.estimate=Number(document.getElementById('task-estimate').value);
  }
  function addTaskImages(files) {
    if(!editorDraft||!files.length)return;captureEditorDraft();
    const error=document.getElementById('image-error');const allowed=['image/jpeg','image/png','image/webp','image/gif'];
    const message=files.length+(editorDraft.attachments?.length||0)>4?'Choose up to four images for this task.':files.some(file=>!allowed.includes(file.type))?'Choose a JPEG, PNG, WebP or GIF image.':files.some(file=>file.size>10*1024*1024)?'That image is a little large. Choose images under 10 MB.':'';
    if(message){error.textContent=message;error.hidden=false;document.getElementById('task-images').value='';return;}
    editorDraft.attachments.push(...files.map(file=>({url:URL.createObjectURL(file),name:file.name,alt:file.name.replace(/\.[^.]+$/,''),session:true})));
    document.querySelector('.editor-attachments-slot').innerHTML=renderImageEditor();
    document.getElementById('announcement').textContent=`${editorDraft.attachments.length} image attachments. Your preview is ready.`;
  }
  function taskRow(task) {
    const busy=pending.has(task.id);
    return `<article class="task-row ${task.done ? 'is-done' : ''} ${busy ? 'is-pending' : ''}" ${busy ? 'aria-busy="true"' : ''} data-task-row="${escape(task.id)}"><label class="complete-control"><input type="checkbox" class="task-checkbox" data-complete="${escape(task.id)}" aria-label="${task.done ? 'Reopen' : 'Complete'} ${escape(task.title)}" ${task.done ? 'checked' : ''} ${busy ? 'disabled' : ''}>${icon('check')}</label><div class="task-main"><button type="button" class="task-title-button" data-edit="${escape(task.id)}">${escape(task.title)}</button><div class="task-meta">${categoryLabel(task.category)}<span class="meta-separator"></span><span ${task.due && task.due < today && !task.done ? 'class="overdue"' : ''}>${labelDate(task.due)}</span><span class="meta-separator duration-divider"></span><span class="duration-meta">${task.estimate} min</span>${task.attachments?.length?`<span class="attachment-meta">${icon('image')}${task.attachments.length}</span>`:''}${priorityLabel(task.priority)}</div></div><span class="task-xp">${icon('spark')}${task.done ? '' : '+'}${task.xp} XP</span><button type="button" class="icon-button task-open" data-edit="${escape(task.id)}" aria-label="Open details for ${escape(task.title)}">${icon('chevron')}</button></article>`;
  }
  function empty(title='A little breathing room.',description='Nothing here right now. Add a small step whenever you are ready.') {
    return `<div class="empty-state"><span>${icon('leaf')}</span><h3>${title}</h3><p>${description}</p><button class="text-button" type="button" data-add>${icon('plus')}Add a little step</button></div>`;
  }
  function renderToday() {
    const tasks=state.tasks.filter(task => task.due === today);
    const done=tasks.filter(task => task.done);
    let active=tasks.filter(task => !task.done);
    const focus=active.filter(task => task.priority === 'high');
    if(state.todayFilter==='focus') active=focus;
    if(state.todayFilter==='little') active=active.filter(task => task.priority!=='high');
    const percent=tasks.length ? done.length/tasks.length : 0;
    return `${header('THURSDAY, NOVEMBER 26','Let’s make today<br class="desktop-break"> a good one, Alex.','No need to do it all. Just a little of what matters.',addButton())}<section class="summary-strip" aria-label="Your progress today"><div class="summary-progress"><div class="progress-ring"><svg viewBox="0 0 70 70" aria-hidden="true"><circle cx="35" cy="35" r="29"/><circle cx="35" cy="35" r="29" stroke-dasharray="${percent*182.22} 182.22"/></svg><span class="ring-center">${done.length}/${tasks.length}</span></div><div><p class="summary-label">YOUR PACE TODAY</p><p class="summary-value">${done.length} little win${done.length===1?'':'s'} so far.</p><p class="summary-caption">Every step is a reason to feel good.</p></div></div><div class="summary-note"><span class="summary-note-icon">${icon('spark')}</span><div><p class="summary-value">A little growth, a little joy.</p><p class="summary-caption">${done.reduce((sum,t)=>sum+t.xp,0)} XP collected today. All at your own pace.</p></div></div></section><section aria-labelledby="today-tasks-title"><div class="list-heading"><div class="list-heading-left"><h3 id="today-tasks-title">Your next steps</h3><span class="subtle-count">${tasks.length-done.length}</span></div><div class="task-list-actions">${viewToggle(state.todayLayout,'today')}<button type="button" class="text-button" data-page="tasks">View all ${icon('arrow-right')}</button></div></div><div class="segmented-row" style="margin-bottom:15px" aria-label="Filter today's tasks"><button class="filter-chip ${state.todayFilter==='all'?'active':''}" type="button" data-today-filter="all" aria-pressed="${state.todayFilter==='all'}">All steps</button><button class="filter-chip ${state.todayFilter==='focus'?'active':''}" type="button" data-today-filter="focus" aria-pressed="${state.todayFilter==='focus'}">${icon('flag')}In focus <span>${focus.length}</span></button><button class="filter-chip ${state.todayFilter==='little'?'active':''}" type="button" data-today-filter="little" aria-pressed="${state.todayFilter==='little'}">Little things</button></div><div class="${state.todayLayout==='posts'?'task-post-list':'task-list'}">${active.length ? active.map(state.todayLayout==='posts'?postCard:taskRow).join('') : empty(state.todayFilter==='all'?'A little room to breathe.':'Nothing in this corner yet.','You can add a new step, or simply enjoy a little pause.')}</div></section><section class="completed-heading"><button type="button" class="section-toggle" data-toggle-completed aria-expanded="${state.completedOpen}">${icon('down')}A little already done <span class="subtle-count">${done.length}</span></button>${state.completedOpen && done.length ? `<div class="completed-list">${done.map(taskRow).join('')}</div>` : ''}</section>`;
  }
  function getFilteredTasks() {
    return state.tasks.filter(task => (state.taskFilter==='all' || (state.taskFilter==='active' ? !task.done : task.done)) && (state.category==='all' || task.category===state.category) && (task.title+' '+task.notes).toLowerCase().includes(state.search.toLowerCase()));
  }
  function renderTaskGroups() {
    const tasks=getFilteredTasks();
    if(!tasks.length) return empty('No steps found.','Try a different search, or make room for a new little step.');
    const groups=[['Today',t=>t.due===today],['Tomorrow',t=>t.due===tomorrow],['Another day',t=>t.due && t.due!==today && t.due!==tomorrow],['Whenever you like',t=>!t.due]];
    return groups.map(([label,filter])=>{const items=tasks.filter(filter);return items.length?`<section class="task-group"><h3 class="group-label">${label}<span class="subtle-count">${items.length}</span></h3><div class="${state.taskLayout==='posts'?'task-post-list':'task-list'}">${items.map(state.taskLayout==='posts'?postCard:taskRow).join('')}</div></section>`:'';}).join('');
  }
  function renderTasks() {
    return `${header('A PLACE FOR EVERY STEP','Everything, in its own time.','A clear space for the things you want to do.',addButton())}<div class="task-tools"><label class="search-field"><span class="sr-only">Search your tasks</span>${icon('search')}<input id="task-search" type="search" placeholder="Find a little step…" value="${escape(state.search)}" autocomplete="off"></label><label><span class="sr-only">Filter by category</span><select id="category-filter"><option value="all">All categories</option>${categories.map(c=>`<option ${state.category===c?'selected':''}>${c}</option>`).join('')}</select></label></div><div class="all-filter-bar"><div class="segmented-row" aria-label="Task status">${[['all','All steps'],['active','To do'],['done','Completed']].map(([value,label])=>`<button type="button" class="filter-chip ${state.taskFilter===value?'active':''}" data-task-filter="${value}" aria-pressed="${state.taskFilter===value}">${label}</button>`).join('')}</div><div class="task-list-actions"><span class="summary-caption" id="task-results-count">${getFilteredTasks().length} steps</span>${viewToggle(state.taskLayout,'tasks')}</div></div><div id="task-groups">${renderTaskGroups()}</div>`;
  }
  function renderPet() {
    const xp=Math.max(0,state.xp);
    const level=xp>=600?4:3;
    const next=xp>=600?1000:600;
    return `${header('YOUR LITTLE CORNER','Room for a little companion.','Growing with your real life. One kind little step at a time.')}<div class="pet-layout"><section aria-label="Your companion"><div class="habitat"><span class="habitat-speck one"></span><span class="habitat-speck two"></span><span class="habitat-speck three"></span><div class="habitat-placeholder"><div class="large-placeholder">${icon('placeholder')}</div><p class="placeholder-label">Pet placeholder</p></div><p class="habitat-note">A little someone will call this corner home.</p></div><div class="pet-name-row"><h2>${escape(state.name)}</h2><button type="button" class="icon-button" data-rename aria-label="Rename ${escape(state.name)}">${icon('edit')}</button></div><p class="pet-level">Sprout companion <span aria-hidden="true">·</span> Level ${level}</p><div class="xp-summary"><div class="xp-label"><strong>${xp} XP collected</strong><span>${next} XP to the next chapter</span></div><div class="progress-track" role="progressbar" aria-label="Companion progress" aria-valuemin="0" aria-valuemax="${next}" aria-valuenow="${Math.min(xp,next)}"><div class="progress-fill" style="width:${Math.min(xp/next*100,100)}%"></div></div><p class="xp-next">${Math.max(0,next-xp)} more XP until level ${level+1}. There’s no hurry.</p></div></section><aside class="pet-aside"><p class="eyebrow">A FRIEND ALONG THE WAY</p><h3>Your progress.<br>A little more visible.</h3><p>Your companion grows with the things you do in the real world. A little reminder that your effort counts.</p><div class="pet-principle">${icon('heart')}<span>No missed-day penalties.<br>Rest is part of growing, too.</span></div><div class="pet-principle">${icon('shield')}<span>Your own little world.<br>Private, unless you choose otherwise.</span></div></aside></div><section class="milestone-section"><h3>A few little milestones</h3><div class="milestones"><div class="milestone"><span class="milestone-icon">${icon('leaf')}</span><div><strong>The first step</strong><p>Your first little win</p></div></div><div class="milestone"><span class="milestone-icon">${icon('badge')}</span><div><strong>A little momentum</strong><p>Ten meaningful moments</p></div></div><div class="milestone locked"><span class="milestone-icon">${icon('spark')}</span><div><strong>A new chapter</strong><p>Something to grow into</p></div></div></div></section>`;
  }
  function renderGrowth() {
    const done=state.tasks.filter(t=>t.done && t.due===today);
    const values=state.week===0?[2,3,2,done.length,0,0,0]:[1,3,0,2,2,1,0];
    const total=values.reduce((sum,n)=>sum+n,0);
    const weekXP=state.week===0?180+done.reduce((sum,t)=>sum+t.xp,0):195;
    const weekControl=`<div class="week-control" aria-label="Select journal week"><button class="icon-button" type="button" data-week="-1" aria-label="Previous week" ${state.week===-1?'disabled':''}>${icon('left')}</button><span>${state.week===0?'Nov 23 – 29':'Nov 16 – 22'}</span><button class="icon-button" type="button" data-week="0" aria-label="Current week" ${state.week===0?'disabled':''}>${icon('chevron')}</button></div>`;
    return `${header('YOUR GROWTH JOURNAL','Look at how far you’ve come.','Real moments, small milestones. A story that’s yours.',weekControl)}<section class="journal-stats" aria-label="This week's growth"><div class="journal-stat"><strong>${total}<small>little wins</small></strong><p>Meaningful things you did</p></div><div class="journal-stat"><strong>${weekXP}<small>XP collected</small></strong><p>Little bits of growth</p></div><div class="journal-stat"><strong>${values.filter(v=>v>0).length}<small>active days</small></strong><p>Days you made a little room</p></div></section><figure class="growth-chart" aria-label="Completed tasks this week: ${['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map((day,i)=>day+' '+values[i]).join(', ')}"><div class="chart-heading"><h3>Little steps through the week</h3><p><span class="chart-legend"></span>Completed steps</p></div><div class="chart-bars">${values.map((n,i)=>`<div class="chart-column"><span class="chart-value">${n||'·'}</span><span class="chart-bar ${i===3&&state.week===0?'current':''}" style="height:${n ? 17+n*23 : 3}px" aria-hidden="true"></span></div>`).join('')}</div><div class="chart-days">${['M','T','W','T','F','S','S'].map((day,i)=>`<span class="${i===3&&state.week===0?'current':''}">${day}${i===3&&state.week===0?' <span class="sr-only">Today</span>':''}</span>`).join('')}</div><figcaption class="chart-caption">Every week has its own rhythm. A quieter day is still part of the story.</figcaption></figure><div class="growth-bottom"><section><h3>Where you made room</h3>${[['Craft',40],['Knowledge',25],['Balance',20],['Vitality',15]].map(([category,amount])=>`<div class="category-progress">${categoryLabel(category)}<div class="progress-track"><div class="progress-fill" style="width:${amount}%"></div></div><strong>${amount}%</strong></div>`).join('')}</section><section class="reflection-note"><p class="eyebrow">A MOMENT TO YOURSELF</p><h3>What felt good this week?</h3><label><span class="sr-only">Your personal weekly reflection</span><textarea id="reflection" maxlength="1000" placeholder="A small win, a quiet moment, something you learned…">${escape(state.reflection)}</textarea></label><button class="text-button" type="button" data-save-reflection>Keep this thought ${icon('arrow-right')}</button></section></div>`;
  }
  function socialPost(post,preview=false) {
    const person=post.authorId==='me'?{name:'Alex Morgan',initials:'A',handle:'alex',tone:'green'}:state.friends.find(friend=>friend.id===post.authorId);
    if(!person)return '';
    const files=post.files||[];const images=files.filter(file=>file.kind==='image');const docs=files.filter(file=>file.kind!=='image');
    return `<article class="social-post"><div class="social-author"><button type="button" class="social-person" ${post.authorId!=='me'&&!preview?`data-friend-profile="${escape(post.authorId)}"`:''} aria-label="${escape(person.name)}${post.authorId!=='me'?' shared profile':''}"><span class="friend-avatar ${escape(person.tone||'green')}">${escape(person.initials)}</span><span><strong>${escape(person.name)}</strong><small>@${escape(person.handle)}</small></span></button><span class="social-time">${escape(preview?'Preview':post.time||'Just now')}</span>${post.authorId==='me'&&!preview?`<button type="button" class="icon-button" data-delete-post="${escape(post.id)}" aria-label="Delete your shared achievement">${icon('trash')}</button>`:''}</div><div class="social-post-content"><div class="social-audience">${icon('friends')}Friends only ${post.category?`<span class="meta-separator"></span>${categoryLabel(post.category)}`:''}</div><h3>${escape(post.title)}</h3>${post.note?`<p class="social-post-note">${escape(post.note).replace(/\n/g,'<br>')}</p>`:''}${images.length?`<div class="post-images social-images" data-count="${images.length}">${images.map(image=>`<img src="${escape(image.url)}" alt="${escape(image.alt||image.name)}" loading="lazy">`).join('')}</div>`:''}${docs.length?`<div class="social-files">${docs.map(file=>reportFile(file)).join('')}</div>`:''}<div class="social-post-footer">${preview?`<span>${icon('shield')}Only this preview will be shared.</span>`:`<button type="button" class="cheer-button ${post.cheered?'cheered':''}" data-cheer="${escape(post.id)}" aria-pressed="${Boolean(post.cheered)}" aria-label="${post.cheered?'Remove encouragement':'Send encouragement'}">${icon('heart')}${post.cheered?'A little encouragement':'Cheer them on'}<span>${(post.cheers||0)+(post.cheered?1:0)}</span></button>`}</div></div></article>`;
  }
  function friendCard(friend) {
    return `<article class="friend-directory-row"><button type="button" class="social-person" data-friend-profile="${escape(friend.id)}"><span class="friend-avatar ${escape(friend.tone||'green')}">${escape(friend.initials)}</span><span><strong>${escape(friend.name)}</strong><small>@${escape(friend.handle)}</small><p>${escape(friend.bio||'A little space to grow.')}</p></span></button><button type="button" class="icon-button" data-friend-profile="${escape(friend.id)}" aria-label="Visit ${escape(friend.name)}'s shared profile">${icon('chevron')}</button></article>`;
  }
  function renderFriends() {
    const incoming=state.requests.filter(request=>!request.outgoing);
    const tabs=`<div class="social-tabs" role="group" aria-label="Friends section">${[['feed','Feed',''],['friends','Friends',state.friends.length],['requests','Requests',incoming.length||'']].map(([value,label,count])=>`<button type="button" data-social-tab="${value}" aria-pressed="${state.socialTab===value}">${label}${count!==''?`<span>${count}</span>`:''}</button>`).join('')}</div>`;
    let content='';
    if(state.socialTab==='feed'){
      const visible=state.posts.filter(post=>post.authorId==='me'||(state.friends.some(friend=>friend.id===post.authorId)&&!state.muted.includes(post.authorId)));
      content=`<div class="friends-feed-layout"><section class="friends-feed" aria-label="Shared achievements"><div class="feed-intro">${icon('shield')}A small circle. Only moments you choose to share.</div>${visible.length?visible.map(post=>socialPost(post)).join(''):'<div class="social-empty"><h3>A quiet little corner.</h3><p>Achievements shared by your friends will appear here.</p></div>'}</section><aside class="friends-feed-aside"><p class="eyebrow">YOUR LITTLE CIRCLE</p>${state.friends.slice(0,4).map(friend=>`<button type="button" class="aside-friend" data-friend-profile="${escape(friend.id)}"><span class="friend-avatar ${escape(friend.tone||'green')}">${escape(friend.initials)}</span><span><strong>${escape(friend.name)}</strong><small>Visit their little corner</small></span></button>`).join('')}<button type="button" class="text-button" data-social-tab="friends">See your friends ${icon('arrow-right')}</button><div class="circle-note">${icon('heart')}<p>Some things feel even better when a friend sees them. Share a little, keep the rest yours.</p></div></aside></div>`;
    }else if(state.socialTab==='friends'){
      content=`<section class="friend-directory"><div class="social-section-heading"><h3>Your little circle <span class="subtle-count">${state.friends.length}</span></h3><button type="button" class="text-button" data-social-tab="requests">${icon('user-plus')}Add a friend</button></div>${state.friends.length?state.friends.map(friendCard).join(''):'<div class="social-empty"><p>A good place for a small circle of people you trust.</p></div>'}<p class="social-privacy-foot">${icon('shield')}Being friends never gives access to private tasks or reports.</p></section>`;
    }else{
      content=`<section class="friend-requests"><form id="friend-request-form" class="add-friend-form"><h3>A familiar name, a little invitation.</h3><p>Invite someone by their handle. No contact uploads, no strangers’ feed.</p><label class="field">Friend’s handle<div class="handle-input"><input id="friend-handle" maxlength="25" autocomplete="off" placeholder="@someoneyouknow" aria-describedby="friend-request-error"><button class="primary-button" type="submit">Send request ${icon('arrow-right')}</button></div></label><p id="friend-request-error" class="field-error" role="alert" hidden></p><p class="image-limit">Local demo invitations only. No message is sent.</p></form><h3 class="requests-heading">Waiting to say hello <span class="subtle-count">${incoming.length}</span></h3>${incoming.length?incoming.map(request=>`<article class="friend-request-row"><div class="social-person"><span class="friend-avatar ${escape(request.tone||'green')}">${escape(request.initials)}</span><span><strong>${escape(request.name)}</strong><small>@${escape(request.handle)}</small></span></div><div class="request-actions"><button type="button" class="secondary-button" data-decline-request="${escape(request.id)}">Decline</button><button type="button" class="primary-button" data-accept-request="${escape(request.id)}">Accept</button></div></article>`).join(''):'<p class="attachment-help">No new requests. A little breathing room.</p>'}${state.requests.some(request=>request.outgoing)?`<h3 class="requests-heading">Your little invitations</h3>${state.requests.filter(request=>request.outgoing).map(request=>`<article class="friend-request-row"><div class="social-person"><span class="friend-avatar">${escape(request.initials)}</span><span><strong>@${escape(request.handle)}</strong><small>Request sent in this demo</small></span></div><button type="button" class="text-button" data-decline-request="${escape(request.id)}">Cancel request</button></article>`).join('')}`:''}</section>`;
    }
    return `${header('YOUR FRIENDS’ LITTLE WINS','Good things, shared quietly.','A small circle of friends. A little encouragement along the way.',`<button type="button" class="secondary-button friends-header-action" data-social-tab="requests">${icon('user-plus')}Find a friend</button>`)}${tabs}${content}`;
  }
  function renderFriendProfile() {
    const friend=state.friends.find(person=>person.id===friendProfileId);if(!friend)return `<div class="social-empty"><h2>This little corner is private.</h2><button type="button" class="text-button" data-page="friends">Back to friends</button></div>`;
    const shared=state.posts.filter(post=>post.authorId===friend.id);
    return `<div class="task-page-top"><button type="button" class="text-button task-back" data-page="friends">${icon('left')}Back to friends</button><span class="friend-connected">${icon('friends')}Friends</span></div><header class="friend-profile-header"><span class="friend-avatar ${escape(friend.tone||'green')}">${escape(friend.initials)}</span><div><p class="eyebrow">A FRIEND’S LITTLE CORNER</p><h1 tabindex="-1">${escape(friend.name)}</h1><p>@${escape(friend.handle)}</p></div></header><p class="friend-profile-bio">${escape(friend.bio||'A little space to grow, one step at a time.')}</p><div class="friend-profile-layout"><section class="friend-shared-moments"><div class="social-section-heading"><h3>Moments they chose to share</h3><span class="subtle-count">${shared.length}</span></div>${shared.length?shared.map(post=>socialPost(post)).join(''):'<p class="attachment-help">No shared moments yet. Their private tasks stay private.</p>'}</section><aside class="friend-companion"><div class="friend-pet-placeholder">${icon('placeholder')}<span>Pet placeholder</span></div><h3>${escape(friend.pet||'Their companion')}</h3><p>A little companion, shared with friends.<br>Only this chosen view is visible.</p><div class="friend-profile-actions"><button type="button" class="secondary-button" data-mute-friend="${escape(friend.id)}">${state.muted.includes(friend.id)?'Unmute updates':'Mute updates'}</button><button type="button" class="text-button" data-remove-friend="${escape(friend.id)}">Remove friend</button></div><p class="image-limit">No private task lists, completion reports or journal details are shown.</p></aside></div>`;
  }
  function startShare(id) {
    const task=state.tasks.find(task=>task.id===id);if(!task?.done)return;
    shareTaskId=id;sharePreview=false;shareDraft={title:'A little win to celebrate.',note:'',selected:[]};
    state.page='share';render(true);window.scrollTo({top:0,behavior:'instant'});main.querySelector('h1')?.focus({preventScroll:true});
  }
  function captureShareDraft() {
    if(!shareDraft||!document.getElementById('share-title'))return;
    shareDraft.title=document.getElementById('share-title').value;
    shareDraft.note=document.getElementById('share-note').value;
    shareDraft.selected=[...document.querySelectorAll('[data-share-evidence]:checked')].map(input=>Number(input.dataset.shareEvidence));
  }
  function shareSnapshot() {
    const task=state.tasks.find(task=>task.id===shareTaskId);const files=task?.report?.files||[];
    return {authorId:'me',title:shareDraft.title.trim(),note:shareDraft.note.trim(),category:task?.category||'',files:shareDraft.selected.map(index=>files[index]).filter(Boolean).map(file=>({...file})),cheers:0,time:'Just now'};
  }
  function renderShare() {
    const task=state.tasks.find(task=>task.id===shareTaskId);if(!task)return empty();
    if(sharePreview){
      return `<div class="task-page-top"><button type="button" class="text-button task-back" data-share-back>${icon('left')}Keep editing</button><div class="task-page-actions"><button type="button" class="primary-button" data-publish-achievement>${icon('share')}Publish to friends</button></div></div>${header('ONE LAST LITTLE LOOK','Only what you choose.','This is exactly what your friends will see. Your private task and report stay private.')}<div class="share-preview-wrap"><div class="share-preview-audience">${icon('friends')}Friends only <span>${state.friends.length} people in your little circle</span></div><div class="share-preview-shell">${socialPost({...shareSnapshot(),id:'preview'},true)}</div><p class="share-privacy-note">${icon('shield')}A separate copy will be shared. Later edits to your private task or report will not change this post.</p></div>`;
    }
    const files=task.report?.files||[];
    return `<form id="share-form" novalidate><div class="task-page-top"><button type="button" class="text-button task-back" data-share-back>${icon('left')}Back to task</button><div class="task-page-actions"><button type="submit" class="primary-button">Preview with friends ${icon('arrow-right')}</button></div></div>${header('A LITTLE WIN, SHARED ON PURPOSE','Something worth a little hello.','Choose your words and exactly what to include. Nothing is shared until you publish.')}<div class="task-editor-body"><section class="share-editor"><div class="share-source"><span>${icon('shield')}Your private source</span><strong>${escape(task.title)}</strong><p>This title, your notes and completion report are not automatically copied into your post.</p></div><label class="field">A title for your little win<input id="share-title" maxlength="160" required value="${escape(shareDraft.title)}" aria-describedby="share-error"></label><p class="field-error" id="share-error" role="alert" hidden>Give your shared achievement a title.</p><label class="field">A few words for your friends <span class="optional">(optional)</span><textarea id="share-note" rows="5" maxlength="1200" placeholder="Say just what you want them to know.">${escape(shareDraft.note)}</textarea></label><section class="share-evidence"><div class="attachment-heading"><h3>Choose what to include</h3><span id="share-selected-count">${shareDraft.selected.length} selected</span></div><p class="attachment-help">Select individual report images or files. Everything starts unselected.</p>${files.length?`<div class="share-evidence-list">${files.map((file,index)=>`<label class="share-file-option"><input type="checkbox" data-share-evidence="${index}" aria-label="Include ${escape(file.name)} in shared achievement" ${shareDraft.selected.includes(index)?'checked':''}>${file.kind==='image'?`<img src="${escape(file.url)}" alt="${escape(file.alt||file.name)}">`:`<span class="share-file-icon">${icon('file')}</span>`}<span><strong>${escape(file.name)}</strong><small>${fileSize(file.size)} · ${file.kind==='image'?'Image':'File'} from your private report</small></span></label>`).join('')}</div>`:'<p class="no-share-files">No report files to include. You can still share a few words, or add files to your private report first.</p>'}</section></section><aside class="share-aside"><h3>Your little circle</h3><div class="share-audience-fixed">${icon('friends')}<div><strong>Friends only</strong><span>${state.friends.length} people you’ve connected with</span></div></div><p>No public discovery. No task notes, private reflections or unselected files.</p><div class="share-steps"><span><b>1</b>Choose your words & files</span><span><b>2</b>Check the exact preview</span><span><b>3</b>Publish when it feels right</span></div><p class="image-limit">This prototype publishes only to the local demo feed.</p></aside></div></form>`;
  }
  function publishAchievement() {
    if(!sharePreview||!shareDraft)return;
    const post=shareSnapshot();if(!post.title)return;
    state.posts.unshift({...post,id:'p-'+Date.now().toString(36)});
    persist();shareDraft=null;sharePreview=false;state.socialTab='feed';go('friends');toast('A little win, shared with your friends in this demo.');
  }
  function renderSettings() {
    return `${header('YOUR SPACE, YOUR PACE','Make yourself at home.','A few little choices to make this space feel like you.')}<div class="settings-container"><div class="settings-profile"><span class="avatar">A</span><div><strong>Alex Morgan</strong><p>alex@example.com <span aria-hidden="true">·</span> Demo profile</p></div></div><section class="settings-section"><h3>A color that feels like you</h3><p class="settings-description">A little change of scenery, whenever you like.</p><div class="theme-options" aria-label="Choose your color theme">${[['green','Forest','#719476'],['lavender','Lavender','#b299c8'],['peach','Peach','#dda685'],['mono','Black & white','#363636']].map(([theme,label,color])=>`<button type="button" class="theme-option" data-theme-choice="${theme}" aria-pressed="${state.theme===theme}"><span class="theme-swatch" style="--swatch:${color}"></span>${label}${state.theme===theme?icon('check'):''}</button>`).join('')}</div></section><section class="settings-section"><h3>Settle in</h3><div class="setting-row"><div><h3>Light, dark, or a little of both</h3><p>Choose your lighting. System follows your device.</p></div><div class="mode-options" aria-label="Color mode">${[['light','sun','Light mode'],['dark','moon','Dark mode'],['system','system','Follow system']].map(([mode,name,label])=>`<button type="button" data-mode-choice="${mode}" aria-label="${label}" aria-pressed="${state.mode===mode}" title="${label}">${icon(name)}</button>`).join('')}</div></div><div class="setting-row"><div><h3>A quieter kind of motion</h3><p>Keep things still and gentle. Your device’s reduced-motion setting is always respected.</p></div><label class="switch"><input type="checkbox" id="reduce-motion" aria-label="Reduce motion" ${state.reducedMotion?'checked':''}><span></span></label></div><div class="setting-row"><div><h3>A little introduction</h3><p>Find your way around your personal space.</p></div><button type="button" class="text-button" data-tour>Take a look ${icon('arrow-right')}</button></div></section><div class="privacy-note">${icon('shield')}<div><strong>Just your own little corner.</strong><p>Private by default. This demo uses fictional tasks and saves changes only in this browser.</p></div></div></div>`;
  }
  let openSelectMenu = null;
  const selectLabels = {'task-category':'Category','task-priority':'Priority','task-estimate':'Time in mind','category-filter':'Filter by category'};
  function selectOptionIcon(select,value) {
    if(select.id==='task-category'||select.id==='category-filter')return value==='all'?'tasks':categoryIcon(value);
    if(select.id==='task-priority')return 'priority-'+value;
    return 'clock';
  }
  function updateSelectTrigger(select) {
    const trigger=document.getElementById(select.id+'-trigger');if(!trigger)return;
    const option=select.selectedOptions[0];const text=option?.textContent||'';
    trigger.querySelector('.custom-select-value').innerHTML=`${icon(selectOptionIcon(select,select.value))}<span id="${select.id}-value">${escape(text)}</span>`;
    trigger.setAttribute('aria-label',`${selectLabels[select.id]||'Select'}: ${text}`);
  }
  function closeSelectMenu(restoreFocus=false) {
    if(!openSelectMenu)return;const menu=openSelectMenu;openSelectMenu=null;
    menu.popup.remove();menu.trigger.setAttribute('aria-expanded','false');
    if(restoreFocus&&menu.trigger.isConnected)menu.trigger.focus({preventScroll:true});
  }
  function positionSelectMenu() {
    const menu=openSelectMenu;if(!menu)return;
    if(!menu.trigger.isConnected){closeSelectMenu();return;}
    const rect=menu.trigger.getBoundingClientRect();const viewport=window.visualViewport;
    const height=viewport?.height||window.innerHeight;const width=viewport?.width||window.innerWidth;const topBound=viewport?.offsetTop||0;const bottomBound=topBound+height;
    const below=bottomBound-rect.bottom-12;const above=rect.top-topBound-12;
    const desired=Math.min(320,menu.options.length*48+16);const upward=below<Math.min(desired,200)&&above>below;
    const available=Math.max(64,Math.min(320,upward?above-8:below-8,height-24));
    const popupWidth=Math.min(Math.max(rect.width,240),width-24);
    menu.popup.style.width=popupWidth+'px';menu.popup.style.maxHeight=available+'px';
    menu.popup.style.left=Math.max(12,Math.min(rect.left,width-popupWidth-12))+'px';
    const popupHeight=menu.popup.getBoundingClientRect().height;
    menu.popup.style.top=Math.max(topBound+12,Math.min(upward?rect.top-popupHeight-8:rect.bottom+8,bottomBound-popupHeight-12))+'px';
    menu.popup.dataset.direction=upward?'up':'down';
  }
  function focusSelectOption(index) {
    const menu=openSelectMenu;if(!menu)return;
    menu.active=Math.max(0,Math.min(index,menu.options.length-1));
    menu.buttons.forEach((button,i)=>button.classList.toggle('is-active',i===menu.active));
    const button=menu.buttons[menu.active];button?.focus({preventScroll:true});button?.scrollIntoView({block:'nearest'});
  }
  function chooseSelectOption(index) {
    const menu=openSelectMenu;if(!menu)return;
    const option=menu.options[index];if(!option)return;
    menu.select.value=option.value;updateSelectTrigger(menu.select);closeSelectMenu(true);
    menu.select.dispatchEvent(new Event('change',{bubbles:true}));
  }
  function openSelect(select,trigger) {
    if(openSelectMenu?.trigger===trigger){closeSelectMenu(true);return;}
    closeSelectMenu();
    const options=[...select.options].filter(option=>!option.disabled);if(!options.length)return;
    const popup=document.createElement('div');popup.className='custom-select-menu';popup.id=select.id+'-listbox';popup.setAttribute('role','listbox');popup.setAttribute('aria-label',selectLabels[select.id]||'Choose an option');
    popup.innerHTML=options.map((option,index)=>`<button type="button" role="option" id="${select.id}-option-${index}" aria-selected="${option.value===select.value}" tabindex="-1" data-option-index="${index}"><span class="select-option-icon">${icon(selectOptionIcon(select,option.value))}</span><span class="select-option-text">${escape(option.textContent)}</span><span class="select-option-check">${option.value===select.value?icon('check'):''}</span></button>`).join('');
    document.body.append(popup);trigger.setAttribute('aria-expanded','true');
    openSelectMenu={select,trigger,popup,options,buttons:[...popup.querySelectorAll('[role="option"]')],active:Math.max(0,options.findIndex(option=>option.value===select.value)),typed:'',lastTyped:0};
    popup.addEventListener('click',event=>{const option=event.target.closest('[data-option-index]');if(!option)return;event.preventDefault();event.stopPropagation();chooseSelectOption(Number(option.dataset.optionIndex));});
    popup.addEventListener('keydown',event=>{
      const menu=openSelectMenu;if(!menu)return;
      if(['ArrowDown','ArrowUp','Home','End','Enter',' ','Escape','Tab'].includes(event.key)){event.preventDefault();event.stopPropagation();}
      if(event.key==='ArrowDown')focusSelectOption((menu.active+1)%menu.options.length);
      else if(event.key==='ArrowUp')focusSelectOption((menu.active-1+menu.options.length)%menu.options.length);
      else if(event.key==='Home')focusSelectOption(0);
      else if(event.key==='End')focusSelectOption(menu.options.length-1);
      else if(event.key==='Enter'||event.key===' ')chooseSelectOption(menu.active);
      else if(event.key==='Escape')closeSelectMenu(true);
      else if(event.key==='Tab'){
        const tabbables=[...document.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex="0"]')].filter(element=>element.tabIndex>=0&&element.getClientRects().length&&!element.closest('.custom-select-menu'));
        const index=tabbables.indexOf(menu.trigger);const target=tabbables[index+(event.shiftKey?-1:1)];closeSelectMenu(true);target?.focus();
      }else if(event.key.length===1&&!event.ctrlKey&&!event.metaKey&&!event.altKey){
        const now=Date.now();menu.typed=now-menu.lastTyped>700?event.key.toLowerCase():menu.typed+event.key.toLowerCase();menu.lastTyped=now;
        const index=menu.options.findIndex(option=>option.textContent.toLowerCase().startsWith(menu.typed));if(index>=0)focusSelectOption(index);
      }
    });
    positionSelectMenu();focusSelectOption(openSelectMenu.active);
  }
  function enhanceSelects() {
    main.querySelectorAll('select').forEach(select=>{
      if(select.dataset.customized)return;select.dataset.customized='true';select.hidden=true;select.tabIndex=-1;select.setAttribute('aria-hidden','true');
      const wrapper=document.createElement('div');wrapper.className='custom-select';
      const trigger=document.createElement('button');trigger.type='button';trigger.id=select.id+'-trigger';trigger.className='custom-select-trigger';trigger.disabled=select.disabled;trigger.setAttribute('aria-haspopup','listbox');trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls',select.id+'-listbox');
      trigger.innerHTML=`<span class="custom-select-value"></span><span class="custom-select-chevron">${icon('down')}</span>`;
      select.insertAdjacentElement('afterend',wrapper);wrapper.append(trigger);updateSelectTrigger(select);
      trigger.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();openSelect(select,trigger);});
      trigger.addEventListener('keydown',event=>{if(['ArrowDown','ArrowUp','Enter',' '].includes(event.key)){event.preventDefault();event.stopPropagation();openSelect(select,trigger);}else if(event.key==='Escape')closeSelectMenu(true);});
      select.addEventListener('change',()=>updateSelectTrigger(select));
    });
  }
  document.addEventListener('pointerdown',event=>{const menu=openSelectMenu;if(menu&&!menu.popup.contains(event.target)&&!menu.trigger.contains(event.target))closeSelectMenu();});
  document.addEventListener('scroll',event=>{if(openSelectMenu&&!openSelectMenu.popup.contains(event.target))positionSelectMenu();},{capture:true,passive:true});
  window.addEventListener('resize',positionSelectMenu);
  window.visualViewport?.addEventListener('resize',positionSelectMenu);
  function render(animate=false) {
    closeSelectMenu();
    const pages={today:renderToday,tasks:renderTasks,pet:renderPet,growth:renderGrowth,settings:renderSettings,'task-new':renderTaskEditor,'task-edit':renderTaskEditor,'task-detail':renderTaskDetail,'task-report':renderReport,friends:renderFriends,'friend-profile':renderFriendProfile,share:renderShare};
    main.innerHTML=`<div class="${animate?'page-enter':''}">${pages[state.page]()}</div>`;
    renderNav();renderFloat();enhanceSelects();document.body.dataset.page=state.page;
    document.title=`${({'today':'Today','tasks':'All tasks','pet':'My pet','growth':'Growth journal','settings':'Settings','task-new':'New task','task-edit':'Edit task','task-detail':'Task details','task-report':'Completion report','friends':'Friends','friend-profile':'Friend’s shared profile','share':'Share an achievement'})[state.page]} - Grownkin`;
  }
  function go(page) {
    if(!['today','tasks','pet','growth','settings','friends'].includes(page))return;
    state.page=page;render(true);window.scrollTo({top:0,behavior:'instant'});main.querySelector('h1')?.focus({preventScroll:true});
  }
  function toast(message,undo=null) {
    clearTimeout(toastTimer);undoAction=undo;
    const el=document.getElementById('toast');el.innerHTML=`<span class="toast-copy">${escape(message)}</span>${undo?'<button type="button" data-undo>Undo</button>':''}`;el.classList.add('show');
    toastTimer=setTimeout(()=>{el.classList.remove('show');undoAction=null;},6500);
  }
  function openDialog(dialog,focusSelector=null) {
    returnFocus=document.activeElement;dialog.showModal();document.body.classList.add('has-dialog');
    if(focusSelector)requestAnimationFrame(()=>dialog.querySelector(focusSelector)?.focus());
  }
  function closeDialog(dialog) { dialog.close(); }
  dialogs.forEach(dialog=>{
    dialog.addEventListener('close',()=>{document.body.classList.remove('has-dialog');const focus=returnFocus?.isConnected?returnFocus:main.querySelector('h1');focus?.focus({preventScroll:true});});
    dialog.addEventListener('cancel',event=>{event.preventDefault();closeDialog(dialog);});
    dialog.addEventListener('keydown',event=>{
      if(event.key!=='Tab')return;
      const items=[...dialog.querySelectorAll('button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex="0"]')].filter(el=>!el.hidden&&el.getClientRects().length);
      const first=items[0],last=items[items.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
      if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
    });
  });
  const xpForEstimate = estimate => Math.min(50,Math.round((Number(estimate)+15)/5)*5);
  function captureTaskOrigin() {
    if (state.page === 'today' || state.page === 'tasks') {
      taskReturnPage=state.page;taskReturnScroll=window.scrollY;
    }
  }
  function returnToTasks() {
    editingId=null;editorDraft=null;state.page=taskReturnPage;render(true);
    requestAnimationFrame(()=>{window.scrollTo({top:taskReturnScroll,behavior:'instant'});main.querySelector('h1')?.focus({preventScroll:true});});
  }
  function openTask(id=null) {
    captureTaskOrigin();
    if(!id){startEditor();return;}
    if(!state.tasks.some(t=>t.id===id))return;
    detailId=id;editingId=null;state.page='task-detail';render(true);window.scrollTo({top:0,behavior:'instant'});main.querySelector('h1')?.focus({preventScroll:true});
  }
  function startEditor(id=null) {
    captureTaskOrigin();const task=state.tasks.find(t=>t.id===id);editingId=task?.id||null;
    editorDraft=task?{...task,attachments:(task.attachments||[]).map(image=>({...image}))}:{attachments:[],title:'',notes:'',category:'Craft',due:today,priority:'normal',estimate:20};
    state.page=task?'task-edit':'task-new';render(true);window.scrollTo({top:0,behavior:'instant'});document.getElementById('task-title')?.focus({preventScroll:true});
  }
  function taskBackButton() {
    return `<button type="button" class="text-button task-back" data-task-back>${icon('left')}<span>Back to ${taskReturnPage==='today'?'Today':'tasks'}</span></button>`;
  }
  function renderTaskEditor() {
    const draft=editorDraft;const editing=Boolean(editingId);
    return `<form id="task-form" novalidate><div class="task-page-top">${taskBackButton()}<div class="task-page-actions"><button type="button" class="secondary-button" data-cancel-editor>Cancel</button><button type="submit" class="primary-button">${editing?'Save changes':'Add task'}${icon('check')}</button></div></div>${header(editing?'YOUR LITTLE STEP':'MAKE ROOM FOR A LITTLE STEP',editing?'A little more detail.':'What would you like to do?','A thought, a plan, something you want to make room for.')}<div class="task-editor-body"><section class="task-editor-content" aria-label="Task content"><label class="field">Task name<input id="task-title" name="title" required maxlength="160" value="${escape(draft.title)}" placeholder="Give this little step a name" autocomplete="off" aria-describedby="task-error"></label><p id="task-error" class="field-error" hidden>A little step needs a name. Add a task title.</p><label class="field">The story behind it <span class="optional">(optional)</span><textarea id="task-notes" name="notes" rows="8" maxlength="2000" placeholder="An idea to explore, a few things to remember, or why this matters to you.">${escape(draft.notes)}</textarea></label><div class="editor-attachments-slot">${renderImageEditor()}</div></section><aside class="task-editor-attributes" aria-label="Task attributes"><h3>The little details</h3><label class="field"><span class="field-label-with-icon"><span id="selected-category-icon">${icon(categoryIcon(draft.category))}</span>Category</span><select id="task-category" name="category">${categories.map(c=>`<option ${draft.category===c?'selected':''}>${c}</option>`).join('')}</select></label><label class="field">When<input type="date" id="task-due" name="due" value="${escape(draft.due)}"></label><label class="field"><span class="field-label-with-icon"><span id="selected-priority-icon">${icon('priority-'+draft.priority)}</span>Priority</span><select id="task-priority" name="priority"><option value="low" ${draft.priority==='low'?'selected':''}>Low priority</option><option value="normal" ${draft.priority==='normal'?'selected':''}>A little step</option><option value="high" ${draft.priority==='high'?'selected':''}>In focus</option></select></label><label class="field">Time in mind<select id="task-estimate" name="estimate">${[10,20,30,45,60].map(n=>`<option value="${n}" ${Number(draft.estimate)===n?'selected':''}>${n===60?'About an hour':`About ${n} minutes`}</option>`).join('')}</select></label><div class="editor-reward">${icon('spark')}<div><strong id="form-xp">+${draft.xp||xpForEstimate(draft.estimate)} XP</strong><p>A little growth when you’re done.<br>Illustrative demo rewards.</p></div></div><div class="editor-private">${icon('shield')}<span>Just for you.<br>Every task starts private.</span></div></aside></div></form>`;
  }
  function renderTaskDetail() {
    const task=state.tasks.find(t=>t.id===detailId);if(!task)return empty('A little more space.','This task is no longer in your space.');
    return `<div class="task-page-top">${taskBackButton()}<div class="task-page-actions"><button type="button" class="secondary-button" data-edit-task="${escape(task.id)}">${icon('edit')}Edit task</button><button type="button" class="primary-button" data-complete-detail="${escape(task.id)}" ${pending.has(task.id)?'disabled':''}>${icon(task.done?'tasks':'check')}${pending.has(task.id)?'Saving…':task.done?'Reopen task':'Mark complete'}</button></div></div><article class="task-article"><div class="article-status">${categoryLabel(task.category)}<span class="article-private">${icon('shield')}Private task</span>${task.done?'<span class="done-badge">Completed</span>':''}</div><h1 tabindex="-1">${escape(task.title)}</h1><div class="task-detail-layout"><section class="article-content" aria-label="Task notes"><p class="task-article-notes">${task.notes?escape(task.notes).replace(/\n/g,'<br>'):'No notes yet. Add a little context whenever you like.'}</p><div class="detail-attachments-slot">${renderDetailImages(task)}${renderCompletionReport(task)}</div></section><aside class="article-attributes" aria-label="Task information"><h3>The little details</h3><dl><div><dt>When</dt><dd>${labelDate(task.due)}</dd></div><div><dt>Priority</dt><dd>${priorityLabel(task.priority)}</dd></div><div><dt>Time in mind</dt><dd>About ${task.estimate} minutes</dd></div><div><dt>A little growth</dt><dd>${task.done?'': '+'}${task.xp} demo XP</dd></div></dl><p class="article-state">${icon(task.done?'check':'today')}${task.done?'A little already done.':'One step, at your own pace.'}</p><button type="button" class="text-button danger" id="delete-task">${icon('trash')}Delete task</button></aside></div></article>`;
  }
  const fileSize = size => size >= 1024*1024 ? `${(size/(1024*1024)).toFixed(1)} MB` : `${Math.max(1,Math.ceil((size||1)/1024))} KB`;
  function reportFile(file,index=null) {
    return `<div class="report-file"><span class="report-file-icon">${icon('file')}</span><div><strong>${escape(file.name)}</strong><span>${escape((file.type||'Document').replace('application/',''))} · ${fileSize(file.size)}</span></div>${index===null?`<button type="button" class="icon-button" data-file-url="${escape(file.url)}" data-file-name="${escape(file.name)}" aria-label="Download ${escape(file.name)}">${icon('download')}</button>`:`<button type="button" class="icon-button" data-remove-report-file="${index}" aria-label="Remove ${escape(file.name)}">${icon('close')}</button>`}</div>`;
  }
  function completionFiles(files,editable=false) {
    return `<div class="report-photos">${files.map((file,index)=>file.kind==='image'?`<figure><img src="${escape(file.url)}" alt="${escape(file.alt||file.name)}"><figcaption>${escape(file.name)} · ${fileSize(file.size)}</figcaption>${editable?`<button type="button" class="icon-button image-remove" data-remove-report-file="${index}" aria-label="Remove ${escape(file.name)}">${icon('close')}</button>`:''}</figure>`:'').join('')}</div><div class="report-documents">${files.map((file,index)=>file.kind!=='image'?reportFile(file,editable?index:null):'').join('')}</div>`;
  }
  function reportPicker() {
    const files=reportDraft.files||[];
    return `<div class="attachment-heading"><h3>Photos & files <span class="optional">(optional)</span></h3><span>${files.length}/6</span></div><p class="attachment-help">Keep a photo, a finished document, or a little proof of what you made.</p>${completionFiles(files,true)}${files.length<6?`<label class="image-upload-zone"><input type="file" id="report-files" class="sr-only" accept="image/jpeg,image/png,image/webp,image/gif,.pdf,.doc,.docx,.txt,.md,.csv,.xlsx,.pptx,.zip" multiple aria-describedby="report-file-help report-file-error"><span class="upload-mark">${icon('upload')}</span><strong>Add photos or files</strong><span>Choose up to 6 attachments</span></label>`:''}<p id="report-file-help" class="image-limit">Up to 10 MB each. Images, PDF, documents, text or ZIP files.<br>Files added in this demo stay in this browser session.</p><p id="report-file-error" class="field-error" role="alert" hidden></p>`;
  }
  function startReport(id) {
    const task=state.tasks.find(t=>t.id===id);if(!task)return;captureTaskOrigin();detailId=id;
    reportDraft={summary:task.report?.summary||'',reflection:task.report?.reflection||'',files:(task.report?.files||[]).map(file=>({...file}))};
    state.page='task-report';render(true);window.scrollTo({top:0,behavior:'instant'});main.querySelector('h1')?.focus({preventScroll:true});
  }
  function renderReport() {
    const task=state.tasks.find(t=>t.id===detailId);if(!task)return empty();
    return `<form id="report-form"><div class="task-page-top"><button type="button" class="text-button task-back" data-report-back>${icon('left')}Back to task</button><div class="task-page-actions"><button type="submit" class="primary-button">${icon('check')}${task.done?'Save report':'Complete task'}</button></div></div>${header(task.done?'YOUR PRIVATE COMPLETION REPORT':'A MOMENT TO MARK THE WIN',task.done?'Keep the story of this little win.':'What did you make room for?','A note, a photo, a finished file. Keep as much or as little as you like.')}<div class="report-task-context">${categoryLabel(task.category)}<strong>${escape(task.title)}</strong><span>+${task.xp} demo XP${task.done?' · already collected':''}</span></div><div class="task-editor-body"><section class="report-editor-content"><label class="field">What did you finish? <span class="optional">(optional)</span><textarea id="report-summary" maxlength="2000" rows="4" placeholder="A little summary of what you did or made.">${escape(reportDraft.summary)}</textarea></label><label class="field">A thought to keep <span class="optional">(optional)</span><textarea id="report-reflection" maxlength="2000" rows="3" placeholder="What worked, what you learned, or what you’re proud of.">${escape(reportDraft.reflection)}</textarea></label><section class="report-picker" id="report-picker">${reportPicker()}</section>${!task.done?'<button type="button" class="text-button complete-without" data-complete-without>Complete without adding a report</button>':''}</section><aside class="report-aside"><span class="report-aside-mark">${icon('report')}</span><h3>A little record.<br>Just for you.</h3><p>Your completion report stays private. Sharing an achievement is a separate choice, with its own preview.</p><div class="editor-private">${icon('shield')}<span>Reports are optional.<br>Your effort counts with or without a file.</span></div><div class="editor-private">${icon('spark')}<span>${task.done?'Editing this report adds no extra XP.':'This demo collects XP once when you complete the task.'}</span></div></aside></div></form>`;
  }
  function captureReportDraft() {
    if(!reportDraft||!document.getElementById('report-summary'))return;
    reportDraft.summary=document.getElementById('report-summary').value;
    reportDraft.reflection=document.getElementById('report-reflection').value;
  }
  function addReportFiles(files) {
    if(!reportDraft||!files.length)return;captureReportDraft();
    const imageTypes=['image/jpeg','image/png','image/webp','image/gif'];
    const allowed=file=>imageTypes.includes(file.type)||/\.(pdf|docx?|txt|md|csv|xlsx|pptx|zip)$/i.test(file.name);
    const message=files.length+reportDraft.files.length>6?'Choose up to six files for this report.':files.some(file=>file.size>10*1024*1024)?'Choose files under 10 MB each.':files.some(file=>!allowed(file))?'Choose an image, PDF, Office document, text file or ZIP archive.':'';
    if(message){const error=document.getElementById('report-file-error');error.textContent=message;error.hidden=false;document.getElementById('report-files').value='';return;}
    reportDraft.files.push(...files.map(file=>({url:URL.createObjectURL(file),name:file.name,alt:file.name.replace(/\.[^.]+$/,''),size:file.size,type:file.type||'Document',kind:imageTypes.includes(file.type)?'image':'file',session:true})));
    document.getElementById('report-picker').innerHTML=reportPicker();document.getElementById('announcement').textContent=`${reportDraft.files.length} files in your private completion report.`;
  }
  function finishReport(skip=false) {
    const task=state.tasks.find(t=>t.id===detailId);if(!task)return;captureReportDraft();const alreadyDone=task.done;
    if(!skip)task.report={summary:reportDraft.summary.trim(),reflection:reportDraft.reflection.trim(),files:reportDraft.files.map(file=>({...file})),updated:'Just now'};
    if(!task.done){task.done=true;state.xp+=task.xp;}
    persist();openTask(task.id);
    if(alreadyDone)toast('Your report is saved. Your XP stays the same.');
    else {document.querySelector('.pet-float')?.classList.add('celebrate');toast(`A little win. +${task.xp} demo XP`,()=>{if(task.done){task.done=false;state.xp-=task.xp;persist();render();toast('Task reopened. Your private report is kept.');}});}
  }
  function renderCompletionReport(task) {
    if(!task.done&&!task.report)return '';
    const report=task.report;
    return `<section class="completion-report"><div class="attachment-heading"><h3>${task.done?'Completion report':'Previous completion report'}</h3><span>${icon('shield')}Private</span></div>${report?`${report.summary?`<p class="report-summary">${escape(report.summary).replace(/\n/g,'<br>')}</p>`:''}${report.reflection?`<div class="report-reflection"><span>A thought to keep</span><p>${escape(report.reflection).replace(/\n/g,'<br>')}</p></div>`:''}${completionFiles(report.files||[])}`:'<p class="attachment-help">A photo, a finished file, or a little note. You can add a record of this win whenever you like.</p>'}<div class="completion-report-actions"><button type="button" class="secondary-button" data-edit-report="${escape(task.id)}">${icon('report')}${report?'Edit report':'Add a report'}</button>${task.done?`<button type="button" class="text-button" data-share-task="${escape(task.id)}">${icon('share')}Share achievement</button>`:''}</div><p class="image-limit">${task.done?'Completion notes and files stay private until you explicitly choose to share a separate achievement.':'Reopening keeps this report. Completing again does not erase your notes or files.'}</p></section>`;
  }
  function toggleTask(id) {
    const task=state.tasks.find(t=>t.id===id);if(!task||pending.has(id))return;
    if(!task.done){startReport(id);return;}
    const wasDone=task.done;pending.add(id);render();
    setTimeout(()=>{
      const current=state.tasks.find(t=>t.id===id);pending.delete(id);if(!current)return;
      current.done=!wasDone;state.xp+=(current.done?1:-1)*current.xp;persist();render();
      document.querySelector(`[data-complete="${CSS.escape(id)}"]`)?.focus({preventScroll:true});
      if(current.done){document.querySelector('.pet-float')?.classList.add('celebrate');toast(`A little win. +${current.xp} demo XP`,()=>{current.done=false;state.xp-=current.xp;persist();render();toast('A little room to try again.');});}
      else toast('A little room to try again.');
    },420);
  }
  function renderTour() {
    const steps=[['leaf','A little is a lovely place to start.','Capture something you want to do. There is no perfect plan, and no pressure to fill your day.'],['placeholder','A companion along the way.','Your own little companion will grow with your real-world progress. For now, its place is waiting here.'],['heart','Your space. Your pace.','Celebrate the things you finish, reflect when it feels right, and rest without losing your progress.']];
    const [name,title,description]=steps[tourStep];
    document.getElementById('tour-content').innerHTML=`<div class="dialog-heading"><div></div><button type="button" class="icon-button" data-close aria-label="Close introduction">${icon('close')}</button></div><div class="tour-art">${icon(name)}</div><h2 id="tour-title">${title}</h2><p class="tour-description">${description}</p><div class="tour-footer"><div class="tour-dots" aria-label="Step ${tourStep+1} of 3">${steps.map((_,i)=>`<span class="${i===tourStep?'active':''}"></span>`).join('')}</div><button type="button" class="primary-button" data-next-tour>${tourStep===2?'Make yourself at home':'A little more'}${icon('arrow-right')}</button></div>`;
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(button.hasAttribute('data-page'))go(button.dataset.page);
    else if(button.hasAttribute('data-add'))openTask();
    else if(button.hasAttribute('data-edit'))openTask(button.dataset.edit);
    else if(button.hasAttribute('data-layout')){if(button.dataset.layoutContext==='today')state.todayLayout=button.dataset.layout;else state.taskLayout=button.dataset.layout;render();document.querySelector(`[data-layout-context="${button.dataset.layoutContext}"][data-layout="${button.dataset.layout}"]`)?.focus({preventScroll:true});}
    else if(button.hasAttribute('data-remove-image')){captureEditorDraft();editorDraft.attachments.splice(Number(button.dataset.removeImage),1);document.querySelector('.editor-attachments-slot').innerHTML=renderImageEditor();document.getElementById('announcement').textContent='Image removed from the task draft.';}
    else if(button.hasAttribute('data-share-task'))startShare(button.dataset.shareTask);
    else if(button.hasAttribute('data-share-back')){if(sharePreview){sharePreview=false;render();}else openTask(shareTaskId);}
    else if(button.hasAttribute('data-publish-achievement'))publishAchievement();
    else if(button.hasAttribute('data-social-tab')){state.socialTab=button.dataset.socialTab;state.page='friends';render(true);}
    else if(button.hasAttribute('data-friend-profile')){friendProfileId=button.dataset.friendProfile;state.page='friend-profile';render(true);window.scrollTo({top:0,behavior:'instant'});main.querySelector('h1')?.focus({preventScroll:true});}
    else if(button.hasAttribute('data-cheer')){const post=state.posts.find(post=>post.id===button.dataset.cheer);if(post){post.cheered=!post.cheered;persist();render();}}
    else if(button.hasAttribute('data-accept-request')){const request=state.requests.find(request=>request.id===button.dataset.acceptRequest);if(request){state.friends.push({...request});state.requests=state.requests.filter(item=>item.id!==request.id);persist();render();toast(`A little hello to ${request.name.split(' ')[0]}. Private tasks stay private.`);}}
    else if(button.hasAttribute('data-decline-request')){state.requests=state.requests.filter(request=>request.id!==button.dataset.declineRequest);persist();render();toast('That invitation has been cleared.');}
    else if(button.hasAttribute('data-mute-friend')){const id=button.dataset.muteFriend;state.muted=state.muted.includes(id)?state.muted.filter(value=>value!==id):[...state.muted,id];persist();render();toast(state.muted.includes(id)?'Their updates are muted.':'Their updates are back in your feed.');}
    else if(button.hasAttribute('data-remove-friend')){const friend=state.friends.find(friend=>friend.id===button.dataset.removeFriend);if(friend){state.friends=state.friends.filter(item=>item.id!==friend.id);persist();go('friends');toast('Friend removed. Private content stays private.',()=>{state.friends.push(friend);persist();render();toast('Your friend is back in your little circle.');});}}
    else if(button.hasAttribute('data-delete-post')){const index=state.posts.findIndex(post=>post.id===button.dataset.deletePost&&post.authorId==='me');if(index>=0){const [post]=state.posts.splice(index,1);persist();render();toast('Shared achievement removed.',()=>{state.posts.splice(index,0,post);persist();render();toast('Shared achievement restored.');});}}
    else if(button.hasAttribute('data-edit-report'))startReport(button.dataset.editReport);
    else if(button.hasAttribute('data-report-back'))openTask(detailId);
    else if(button.hasAttribute('data-complete-without'))finishReport(true);
    else if(button.hasAttribute('data-remove-report-file')){captureReportDraft();reportDraft.files.splice(Number(button.dataset.removeReportFile),1);document.getElementById('report-picker').innerHTML=reportPicker();}
    else if(button.hasAttribute('data-file-url')){const link=document.createElement('a');link.href=button.dataset.fileUrl;link.download=button.dataset.fileName;link.click();}
    else if(button.hasAttribute('data-task-back'))returnToTasks();
    else if(button.hasAttribute('data-cancel-editor')){if(editingId)openTask(editingId);else returnToTasks();}
    else if(button.hasAttribute('data-edit-task'))startEditor(button.dataset.editTask);
    else if(button.hasAttribute('data-complete-detail'))toggleTask(button.dataset.completeDetail);
    else if(button.hasAttribute('data-close'))closeDialog(button.closest('dialog'));
    else if(button.hasAttribute('data-today-filter')){state.todayFilter=button.dataset.todayFilter;render();document.querySelector(`[data-today-filter="${state.todayFilter}"]`)?.focus({preventScroll:true});}
    else if(button.hasAttribute('data-task-filter')){state.taskFilter=button.dataset.taskFilter;render();document.querySelector(`[data-task-filter="${state.taskFilter}"]`)?.focus({preventScroll:true});}
    else if(button.hasAttribute('data-toggle-completed')){state.completedOpen=!state.completedOpen;render();document.querySelector('[data-toggle-completed]')?.focus({preventScroll:true});}
    else if(button.hasAttribute('data-collapse')){state.floatCollapsed=true;renderFloat();document.querySelector('.float-open')?.focus({preventScroll:true});}
    else if(button.hasAttribute('data-rename')){document.getElementById('companion-name').value=state.name;openDialog(document.getElementById('rename-dialog'),'input');}
    else if(button.hasAttribute('data-week')){state.week=Number(button.dataset.week);render();}
    else if(button.hasAttribute('data-theme-choice')){state.theme=button.dataset.themeChoice;persist();applyTheme();render();document.querySelector(`[data-theme-choice="${state.theme}"]`)?.focus({preventScroll:true});}
    else if(button.hasAttribute('data-mode-choice')){state.mode=button.dataset.modeChoice;persist();applyTheme();render();document.querySelector(`[data-mode-choice="${state.mode}"]`)?.focus({preventScroll:true});}
    else if(button.hasAttribute('data-save-reflection')){state.reflection=document.getElementById('reflection').value.trim();persist();toast('A little thought, kept just for you.');}
    else if(button.hasAttribute('data-undo')){const undo=undoAction;undoAction=null;if(undo)undo();}
    else if(button.hasAttribute('data-tour')||button.id==='profile-button'){tourStep=0;renderTour();openDialog(document.getElementById('tour-dialog'));}
    else if(button.hasAttribute('data-next-tour')){if(tourStep===2)closeDialog(document.getElementById('tour-dialog'));else{tourStep++;renderTour();document.querySelector('[data-next-tour]')?.focus();}}
    else if(button.id==='delete-task'){
      const index=state.tasks.findIndex(t=>t.id===(editingId||detailId));if(index<0)return;const [task]=state.tasks.splice(index,1);if(task.done)state.xp-=task.xp;persist();returnToTasks();toast('A little more space.',()=>{state.tasks.splice(index,0,task);if(task.done)state.xp+=task.xp;persist();render();toast('Your step is back.');});
    }
  });
  document.addEventListener('change',event=>{
    if(event.target.id==='task-images')addTaskImages([...event.target.files]);
    if(event.target.id==='report-files')addReportFiles([...event.target.files]);
    if(event.target.matches('[data-share-evidence]')){captureShareDraft();document.getElementById('share-selected-count').textContent=`${shareDraft.selected.length} selected`;}
    if(event.target.id==='task-category')document.getElementById('selected-category-icon').innerHTML=icon(categoryIcon(event.target.value));
    if(event.target.id==='task-priority')document.getElementById('selected-priority-icon').innerHTML=icon('priority-'+event.target.value);
    if(event.target.closest('#task-form')&&event.target.id!=='task-images')captureEditorDraft();
    if(event.target.matches('[data-complete]'))toggleTask(event.target.dataset.complete);
    if(event.target.id==='category-filter'){state.category=event.target.value;document.getElementById('task-groups').innerHTML=renderTaskGroups();document.getElementById('task-results-count').textContent=`${getFilteredTasks().length} steps in your space`;}
    if(event.target.id==='reduce-motion'){state.reducedMotion=event.target.checked;applyTheme();persist();toast(state.reducedMotion?'A quieter kind of motion.':'Your device’s motion preference is still respected.');}
    if(event.target.id==='task-estimate')document.getElementById('form-xp').textContent=`+${xpForEstimate(event.target.value)} XP`;
  });
  document.addEventListener('input',event=>{
    if(event.target.closest('#task-form')&&event.target.id!=='task-images')captureEditorDraft();
    if(event.target.closest('#report-form')&&event.target.id!=='report-files')captureReportDraft();
    if(event.target.closest('#share-form')){captureShareDraft();const error=document.getElementById('share-error');if(error)error.hidden=true;}
    if(event.target.id==='task-search'){state.search=event.target.value;document.getElementById('task-groups').innerHTML=renderTaskGroups();document.getElementById('task-results-count').textContent=`${getFilteredTasks().length} steps in your space`;}
    if(event.target.id==='task-title'){document.getElementById('task-error').hidden=true;event.target.removeAttribute('aria-invalid');}
  });
  document.addEventListener('submit',event=>{
    if(event.target.id==='share-form'){event.preventDefault();captureShareDraft();if(!shareDraft.title.trim()){document.getElementById('share-error').hidden=false;document.getElementById('share-title').focus();return;}sharePreview=true;render(true);window.scrollTo({top:0,behavior:'instant'});main.querySelector('h1')?.focus({preventScroll:true});return;}
    if(event.target.id==='friend-request-form'){
      event.preventDefault();const handle=document.getElementById('friend-handle').value.trim().replace(/^@/,'').toLowerCase();const error=document.getElementById('friend-request-error');
      const message=!/^[a-z0-9_]{3,24}$/.test(handle)?'Use a handle with 3–24 letters, numbers or underscores.':handle==='alex'?'This is already your own little corner.':state.friends.some(friend=>friend.handle===handle)?'You are already friends.':state.requests.some(request=>request.handle===handle)?'There is already an invitation for this handle.':'';
      if(message){error.textContent=message;error.hidden=false;return;}
      state.requests.push({id:'request-'+Date.now(),handle,initials:handle.slice(0,2).toUpperCase(),name:handle,outgoing:true});persist();render();toast('A little invitation, saved in this demo.');return;
    }
    if(event.target.id==='report-form'){event.preventDefault();finishReport();return;}
    if(event.target.id!=='task-form')return;
    event.preventDefault();const title=document.getElementById('task-title').value.trim();
    if(!title){document.getElementById('task-error').hidden=false;document.getElementById('task-title').setAttribute('aria-invalid','true');document.getElementById('task-title').focus();return;}
    const estimate=Number(document.getElementById('task-estimate').value);
    const existing=state.tasks.find(t=>t.id===editingId);
    const values={title,notes:document.getElementById('task-notes').value.trim(),category:document.getElementById('task-category').value,due:document.getElementById('task-due').value,priority:document.getElementById('task-priority').value,estimate,attachments:editorDraft.attachments||[]};
    let savedId=existing?.id;
    if(existing)Object.assign(existing,values);
    else {savedId='t'+Date.now().toString(36);state.tasks.unshift({id:savedId,...values,xp:xpForEstimate(estimate),done:false});}
    persist();openTask(savedId);toast(existing?'A little step, a little clearer.':'Your next little step is saved.');
  });
  document.getElementById('rename-form').addEventListener('submit',event=>{
    event.preventDefault();const name=document.getElementById('companion-name').value.trim();if(!name){document.getElementById('companion-name').setCustomValidity('Give your companion a little name.');document.getElementById('companion-name').reportValidity();return;}
    state.name=name;persist();render();closeDialog(document.getElementById('rename-dialog'));toast(`A little hello to ${name}.`);
  });
  document.getElementById('companion-name').addEventListener('input',event=>event.target.setCustomValidity(''));
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(state.mode==='system')applyTheme();});
  fillIcons(document);applyTheme();render();
})();
