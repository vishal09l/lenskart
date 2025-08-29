document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form from submitting normally
  
    // Close the login modal
    var loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
    loginModal.hide();
  
    // Show the success modal
    var successModal = new bootstrap.Modal(document.getElementById('successModal'));
    successModal.show();
  });