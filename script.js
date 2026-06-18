/* ==========================================
   PASSWORD STRENGTH CHECKER - JAVASCRIPT
   Real-time Password Validation & Strength Meter
   ========================================== */

// ==========================================
// 1. DOM ELEMENT REFERENCES
// ==========================================

// Input and button elements
const passwordInput = document.getElementById("passwordInput");
const togglePasswordBtn = document.getElementById("togglePassword");
const resetBtn = document.getElementById("resetBtn");
const submitBtn = document.getElementById("submitBtn");

// Display elements
const strengthText = document.getElementById("strengthText");
const strengthBar = document.getElementById("strengthBar");
const strengthPercentage = document.getElementById("strengthPercentage");
const passwordLength = document.getElementById("passwordLength");

// Requirement elements
const requirements = {
  length: document.getElementById("req-length"),
  uppercase: document.getElementById("req-uppercase"),
  lowercase: document.getElementById("req-lowercase"),
  number: document.getElementById("req-number"),
  special: document.getElementById("req-special"),
};

// Success message element
const successMessage = document.getElementById("successMessage");

// ==========================================
// 2. PASSWORD STRENGTH CHECKER OBJECT
// ==========================================

/**
 * Password Strength Checker Object
 * Handles all password validation and strength calculation logic
 */
const passwordChecker = {
  // Define password strength rules
  rules: {
    // Minimum password length requirement
    minLength: 8,
    // Maximum password length for display
    maxLength: 20,
    // Special characters allowed
    specialChars: "!@#$%^&*()_+-=[]{}|;:,.<>?",
  },

  /**
   * Validates password against a specific requirement
   * @param {string} password - The password to validate
   * @param {string} type - Type of validation: 'length', 'uppercase', 'lowercase', 'number', 'special'
   * @returns {boolean} - True if requirement is satisfied
   */
  validateRequirement(password, type) {
    switch (type) {
      case "length":
        return password.length >= this.rules.minLength;

      case "uppercase":
        return /[A-Z]/.test(password);

      case "lowercase":
        return /[a-z]/.test(password);

      case "number":
        return /[0-9]/.test(password);

      case "special":
        // Check if password contains any special character
        return /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password);

      default:
        return false;
    }
  },

  /**
   * Calculates password strength based on all requirements
   * @param {string} password - The password to analyze
   * @returns {object} - Object containing strength info and requirements status
   */
  calculateStrength(password) {
    // Count how many requirements are satisfied
    const requirementsMet = {
      length: this.validateRequirement(password, "length"),
      uppercase: this.validateRequirement(password, "uppercase"),
      lowercase: this.validateRequirement(password, "lowercase"),
      number: this.validateRequirement(password, "number"),
      special: this.validateRequirement(password, "special"),
    };

    // Count total satisfied requirements
    const totalMet = Object.values(requirementsMet).filter(Boolean).length;

    // Determine strength level and calculate percentage
    let strength = "No Password";
    let percentage = 0;
    let level = "";

    if (password.length === 0) {
      strength = "No Password";
      percentage = 0;
      level = "";
    } else if (
      password.length < this.rules.minLength ||
      totalMet < 1
    ) {
      strength = "Weak";
      percentage = Math.min(20 + (password.length * 2), 33);
      level = "weak";
    } else if (
      password.length >= this.rules.minLength &&
      totalMet >= 2 &&
      totalMet < 5
    ) {
      strength = "Medium";
      percentage = 50 + (totalMet * 8);
      level = "medium";
    } else if (
      password.length >= this.rules.minLength &&
      requirementsMet.uppercase &&
      requirementsMet.lowercase &&
      requirementsMet.number &&
      requirementsMet.special
    ) {
      strength = "Strong";
      percentage = 100;
      level = "strong";
    } else if (totalMet >= 3) {
      strength = "Medium";
      percentage = Math.min(66, 50 + (totalMet * 8));
      level = "medium";
    }

    return {
      strength,
      percentage: Math.floor(percentage),
      level,
      requirementsMet,
    };
  },
};

