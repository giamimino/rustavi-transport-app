const ERRORS = {
  '113132': {
    title: 'Unexpected Error',
    description: 'Something went wrong. Please try again later.',
  },
  '354048': {
    title: 'Action Not Allowed',
    description: 'You don’t have permission to perform this action',
  },
  '385141': {
    title: 'Network Error',
    description:
      'Unable to connect to the server. Please check your internet connection.',
  },
  '426506': {
    title: 'Access Denied',
    description: 'You do not have permission to perform this action.',
  },
  '434347': {
    title: 'Missing Information',
    description: 'Please fill in all required fields before continuing.',
  },
  '496216': {
    title: 'Server Error',
    description:
      'Our servers are having issues right now. Please try again later.',
  },
  '498890': {
    title: 'Too Many Requests',
    description:
      'You are doing that too often. Please slow down and try again later.',
  },
  '671351': {
    title: 'Rate Limited',
    description: 'You have reached the request limit. Please wait a moment.',
  },
  '728419': {
    title: 'No Schedule Available',
    description: 'No schedule information is currently available for this bus.',
  },
  '912573': {
    title: 'Update Failed',
    description:
      'Unable to update transport information. Please try again later.',
  },
} as const;

export default ERRORS;
