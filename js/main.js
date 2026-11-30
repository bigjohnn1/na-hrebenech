document.addEventListener('DOMContentLoaded', () => {
  const hikesTable = document.getElementById('hikes');
  if (hikesTable && window.DataTable) {
    new DataTable(hikesTable, {
      order: [[0, 'desc']],
      pageLength: 10,
      lengthMenu: [10, 25, 50, 100],
      language: {
        search: 'Hledat:',
        lengthMenu: 'Zobrazit _MENU_ záznamů',
        info: 'Záznamy _START_ až _END_ z celkem _TOTAL_',
        infoEmpty: 'Žádné záznamy',
        infoFiltered: '(vyfiltrováno z _MAX_)',
        zeroRecords: 'Nic nenalezeno',
        emptyTable: 'Tabulka je prázdná',
        paginate: { first: 'První', last: 'Poslední', next: 'Další', previous: 'Předchozí' },
        aria: { orderable: 'Seřadit podle sloupce', orderableReverse: 'Seřadit sestupně' },
      },
    });
  }

  const form = document.getElementById('signupForm');
  const status = document.getElementById('signupStatus');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    status.textContent = 'Ukázkový formulář je správně vyplněný.';
  });
  form?.addEventListener('input', () => { status.textContent = ''; });
  form?.addEventListener('reset', () => { status.textContent = ''; });
});
