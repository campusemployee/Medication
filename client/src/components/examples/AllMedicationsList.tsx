import AllMedicationsList from '../AllMedicationsList';

export default function AllMedicationsListExample() {
  return (
    <AllMedicationsList 
      onSelectMedication={(med) => console.log('Selected from list:', med.genericName)}
    />
  );
}
