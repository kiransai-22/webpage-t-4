// Shared script for portfolio project
document.addEventListener('DOMContentLoaded', function() {
  // Contact form (simple validation & demo)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const msg = document.getElementById('contactMessage').value.trim();
      const status = document.getElementById('contactStatus');
      if (!name || !email || !msg) {
        status.textContent = 'Please fill all fields.';
        status.style.color = 'red';
        return;
      }
      status.textContent = 'Thanks! Message recorded (demo).';
      status.style.color = 'green';
      contactForm.reset();
    });
  }

  // To-Do List with localStorage (projects.html)
  const tasksList = document.getElementById('tasks');
  const addTaskBtn = document.getElementById('addTaskBtn');
  const newTaskInput = document.getElementById('newTask');
  if (tasksList && addTaskBtn && newTaskInput) {
    // load tasks
    const stored = localStorage.getItem('tasks');
    let tasks = stored ? JSON.parse(stored) : [];
    function renderTasks() {
      tasksList.innerHTML = '';
      tasks.forEach((t, i) => {
        const li = document.createElement('li');
        li.textContent = t;
        const del = document.createElement('button');
        del.textContent = 'Delete';
        del.style.background='#e74c3c';
        del.style.marginLeft='8px';
        del.onclick = () => {
          tasks.splice(i,1);
          localStorage.setItem('tasks', JSON.stringify(tasks));
          renderTasks();
        };
        li.appendChild(del);
        tasksList.appendChild(li);
      });
    }
    renderTasks();
    addTaskBtn.addEventListener('click', () => {
      const val = newTaskInput.value.trim();
      if (!val) return;
      tasks.push(val);
      localStorage.setItem('tasks', JSON.stringify(tasks));
      newTaskInput.value = '';
      renderTasks();
    });
  }

  // Notes save (projects.html)
  const noteText = document.getElementById('noteText');
  const saveNoteBtn = document.getElementById('saveNoteBtn');
  const savedNote = document.getElementById('savedNote');
  if (noteText && saveNoteBtn && savedNote) {
    const note = localStorage.getItem('note');
    if (note) savedNote.textContent = note;
    saveNoteBtn.addEventListener('click', () => {
      const v = noteText.value.trim();
      localStorage.setItem('note', v);
      savedNote.textContent = v;
    });
  }

  // Products page: sample data, filtering, sorting
  const productsGrid = document.getElementById('productsGrid');
  const categoryFilter = document.getElementById('categoryFilter');
  const sortBy = document.getElementById('sortBy');
  if (productsGrid && categoryFilter && sortBy) {
    const products = [
      {id:1, title:'Red Sneakers', category:'Shoes', price:59.99, rating:4.5},
      {id:2, title:'Blue T-Shirt', category:'Clothing', price:19.99, rating:4.0},
      {id:3, title:'Sports Watch', category:'Accessories', price:129.99, rating:4.8},
      {id:4, title:'Black Boots', category:'Shoes', price:89.99, rating:4.2},
      {id:5, title:'Jeans', category:'Clothing', price:49.99, rating:4.1}
    ];
    // populate categories
    const cats = Array.from(new Set(products.map(p=>p.category)));
    cats.forEach(c=>{
      const opt = document.createElement('option');
      opt.value = c; opt.textContent = c;
      categoryFilter.appendChild(opt);
    });
    function renderList(list) {
      productsGrid.innerHTML = '';
      list.forEach(p=>{
        const d = document.createElement('div');
        d.className = 'product';
        d.innerHTML = `<h4>${p.title}</h4><p>Category: ${p.category}</p><p>Price: $${p.price.toFixed(2)}</p><p>Rating: ${p.rating}</p>`;
        productsGrid.appendChild(d);
      });
    }
    function applyFilters() {
      let out = products.slice();
      const cat = categoryFilter.value;
      if (cat !== 'all') out = out.filter(p=>p.category===cat);
      const s = sortBy.value;
      if (s==='price-asc') out.sort((a,b)=>a.price-b.price);
      if (s==='price-desc') out.sort((a,b)=>b.price-a.price);
      if (s==='rating-desc') out.sort((a,b)=>b.rating-b.rating);
      renderList(out);
    }
    categoryFilter.addEventListener('change', applyFilters);
    sortBy.addEventListener('change', applyFilters);
    renderList(products);
  }

  // Small UX: smooth internal link scrolling
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({behavior:'smooth'});
    });
  });
});