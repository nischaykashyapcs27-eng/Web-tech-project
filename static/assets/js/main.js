// Campus Connect — main.js (vanilla JS reusable components + actions)
document.addEventListener('DOMContentLoaded', ()=>{
  renderNavbar();
  renderFooter();
  attachUIActions();
  initChartsIfNeeded();
})

// API base (static pages will try localhost:4000 when available)
const API_BASE = (function(){
  // allow overriding from a global if needed
  if(window.__API_BASE__) return window.__API_BASE__;
  return 'http://localhost:4000/api';
})();

function renderNavbar(){
  const el = document.getElementById('cc-navbar');
  if(!el) return;
  el.innerHTML = `
  <nav class="navbar navbar-expand-lg cc-navbar">
    <div class="container-smash d-flex align-items-center">
      <a class="navbar-brand me-3" href="/static/index.html">Campus Connect</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navCollapse">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navCollapse">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item"><a class="nav-link" href="/static/index.html">Home</a></li>
          <li class="nav-item"><a class="nav-link" href="/static/news.html">News</a></li>
        </ul>
        <div class="d-flex ms-auto">
          <a class="btn btn-link nav-link" href="/static/login.html">Login</a>
          <a class="btn btn-primary ms-2" href="/static/login.html">Register</a>
        </div>
      </div>
    </div>
  </nav>
  `
}

function renderFooter(){
  const el = document.getElementById('cc-footer');
  if(!el) return;
  el.innerHTML = `
    <div class="container-smash d-flex flex-column flex-md-row justify-content-between align-items-start gap-3">
      <div>
        <strong>IILM University, Greater Noida</strong>
        <div class="muted" style="font-size:13px">Smart Campus Communication & Governance System</div>
      </div>

      <div>
        <div style="font-size:14px;font-weight:600">Contact</div>
        <div class="muted" style="font-size:13px">Email: <a href="mailto:dristypal@gmail.com">dristypal@gmail.com</a></div>
        <div class="muted" style="font-size:13px">Phone: <a href="tel:+917909082367">+91 79090 82367</a></div>
        <div class="muted" style="font-size:13px">Location: Knowledge Park 2, Greater Noida</div>
      </div>

      <div class="muted text-end" style="font-size:13px">© ${new Date().getFullYear()} IILM University • All rights reserved</div>
    </div>
  `
}

function attachUIActions(){
  // sidebar toggle on small screens
  document.querySelectorAll('[data-toggle="sidebar"]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelector('.sidebar')?.classList.toggle('d-none')
    })
  })

  // news filter buttons
  document.querySelectorAll('[data-filter]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const key = e.currentTarget.getAttribute('data-filter');
      document.querySelectorAll('.news-card').forEach(card=>{
        if(key==='all' || card.dataset.category===key) card.style.display='block'; else card.style.display='none';
      })
      document.querySelectorAll('[data-filter]').forEach(b=>b.classList.remove('btn-primary'))
      e.currentTarget.classList.add('btn-primary')
    })
  })

  // file input label update
  document.querySelectorAll('input[type="file"]').forEach(input=>{
    input.addEventListener('change', (e)=>{
      const label = input.closest('.mb-3')?.querySelector('.form-text')
      if(label) label.textContent = input.files?.length ? `${input.files[0].name}` : 'No file selected'
    })
  })

  // complaint submit — will POST to backend if available, otherwise fallback to local alert
  const complaintForm = document.getElementById('complaint-form')
  if(complaintForm){
    complaintForm.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const form = new FormData(complaintForm);
      const payload = {
        title: form.get('title') || '',
        category: form.get('category') || 'general',
        description: form.get('description') || '',
        studentId: form.get('studentId') || '',
        attachmentUrl: null
      };

      try{
        const res = await fetch(API_BASE + '/complaints', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          credentials: 'omit'
        });
        if(!res.ok) throw new Error('Server responded with ' + res.status);
        const data = await res.json();
        alert('Complaint submitted — ID: ' + (data._id || data.id || '[saved]'));
        complaintForm.reset();
        // refresh complaints table if present
        addSampleComplaints();
      }catch(err){
        console.warn('POST /complaints failed, falling back to client-only behaviour', err);
        const title = form.get('title')
        alert('Complaint submitted (local only): ' + (title || '[no title]'))
        complaintForm.reset()
      }
    })
  }
}

function initChartsIfNeeded(){
  // If admin charts are present, initialize Chart.js
  if(typeof Chart === 'undefined') return;
  const bar = document.getElementById('barChart');
  if(bar){
    new Chart(bar.getContext('2d'), {
      type:'bar',
      data:{labels:['Jan','Feb','Mar','Apr','May','Jun'],datasets:[{label:'Complaints',backgroundColor:'#2563EB',data:[12,19,8,15,22,18]}]},
      options:{responsive:true}
    })
  }

  const pie = document.getElementById('pieChart');
  if(pie){
    new Chart(pie.getContext('2d'),{
      type:'pie',
      data:{labels:['Pending','In Progress','Resolved'],datasets:[{data:[45,30,25],backgroundColor:['#fbbf24','#60a5fa','#34d399']}]},
      options:{responsive:true}
    })
  }
}

// tiny helper to create sample rows (used on student dashboard)
async function addSampleComplaints(){
  const tbody = document.getElementById('complaints-body');
  if(!tbody) return;
  // try to fetch from backend
  try{
    const res = await fetch(API_BASE + '/complaints');
    if(res.ok){
      const json = await res.json();
      const rows = Array.isArray(json) ? json : (json.data || []);
      tbody.innerHTML = '';
      if(rows.length===0){ tbody.innerHTML = '<tr><td colspan="4" class="muted">No complaints yet</td></tr>'; return }
      rows.forEach(r=>{
        const tr = document.createElement('tr');
        const id = r._id || r.id || '---';
        const title = r.title || r.description || '';
        const category = r.category || 'General';
        const status = r.status || 'Pending';
        tr.innerHTML = `<td>${id}</td><td>${escapeHtml(title)}</td><td>${escapeHtml(category)}</td><td>${badgeFor(status)}</td>`
        tbody.appendChild(tr)
      })
      return;
    }
  }catch(err){
    console.warn('GET /complaints failed, using sample rows', err)
  }

  // fallback static rows
  const rows = [
    ['CMP-001','Broken AC in Lecture Hall 3','Heating & Cooling','Pending'],
    ['CMP-002','Projector not working','IT Support','In Progress'],
    ['CMP-003','Cafeteria food quality','Facilities','Resolved']
  ];
  tbody.innerHTML = '';
  rows.forEach(r=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${badgeFor(r[3])}</td>`
    tbody.appendChild(tr)
  })
}

function badgeFor(status){
  if(status.includes('Pending')) return '<span class="badge badge-pending">Pending</span>'
  if(status.includes('Progress')) return '<span class="badge badge-progress">In Progress</span>'
  return '<span class="badge badge-resolved">Resolved</span>'
}

// If student dashboard present, populate sample data
document.addEventListener('DOMContentLoaded', ()=>{ addSampleComplaints(); })

// export for dev console
window.CampusConnect = {addSampleComplaints}
