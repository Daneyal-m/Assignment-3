// public/js/main.js - fills in the delete confirmation popup.
// The list page has ONE popup shared by every row, so when a Delete button is clicked
// this script puts that row's item name and delete address into it.

const modal = document.getElementById('deleteModal');
// the popup only exists for logged in users, so check if it exists before adding the event listener.
if (modal) {
  // when the modal is about to be shown, this event fires. 
  // The event.relatedTarget is the button that was clicked to open the modal.
  modal.addEventListener('show.bs.modal', (event) => { 
    const btn = event.relatedTarget; 
    document.getElementById('deleteTitle').textContent = btn.dataset.title; // show the item's name in the delete popup
    // set the form's action to the delete URL for that item. The form uses method-override to send a DELETE request.
    document.getElementById('deleteForm').action = '/tasks/' + btn.dataset.id + '?_method=DELETE';
  });
}