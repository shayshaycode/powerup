fullscreenBtn.addEventListener("click", function () {
    if (!document.fullscreenElement) {
      console.log("Entering fullscreen...");
      document.documentElement.requestFullscreen()
        .then(() => {
          // Optionally hide the button after entering fullscreen.
          fullscreenBtn.style.display = "none";
        })
        .catch(err => console.error("Fullscreen error:", err));
    }
  });

  // Listen for changes in fullscreen state.
  document.addEventListener("fullscreenchange", function() {
    if (!document.fullscreenElement) {
      // Fullscreen mode has been exited—show the button again.
      fullscreenBtn.style.display = "block";
    }
  });
  document.addEventListener("DOMContentLoaded", () => {
      const nextBtn = document.getElementById("nextBtn");
      const categoryInputs = document.querySelectorAll(".category-input");
  
      // Load saved categories if they exist
      if (localStorage.getItem("categories")) {
          const savedCategories = JSON.parse(localStorage.getItem("categories"));
          categoryInputs.forEach((input, index) => {
              input.value = savedCategories[index] || "";
          });
      }
  
      // Save categories on button click
      nextBtn.addEventListener("click", () => {
          const categories = [];
          categoryInputs.forEach(input => categories.push(input.value.trim()));
  
          localStorage.setItem("categories", JSON.stringify(categories));
          console.log("Saved categories:", categories);
  
          // Redirect to the next page (change URL accordingly)
          window.location.href = "game-setup.html"; 
      });
      document.addEventListener("DOMContentLoaded", function () {
        const menuButton = document.getElementById("menuButton");
        const dropdownMenu = document.getElementById("dropdownMenu");
      
        menuButton.addEventListener("click", function () {
          // Toggle dropdown visibility
          dropdownMenu.style.display = dropdownMenu.style.display === "block" ? "none" : "block";
        });
      
        // Close dropdown if clicking outside
        document.addEventListener("click", function (event) {
          if (!menuButton.contains(event.target) && !dropdownMenu.contains(event.target)) {
            dropdownMenu.style.display = "none";
          }
        });
    });
});
