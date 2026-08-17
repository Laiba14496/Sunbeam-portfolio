const state = {
  name:'', id:'', region:'', desc:'',
  address:'', phone:'', email:'', map:'',
  stats:{total:'',boys:'',girls:'',teachers:'',rooms:'',pass:''},
  photos:[{url:'',cap:''},{url:'',cap:''},{url:'',cap:''},{url:'',cap:''},{url:'',cap:''},{url:'',cap:''}],
  news:[{date:'',title:'',text:''},{date:'',title:'',text:''},{date:'',title:'',text:''}]
};

function buildDynamicFields(){
  const p = document.getElementById('photoFields');
  p.innerHTML = state.photos.map((ph,i)=>`
    <div class="subrow">
      <span class="idx">PHOTO ${i+1}</span>
      <label>Image URL</label>
      <input type="url" oninput="state.photos[${i}].url=this.value;update()" placeholder="https://...">
      <label>Caption</label>
      <input type="text" oninput="state.photos[${i}].cap=this.value;update()" placeholder="e.g. Main entrance">
    </div>`).join('');

  const n = document.getElementById('newsFields');
  n.innerHTML = state.news.map((it,i)=>`
    <div class="subrow">
      <span class="idx">NEWS ${i+1}</span>
      <div class="row2">
        <div><label>Date</label><input type="text" oninput="state.news[${i}].date=this.value;update()" placeholder="12 Aug 2026"></div>
        <div><label>Title</label><input type="text" oninput="state.news[${i}].title=this.value;update()" placeholder="Annual Sports Day"></div>
      </div>
      <label>Details</label>
      <textarea oninput="state.news[${i}].text=this.value;update()" placeholder="1–2 sentences..."></textarea>
    </div>`).join('');
}

function readForm(){
  state.name=f_name.value; state.id=f_id.value; state.region=f_region.value; state.desc=f_desc.value;
  state.address=f_address.value; state.phone=f_phone.value; state.email=f_email.value; state.map=f_map.value;
  state.stats.total=s_total.value; state.stats.boys=s_boys.value; state.stats.girls=s_girls.value;
  state.stats.teachers=s_teachers.value; state.stats.rooms=s_rooms.value; state.stats.pass=s_pass.value;
}

