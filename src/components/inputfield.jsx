function InputField({ label, value, onChange }) {
  return (
    <div className="input-group">
      <label>{label}</label>
      <input value={value} onChange={onChange} />
    </div>
  );
}

export default InputField;
