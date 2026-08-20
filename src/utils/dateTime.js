// Converts a <input type="datetime-local"> value ("YYYY-MM-DDTHH:mm")
// into the "dd/MM/yyyy HH:mm" format the backend expects.
export function toBackendDateTime(localDateTimeValue) {
  if (!localDateTimeValue) {
    return '';
  }
  const [datePart, timePart] = localDateTimeValue.split('T');
  const [year, month, day] = datePart.split('-');
  return `${day}/${month}/${year} ${timePart}`;
}