function esc(str){
  return (str||'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function renderPageHTML(){
  const s = state;
  const stats = [
    ['Total students', s.stats.total],['Boys', s.stats.boys],['Girls', s.stats.girls],
    ['Teaching staff', s.stats.teachers],['Classrooms', s.stats.rooms],['Pass rate', s.stats.pass?s.stats.pass+'%':'']
  ];
  const photos = s.photos.filter(p=>p.url.trim());
  const news = s.news.filter(n=>n.title.trim() || n.text.trim());

  return `
  <div class="p-hero">
    <span class="p-badge">${esc(s.id)||'SCHOOL ID'}</span>
    <h1>${esc(s.name)||'Untitled School'}</h1>
    <div class="p-region">Region: <b>${esc(s.region)||'—'}</b></div>
  </div>
  <div class="rays"></div>
  <div class="p-body">
    <p class="p-desc ${s.desc?'':'p-empty'}">${esc(s.desc)||'No description entered yet.'}</p>

    <div class="p-section-label">Enrollment</div>
    <div class="stat-grid">
      ${stats.map(([label,val])=>`<div class="stat"><b>${esc(val)||'—'}</b><span>${label}</span></div>`).join('')}
    </div>

    <div class="p-section-label">Contact & location</div>
    <div class="contact-grid">
      <div><span>Address</span>${esc(s.address)||'—'}</div>
      <div><span>Phone</span>${esc(s.phone)||'—'}</div>
      <div><span>Email</span>${esc(s.email)||'—'}</div>
      <div><span>Map</span>${s.map?`<a class="maplink" href="${esc(s.map)}" target="_blank" rel="noopener">Open in Google Maps</a>`:'—'}</div>
    </div>

    <div class="p-section-label">Photo gallery</div>
    <div class="photo-grid">
      ${photos.length ? photos.map(p=>`
        <div class="photo-item">
          <img src="${esc(p.url)}" alt="${esc(p.cap)}" onerror="this.parentElement.classList.add('broken');this.remove();">
          <div class="cap">${esc(p.cap)||'—'}</div>
        </div>`).join('') : '<p class="p-empty">No photos added yet.</p>'}
    </div>

    <div class="p-section-label">News & announcements</div>
    ${news.length ? news.map(n=>`
      <div class="news-item">
        <div class="date">${esc(n.date)||'—'}</div>
        <h4>${esc(n.title)||'Untitled update'}</h4>
        <p>${esc(n.text)}</p>
      </div>`).join('') : '<p class="p-empty">No news items added yet.</p>'}
  </div>
  <div class="p-footer">Sunbeams School System · 210 School Portfolio Project · ${esc(s.id)||'ID pending'}</div>
  `;
}

function update(){
  readForm();
  document.getElementById('pageRoot').innerHTML = renderPageHTML();
}

function switchTab(tab){
  document.body.className = tab==='edit' ? 'tab-edit' : 'tab-preview';
  document.getElementById('tabEditBtn').classList.toggle('active', tab==='edit');
  document.getElementById('tabPreviewBtn').classList.toggle('active', tab==='preview');
}

function setFormFromState(){
  f_name.value=state.name; f_id.value=state.id; f_region.value=state.region; f_desc.value=state.desc;
  f_address.value=state.address; f_phone.value=state.phone; f_email.value=state.email; f_map.value=state.map;
  s_total.value=state.stats.total; s_boys.value=state.stats.boys; s_girls.value=state.stats.girls;
  s_teachers.value=state.stats.teachers; s_rooms.value=state.stats.rooms; s_pass.value=state.stats.pass;
  buildDynamicFields();
  // re-fill dynamic fields' displayed values
  document.querySelectorAll('#photoFields .subrow').forEach((row,i)=>{
    const inputs = row.querySelectorAll('input');
    inputs[0].value = state.photos[i].url; inputs[1].value = state.photos[i].cap;
  });
  document.querySelectorAll('#newsFields .subrow').forEach((row,i)=>{
    const dateI = row.querySelector('input'); const allInputs = row.querySelectorAll('input');
    allInputs[0].value = state.news[i].date; allInputs[1].value = state.news[i].title;
    row.querySelector('textarea').value = state.news[i].text;
  });
  update();
}

function loadSample(){
  state.name='Sunbeams School, Model Town'; state.id='SB-014'; state.region='Punjab';
  state.desc='Sunbeams School, Model Town has served the local community since 1998, combining a strong academic core with sports, arts, and character-building programs for students from Montessori through Matric.';
  state.address='45-B, Block C, Model Town, Lahore, Punjab'; state.phone='042-35911234';
  state.email='modeltown@sunbeamsschools.edu.pk'; state.map='https://maps.google.com/?q=Model+Town+Lahore';
  state.stats={total:'640',boys:'330',girls:'310',teachers:'42',rooms:'24',pass:'94'};
  state.photos=[
    {url:'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400',cap:'Main entrance and reception'},
    {url:'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=401',cap:'Primary section classroom'},
    {url:'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=402',cap:'Assembly ground'},
    {url:'',cap:''},{url:'',cap:''},{url:'',cap:''}
  ];
  state.news=[
    {date:'12 Aug 2026',title:'Annual Sports Day announced',text:"This year's Sports Day will be held on the main campus ground with events for all grade levels."},
    {date:'02 Aug 2026',title:'New science lab opens',text:'The upgraded science lab is now open for Grade 6–10 students, funded through the school improvement drive.'},
    {date:'',title:'',text:''}
  ];
  setFormFromState();
}

function resetForm(){
  state.name=''; state.id=''; state.region=''; state.desc='';
  state.address=''; state.phone=''; state.email=''; state.map='';
  state.stats={total:'',boys:'',girls:'',teachers:'',rooms:'',pass:''};
  state.photos=[{url:'',cap:''},{url:'',cap:''},{url:'',cap:''},{url:'',cap:''},{url:'',cap:''},{url:'',cap:''}];
  state.news=[{date:'',title:'',text:''},{date:'',title:'',text:''},{date:'',title:'',text:''}];
  setFormFromState();
}

function downloadPage(){
  readForm();
  const fontLinks = `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">`;
  // Note: this exported page links to style.css, so keep style.css in the same
  // folder as this file when you upload it to the hosting platform.
  const fullHtml = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(state.name)||'School Page'}</title>${fontLinks}<link rel="stylesheet" href="style.css">
  <style>body{background:var(--paper);padding:24px;} #pageRoot{max-width:900px;margin:0 auto;}</style>
  </head><body>${document.getElementById('pageRoot').outerHTML}</body></html>`;
  const blob = new Blob([fullHtml], {type:'text/html'});
  const a = document.createElement('a');
  const safeId = (state.id || 'school').replace(/[^a-zA-Z0-9_-]/g,'_');
  a.href = URL.createObjectURL(blob);
  a.download = `school_${safeId}_page.html`;
  a.click();
}

buildDynamicFields();
update();