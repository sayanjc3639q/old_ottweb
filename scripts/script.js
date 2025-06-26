function toggleMenu() {
    const menu = document.getElementById("navMenu");
    const hamburger = document.querySelector('.hamburger');
    menu.classList.toggle("active");
    hamburger.classList.toggle('open');
}

function sendEmail() {
    // Create an email subject and body
    const subject = "Suggestion/Bug Report";
    const body = "I want to point out some issues .."; 
  
    // Create the email URL
    const mailtoLink = `mailto:ottsubscriptionallinone@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  
    // Open the email client
    window.location.href = mailtoLink;
  }
  
  function openWhatsApp() {
    const phoneNumber = "+918016824493"; // Replace with your WhatsApp number
    const message = "Hello, I have a query regarding my recent purchase."; // Customize the message
  
    // Create the WhatsApp URL
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
  
    // Open WhatsApp in the browser
    window.open(whatsappUrl, '_blank'); 
  }

  // Disable right-click (context menu)
document.addEventListener("contextmenu", function (e) {
  e.preventDefault();
});

// Disable F12 and other developer tools shortcuts
document.addEventListener("keydown", function (e) {
  // F12 key or Ctrl + Shift + I or Ctrl + Shift + J (common developer tools shortcuts)
  if (e.key === "F12" || (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J"))) {
      e.preventDefault();
      alert("Developer tools are disabled.");
  }

  // Disable right-click (for some browsers that may still allow it)
  if (e.ctrlKey && e.key === 'U') {
      e.preventDefault();
      alert("Viewing source is disabled.");
  }
});

document.addEventListener('DOMContentLoaded', function() {
  const loginSection = document.getElementById('login-section');
  const welcomeSection = document.getElementById('welcome-section');
  const loginBtn = document.getElementById('login-btn');
  const logoutBtn = document.getElementById('logout-btn');
  const emailOrPhoneInput = document.getElementById('emailOrPhone');
  const pinInput = document.getElementById('pin');
  const userNameSpan = document.getElementById('user-name');
  const plansContainer = document.getElementById('plans-container');

  // Mock user data (replace with your actual data)
  const userData = [
      { phone: '1234567890', email: 'user1@example.com', pin: '1234', name: 'Sayan', 
      plans: [
          { name: 'Plan 1', endDate: '2023-12-31', orderID: '001', status: 'active' },
          { name: 'Plan 2', endDate: '2023-11-30', orderID: '002', status: 'expired' }
      ]},
      { phone: '0987654321', email: 'user2@example.com', pin: '4321', name: 'User Two',
       plans: [
          { name: 'Plan 1', endDate: '2023-10-31', orderID: '003', status: 'expired' }
      ]}          
  ];

  // Check if user is already logged in
  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
  if (loggedInUser) {
      showWelcomeSection(loggedInUser);
  }

  loginBtn.addEventListener('click', function() {
      const emailOrPhone = emailOrPhoneInput.value;
      const pin = pinInput.value;

      const user = userData.find(u => (u.email === emailOrPhone || u.phone === emailOrPhone) && u.pin === pin);
      if (user) {
          localStorage.setItem('loggedInUser', JSON.stringify(user));
          showWelcomeSection(user);
      } else {
          alert('Invalid credentials');
      }
  });

  logoutBtn.addEventListener('click', function() {
      localStorage.removeItem('loggedInUser');
      loginSection.style.display = 'block';
      welcomeSection.style.display = 'none';
  });

  function showWelcomeSection(user) {
      loginSection.style.display = 'none';
      welcomeSection.style.display = 'block';
      userNameSpan.textContent = user.name;
      renderPlans(user.plans);
  }

  function renderPlans(plans) {
      plansContainer.innerHTML = '';
      plans.forEach(plan => {
          const planDiv = document.createElement('div');
          planDiv.className = 'plan';
          planDiv.innerHTML = `
              <h3>${plan.name}</h3>
              <p>End Date: ${plan.endDate}</p>
              <p>Order ID: ${plan.orderID}</p>
              <p>Status: ${plan.status}</p>
              ${plan.status === 'expired' ? '<button class="renew-btn" onclick="openplan()">Renew</button>' : ''}
          `;
          plansContainer.appendChild(planDiv);
      });
  }
});

      function openplan(){
          window.location.href = 'Function/plans.html'
      }
