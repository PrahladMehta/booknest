import { useCallback, useState } from 'react';

/** Values + errors for a form. Editing a field clears its error. */
export default function useFormState(initialValues) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const setField = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
  }, []);

  const handleChange = useCallback(
    (event) => setField(event.target.name, event.target.value),
    [setField],
  );

  const reset = useCallback((nextValues = initialValues) => {
    setValues(nextValues);
    setErrors({});
  }, [initialValues]);

  return { values, errors, setErrors, setField, handleChange, reset };
}
