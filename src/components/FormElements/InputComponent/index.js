export default function InputComponent({
  label,
  placeholder,
  onChange,
  value,
  type,
  autoComplete,
}) {
  // Derive a stable id from the label so the <label> and <input> are
  // programmatically associated for screen readers and click-to-focus.
  const inputId = label
    ? `input-${label
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")}`
    : undefined;

  return (
    <div className="relative">
      <label
        htmlFor={inputId}
        className="pt-0 pr-2 pb-0 pl-2 absolute -mt-3 mr-0 mb-0 ml-2 font-medium text-gray-600 bg-white"
      >
        {label}
      </label>
      <input
        id={inputId}
        placeholder={placeholder}
        type={type || "text"}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        className="border placeholder-gray-500 focus:outline-none focus:border-black w-full pt-4 pr-4 pb-4 pl-4 mr-0 mt-0 ml-0 text-base block bg-white border-gray-300 rounded-md"
      />
    </div>
  );
}
