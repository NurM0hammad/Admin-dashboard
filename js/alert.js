 (function() {
      // optional: make actionicons clickable with an alert (just to show they are there)
      const editIcons = document.querySelectorAll('.actions .fa-edit');
      const deleteIcons = document.querySelectorAll('.actions .fa-trash-alt');
      
      editIcons.forEach(icon => {
        icon.addEventListener('click', (e) => {
          e.stopPropagation();
          alert('✏️ Edit user (demo interaction)');
        });
      });

      deleteIcons.forEach(icon => {
        icon.addEventListener('click', (e) => {
          e.stopPropagation();
          alert('🗑️ Delete user (demo interaction)');
        });
      });

      // Add user button alert
      const addBtn = document.querySelector('.btn-primary');
      if(addBtn) {
        addBtn.addEventListener('click', () => {
          alert('➕ Add new user modal (demo)');
        });
      }

      // search field non-functional but we can add a small feedback
      const searchInput = document.querySelector('.search-box input');
      if(searchInput) {
        searchInput.addEventListener('keypress', (e) => {
          if(e.key === 'Enter') {
            alert(`Search for: ${searchInput.value} (demo)`);
          }
        });
      }
    })();