export default function FormField({ field, value, onChange }) {
  const { name, label, type } = field;
  const handleChange = (event) => onChange(name, event.target.value);

  if (type === 'select') {
    return (
      <label className="form-field">
        <span className="form-field__label">{label}</span>
        <select name={name} value={value} onChange={handleChange} required>
          <option value="" disabled>
            Select...
          </option>
          {field.options.map((option) => (
            <option key={option} value={option}>
              {field.optionLabels?.[option] ?? option}
            </option>
          ))}
        </select>
      </label>
    );
  }

  if (type === 'textarea') {
    return (
      <label className="form-field">
        <span className="form-field__label">{label}</span>
        <textarea
          name={name}
          value={value}
          onChange={handleChange}
          maxLength={field.maxLength}
          rows={4}
          required
        />
        {field.maxLength && (
          <span className="form-field__counter">
            {value.length}/{field.maxLength}
          </span>
        )}
      </label>
    );
  }

  if (type === 'datetime') {
    return (
      <label className="form-field">
        <span className="form-field__label">{label}</span>
        <input type="datetime-local" name={name} value={value} onChange={handleChange} required />
      </label>
    );
  }

  return (
    <label className="form-field">
      <span className="form-field__label">{label}</span>
      <input
        type={type === 'number' ? 'number' : 'text'}
        name={name}
        value={value}
        onChange={handleChange}
        maxLength={field.maxLength}
        pattern={field.pattern}
        placeholder={field.placeholder}
        step={field.step}
        required
      />
      {field.maxLength && (
        <span className="form-field__counter">
          {value.length}/{field.maxLength}
        </span>
      )}
    </label>
  );
}
