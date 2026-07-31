/* ==========================================================================
   MODAL COTIZADOR CONTROLLER
   ========================================================================== */

const modalOverlay = document.getElementById('modalCotizador');
const modalCloseBtn = document.getElementById('modalClose');
const modalFormView = document.getElementById('modalFormView');
const modalStreamView = document.getElementById('modalStreamView');
const serviceSelect = document.getElementById('servicioSelect');

// Service mapping
const serviceMap = {
  legal: 'Traducción legal',
  general: 'Traducción general',
  presencial: 'Clases inglés presencial',
  online: 'Clases inglés en línea',
  taller: 'Taller intensivo negocios'
};

/**
 * Open the modal with optional service pre-selection
 */
function openModal(serviceKey = null) {
  if (serviceKey && serviceMap[serviceKey]) {
    serviceSelect.value = serviceMap[serviceKey];
  }
  
  // Reset views
  modalFormView.style.display = 'block';
  modalStreamView.style.display = 'none';
  
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

/**
 * Close the modal
 */
function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Event Listeners
if (modalCloseBtn) {
  modalCloseBtn.addEventListener('click', closeModal);
}

if (modalOverlay) {
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });
}

// Close on Escape Key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
    closeModal();
  }
});

// Export functions globally
window.openModal = openModal;
window.closeModal = closeModal;
