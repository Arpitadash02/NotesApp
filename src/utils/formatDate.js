export const FormatDate = (date) => {
  // Ensure the date is a valid Date object
  const _date = new Date(date);

  // Check if the date is valid
  if (isNaN(_date)) {
    console.error('Invalid date');
    return 'Invalid Date';
  }

  //Extract parts
  const year=_date.getFullYear();
  const month=String(_date.getMonth()+1).padStart(2,'0');
  const day=String(_date.getDate()).padStart(2,'0');
  let hours = _date.getHours();
  const minutes = String(_date.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12; // Convert to 12-hour format

  return `${year}-${month}-${day} ${hours}:${minutes} ${ampm}`;
};
