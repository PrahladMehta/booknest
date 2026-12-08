import Icon from './Icon';

export default function Stepper({ steps, currentStep }) {
  return (
    <ol className="stepper">
      {steps.map((label, index) => {
        const status = index < currentStep ? 'is-done' : index === currentStep ? 'is-current' : '';
        return (
          <li key={label} className={`stepper__step ${status}`} aria-current={index === currentStep ? 'step' : undefined}>
            <span className="stepper__dot">{index < currentStep ? <Icon name="check" size={14} strokeWidth={2.5} /> : index + 1}</span>
            <span className="stepper__label">{label}</span>
          </li>
        );
      })}
    </ol>
  );
}
