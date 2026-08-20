import { useState } from 'react';
import FormField from './FormField';
import { toBackendDateTime } from '../../utils/dateTime';

function buildInitialState(fields) {
  return fields.reduce((values, field) => ({ ...values, [field.name]: '' }), {});
}

function buildPayload(fields, values) {
  const payload = {};
  for (const field of fields) {
    const raw = values[field.name];
    if (field.type === 'datetime') {
      payload[field.name] = toBackendDateTime(raw);
    } else if (field.type === 'number') {
      payload[field.name] = raw === '' ? null : Number(raw);
    } else {
      payload[field.name] = raw;
    }
  }
  return payload;
}

export default function CategoryForm({ category }) {
  const [values, setValues] = useState(() => buildInitialState(category.formFields));
  const [status, setStatus] = useState(null);

  const handleChange = (name, value) => {
    setValues((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus(null);
    try {
      await category.api.create(buildPayload(category.formFields, values));
      setValues(buildInitialState(category.formFields));
      setStatus({ type: 'success', message: `${category.label} entry saved.` });
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    }
  };

  return (
    <form className="category-form" onSubmit={handleSubmit}>
      <h2 className="category-form__title">{category.label}</h2>
      {category.formFields.map((field) => (
        <FormField key={field.name} field={field} value={values[field.name]} onChange={handleChange} />
      ))}
      <button type="submit" className="category-form__submit">
        Submit {category.label}
      </button>
      {status && (
        <p className={`category-form__status category-form__status--${status.type}`}>{status.message}</p>
      )}
    </form>
  );
}
