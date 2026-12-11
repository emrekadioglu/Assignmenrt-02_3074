// Inputs are decimal strings. Tax is entered as a percentage, e.g. 20 for 20%.
function calculate(hoursText, rateText, taxText) {
  const values = [hoursText, rateText, taxText].map(value => value.trim().replace(',', '.'));
  const errors = values.map(value =>
    /^(?:\d+\.?\d*|\.\d+)$/.test(value) && Number.isFinite(Number(value))
      ? '' : 'Enter a number of zero or more.'
  );
  const [hours, rate, percent] = values.map(Number);
  if (percent > 100) errors[2] = 'Enter a percentage from 0 to 100.';
  if (errors.some(Boolean)) return { errors };

  const pay = Math.min(hours, 40) * rate;
  const overtime = Math.max(hours - 40, 0) * rate * 1.5;
  const total = pay + overtime;
  // Assignment 2 specifies regular pay alone as the tax base.
  const tax = pay * (percent / 100);
  if (total > Number.MAX_SAFE_INTEGER / 100 || !Number.isFinite(total)) {
    return { errors: ['', 'Use smaller hours or rate values.', ''] };
  }
  return { errors, result: { pay, overtime, total, tax } };
}

function money(value) {
  return '$' + value.toLocaleString('en-CA', {
    minimumFractionDigits: 2, maximumFractionDigits: 2
  });
}
module.exports = { calculate, money };