// ==========================================
// 3. UI UPDATE FUNCTIONS
// ==========================================

/**
 * Updates all UI elements based on password strength
 * @param {string} password - The current password value
 */
function updatePasswordDisplay(password) {
  // Get strength information
  const { strength, percentage, level, requirementsMet } =
    passwordChecker.calculateStrength(password);

  // Update password length display
  updatePasswordLength(password.length);

  // Update strength text and color
  updateStrengthText(strength, level);

  // Update strength bar
  updateStrengthBar(level, percentage);

  // Update strength percentage
  updateStrengthPercentage(percentage);

  // Update requirement checkmarks
  updateRequirements(requirementsMet);

  // Show/hide success message
  toggleSuccessMessage(level === "strong");
}

/**
 * Updates the password length display
 * @param {number} length - Current password length
 */
function updatePasswordLength(length) {
  const maxLength = passwordChecker.rules.maxLength;
  passwordLength.textContent = `${length}/${maxLength} characters`;

  // Add visual feedback when approaching max length
  if (length >= maxLength) {
    passwordLength.style.color = "#ff6b6b";
  } else {
    passwordLength.style.color = "var(--text-secondary)";
  }
}

/**
 * Updates the strength text display with appropriate styling
 * @param {string} strength - Strength level text
 * @param {string} level - Strength level ('weak', 'medium', 'strong', '')
 */
function updateStrengthText(strength, level) {
  strengthText.textContent = strength;

  // Remove all strength classes
  strengthText.classList.remove("weak", "medium", "strong");

  // Add appropriate class based on level
  if (level) {
    strengthText.classList.add(level);
  }
}

/**
 * Updates the strength bar with animation
 * @param {string} level - Strength level
 * @param {number} percentage - Strength percentage
 */
function updateStrengthBar(level, percentage) {
  strengthBar.style.width = percentage + "%";

  // Remove all strength classes
  strengthBar.classList.remove("weak", "medium", "strong");

  // Add appropriate class based on level
  if (level) {
    strengthBar.classList.add(level);
  }
}

/**
 * Updates the strength percentage text
 * @param {number} percentage - Strength percentage
 */
function updateStrengthPercentage(percentage) {
  strengthPercentage.textContent = percentage + "%";
}

/**
 * Updates the requirement checkmarks
 * @param {object} requirementsMet - Object with boolean values for each requirement
 */
function updateRequirements(requirementsMet) {
  // Update each requirement element
  for (const [key, element] of Object.entries(requirements)) {
    if (requirementsMet[key]) {
      element.classList.add("satisfied");
    } else {
      element.classList.remove("satisfied");
    }
  }
}

/**
 * Toggles the success message visibility
 * @param {boolean} show - Whether to show or hide the message
 */
function toggleSuccessMessage(show) {
  if (show) {
    successMessage.classList.add("show");
  } else {
    successMessage.classList.remove("show");
  }
}

// ==========================================
// 4. PASSWORD VISIBILITY TOGGLE
// ==========================================

/**
 * Toggles password input type between 'password' and 'text'
 * Updates the eye icon accordingly
 */
function togglePasswordVisibility() {
  // Check current input type
  const isPassword = passwordInput.type === "password";

  // Toggle input type
  passwordInput.type = isPassword ? "text" : "password";

  // Update icon
  const icon = togglePasswordBtn.querySelector("i");
  if (isPassword) {
    // Changed to text - show eye-slash icon
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
    togglePasswordBtn.setAttribute("aria-label", "Hide password");
  } else {
    // Changed to password - show eye icon
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
    togglePasswordBtn.setAttribute("aria-label", "Show password");
  }
}

// ==========================================
// 5. RESET FUNCTION
// ==========================================

/**
 * Resets the password checker to initial state
 * Clears input and resets all UI elements
 */
