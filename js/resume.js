/**
 * Resume page interactions (strict CSP compatible - no inline handlers)
 */
document.addEventListener('DOMContentLoaded', () => {
  const printBtn = document.getElementById('print-resume-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
});
