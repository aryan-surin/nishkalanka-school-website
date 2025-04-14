export function useContactInfo() {
  const contactInfo = {
    principal: {
      name: 'Rev. Columbar Toppo',
      title: 'Principal'
    },
    phones: ['7001042366', '8016540051'],
    emails: ['School.nishka@gmail.com', 'nishkalankamataenglishschool@gmail.com'],
    address: {
      line1: 'P829+P7W, GH Hospital Road, near bihar More',
      line2: 'Uttar Bagdogra, Bagdogra, West Bengal 734014'
    },
    schoolHours: {
      weekdays: 'Monday to Friday- 8:40 AM to 2:50 PM',
      saturday: 'Saturday- 8:40 AM to 11:45 AM'
    }
  };

  // Helper functions to format contact details
  const formatPhoneForDisplay = (index = 0) => {
    return contactInfo.phones[index] || contactInfo.phones[0];
  };

  const formatEmailForDisplay = (index = 0) => {
    return contactInfo.emails[index] || contactInfo.emails[0];
  };

  const getPhonesFormatted = () => {
    return contactInfo.phones.join(', ');
  };

  const getEmailsFormatted = () => {
    return contactInfo.emails.join(', ');
  };

  // Principal information helper
  const getPrincipalWithTitle = () => {
    return `${contactInfo.principal.title}- ${contactInfo.principal.name}`;
  };

  const getPrincipalName = () => {
    return contactInfo.principal.name;
  };

  // Return all the data and helper functions
  return {
    contactInfo,
    formatPhoneForDisplay,
    formatEmailForDisplay,
    getPhonesFormatted,
    getEmailsFormatted,
    getPrincipalWithTitle,
    getPrincipalName
  };
}
