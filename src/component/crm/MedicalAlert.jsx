import Alert from '../ui/Alert';

export default function MedicalAlert({ title = 'Критичні медичні позначки (Анамнез)', items = [], className = '' }) {
  if (items.length === 0) return null;
  return (
    <Alert type="danger" title={title} className={className}>
      {items.join(' • ')}
    </Alert>
  );
}
