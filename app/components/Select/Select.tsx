import './Select.scss';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label: string;
  value: string;
  placeholder?: string;
  options: readonly SelectOption[];
  onChange: (value: string) => void;
}

export function Select({
  label,
  value,
  placeholder,
  options,
  onChange,
}: SelectProps) {
  return (
    <label className="select">
      <span className="select__label">
        {label}
      </span>

      <select
        className={`select__field ${
          !value ? 'select__field--placeholder' : ''
        }`.trim()}
        value={value}
        onChange={event => onChange(event.target.value)}
      >
        {placeholder && (
          <option value="" disabled hidden>
            {placeholder}
          </option>
        )}

        {options.map(option => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}