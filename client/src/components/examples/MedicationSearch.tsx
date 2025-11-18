import MedicationSearch from '../MedicationSearch';

export default function MedicationSearchExample() {
  return (
    <MedicationSearch 
      onSelectMedication={(med) => console.log('Selected:', med?.genericName || 'cleared')} 
    />
  );
}
