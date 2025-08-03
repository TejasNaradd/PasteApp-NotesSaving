export const FormatedDate = (date) => {
  const _date = new Date(date);
  if (isNaN(_date)) {
    console.error('Invalid date');
    return 'Invalid Date';
  }
  return _date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};
