export const ROLE_PATH = {
    EMPLOYEE: '/employee',
    MANAGER: '/manager',
    ADMIN: '/admin',
  };
  
  export const rolePath = (role) => ROLE_PATH[role] || '/';
  