function resetPasswordChecker() {
  // Clear password input
  passwordInput.value = "";
  passwordInput.type = "password";

  // Reset icon to eye
  const icon = togglePasswordBtn.querySelector("i");
  icon.classList.remove("fa-eye-slash");
  icon.classList.add("fa-eye");

  // Reset all UI displays
  updatePasswordDisplay("");

  // Focus on input for immediate use
  passwordInput.focus();
}

// ==========================================
// 6. SUBMIT FUNCTION
// ==========================================

/**
 * Handles password submission
 * Validates and shows feedback to user
 */
function submitPassword() {
  const password = passwordInput.value;
  const { level } = passwordChecker.calculateStrength(password);

  // Check if password meets strong requirements
  if (level === "strong") {
    // Show confirmation
    alert(
      "✓ Perfect! Your password is strong and secure. Ready to use!"
    );

    // Optional: Clear after successful submission
    // resetPasswordChecker();
  } else if (password.length === 0) {
    alert("⚠ Please enter a password first!");
    passwordInput.focus();
  } else {
    // Show what's needed to make it stronger
    const feedback = getPasswordFeedback(level);
    alert(`⚠ ${feedback}`);
  }
}

/**
 * Generates helpful feedback based on password strength
 * @param {string} level - Current password strength level
 * @returns {string} - Feedback message
 */
function getPasswordFeedback(level) {
  if (level === "weak") {
    return "Your password is too weak. Make it at least 8 characters and include a mix of letters and numbers.";
  } else if (level === "medium") {
    return "Your password is medium strength. Add uppercase letters, numbers, and special characters to make it stronger!";
  } else {
    return "Please complete all password requirements to use this password.";
  }
}

// ==========================================
// 7. EVENT LISTENERS
// ==========================================

/**
 * Real-time password validation
 * Updates UI as user types
 */
passwordInput.addEventListener("input", function () {
  updatePasswordDisplay(this.value);
});

/**
 * Show/Hide password on button click
 */
togglePasswordBtn.addEventListener("click", togglePasswordVisibility);

/**
 * Reset button click handler
 */
resetBtn.addEventListener("click", resetPasswordChecker);

/**
 * Submit button click handler
 */
submitBtn.addEventListener("click", submitPassword);

/**
 * Allow Enter key to submit password
 * Provides better UX for keyboard users
 */
passwordInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    submitPassword();
  }
});

/**
 * Prevent accidental password submission with Ctrl+Enter
 */
passwordInput.addEventListener("keydown", function (event) {
  if (event.ctrlKey && event.key === "Enter") {
    submitPassword();
  }
});

// ==========================================
// 8. INITIALIZATION
// ==========================================

/**
 * Initialize the password checker on page load
 * Set up initial state
 */
document.addEventListener("DOMContentLoaded", function () {
  // Set initial password display
  updatePasswordDisplay("");

  // Set initial focus on password input
  passwordInput.focus();

  // Log initialization message (for debugging)
  console.log("Password Strength Checker initialized successfully!");
});

// ==========================================
// 9. BONUS: PASSWORD GENERATOR (Optional)
// ==========================================

/**
 * Generates a random strong password
 * Uncomment the generatePassword() call below to enable
 * Can be used for testing or as an additional feature
 *
 * @returns {string} - A randomly generated strong password
 */
function generateStrongPassword() {
  const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowercase = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const special = "!@#$%^&*()_+-=[]{}|;:,.<>?";

  // Ensure at least one character from each category
  let password = "";
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += special[Math.floor(Math.random() * special.length)];

  // Fill the rest with random characters from all categories
  const allChars = uppercase + lowercase + numbers + special;
  for (let i = password.length; i < 12; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }

  // Shuffle the password
  password = password
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");

  return password;
}

/**
 * Example usage of password generator:
 * Uncomment the line below and click to generate a strong password
 *
 * document.addEventListener('DOMContentLoaded', function() {
 *   const generatedPassword = generateStrongPassword();
 *   console.log('Generated Password: ' + generatedPassword);
 * });
 */

// ==========================================
// END OF PASSWORD STRENGTH CHECKER SCRIPT
// ==========================================
