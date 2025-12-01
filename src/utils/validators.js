
export function isEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }
  

  export function isStrongPassword(password) {
   
    return password && password.length >= 6;
  }
  