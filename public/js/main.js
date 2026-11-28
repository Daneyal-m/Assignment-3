const modal = document.getElementById('deleteModal');
if (modal) {
  modal.addEventListener('show.bs.modal', (event) => {
    const btn = event.relatedTarget; 
    document.getElementById('deleteTitle').textContent = btn.dataset.title;
    document.getElementById('deleteForm').action = '/tasks/' + btn.dataset.id + '?_method=DELETE';
  });
}